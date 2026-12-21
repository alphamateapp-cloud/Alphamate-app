import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { _ as useApp, an as formatPkr, en as calculateCoinPricePkr, l as AlphaMateLogo, tn as calculateDiamondValuePkr } from "./index-h1BkqMdb.js";
import { Ot as subscribeToBroadAdminConfig, dn as recordAdminModerationAction, ot as saveBroadAdminConfigToFirestore, s as adminProcessAccountDeletionRequest, xt as subscribeToAccountDeletionRequests } from "./firebase-DU0SVvGa.js";
import { a as safeImageSrc } from "./imageHd-4eTjdEAJ.js";
import { C as detectDeviceGiftCapabilities, E as probeAdminLocalGiftFile, M as uploadAdminGiftFile, _ as SAMPLE_TRANSPARENT_SVG_URL, g as DEFAULT_ALPHA_MATE_TEST_GIFT_CONFIG, v as UPLOADED_TEST_WEBM_URL, x as convertAdminGiftToWebm, y as advancedGiftConfigToGift } from "./giftMediaCache-D5E_xbtF.js";
import { t as UniversalGiftPlayer } from "./UniversalGiftPlayer-Ctc2VXzu.js";
import { Cn as EyeOff, Dn as DollarSign, Gn as CircleCheck, I as Smartphone, J as ShieldAlert, Jt as Layers, K as ShieldCheck, P as Sparkles, Pn as Cpu, Pt as Maximize2, Qt as Image, S as TriangleAlert, Sn as Eye, at as RotateCcw, ct as RefreshCw, fn as FlaskConical, hn as Film, ir as Building2, it as Save, jn as Database, l as VolumeX, mt as Play, n as Zap, p as Users, pt as Plus, r as X, s as WandSparkles, tt as Search, u as Volume2, ut as Radio, w as Trash2, wr as Activity, y as Upload, zn as Clock } from "./vendor-icons-m0EgaBgz.js";
import { t as RtcEngineManagementPanel } from "./RtcEngineManagementPanel-DN7fvHGo.js";
// src/components/admin/AdvancedGiftManager.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function createBlankGiftConfig(kind = "animated") {
	const nowMs = Date.now();
	const now = new Date(nowMs).toISOString();
	return {
		id: `gift_${nowMs.toString(36)}`,
		schemaVersion: 2,
		giftKind: kind,
		name: kind === "static" ? "New Sticker Gift" : "New Animated Gift",
		description: kind === "static" ? "Static PNG / sticker gift for Live & Party rooms." : "Custom multi-format live room animation gift.",
		category: kind === "static" ? "Stickers" : "VIP & Special",
		coins: kind === "static" ? 50 : 500,
		icon: kind === "static" ? "✨" : "🎁",
		thumbnailUrl: SAMPLE_TRANSPARENT_SVG_URL,
		previewImageUrl: SAMPLE_TRANSPARENT_SVG_URL,
		originalFileUrl: "",
		optimizedFileUrl: void 0,
		animationUrl: "",
		format: "webm",
		animationType: "sparkle",
		displayMode: "semi_transparent",
		transparencyStatus: "unknown",
		opacity: 90,
		durationMs: kind === "static" ? 4e3 : 1e4,
		loop: false,
		playbackSpeed: 1,
		position: "fullscreen",
		scale: 1,
		priority: 50,
		enableParticles: true,
		enableSound: true,
		edgeFeather: kind === "animated",
		blendMode: "normal",
		status: "draft",
		isActive: false,
		show: false,
		conversionStatus: "not_needed",
		isTestGift: false,
		createdAt: now,
		createdAtMs: nowMs,
		updatedAt: now,
		updatedAtMs: nowMs
	};
}
function formatBytes(bytes) {
	if (!bytes || bytes <= 0) return "—";
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / 1048576).toFixed(2)} MB`;
}
function detectLocalVideoDurationSec(file) {
	if (typeof document === "undefined" || !file.type.startsWith("video/")) return Promise.resolve(null);
	return new Promise((resolve) => {
		const objectUrl = URL.createObjectURL(file);
		const video = document.createElement("video");
		video.preload = "metadata";
		const cleanup = () => {
			try {
				URL.revokeObjectURL(objectUrl);
			} catch {}
		};
		const timer = window.setTimeout(() => {
			cleanup();
			resolve(null);
		}, 4500);
		video.onloadedmetadata = () => {
			window.clearTimeout(timer);
			const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : null;
			cleanup();
			resolve(dur);
		};
		video.onerror = () => {
			window.clearTimeout(timer);
			cleanup();
			resolve(null);
		};
		video.src = objectUrl;
	});
}
var AdvancedGiftManager = () => {
	const { unifiedCatalogGifts, catalogSyncStats, saveAdvancedGift, deleteAdvancedGift, migrateUnifiedGiftCatalog, firebaseUser } = useApp();
	const unifiedCatalogItems = unifiedCatalogGifts;
	const [catalogFilter, setCatalogFilter] = (0, import_react.useState)("all");
	const [catalogSearch, setCatalogSearch] = (0, import_react.useState)("");
	const [catalogSort, setCatalogSort] = (0, import_react.useState)("priority");
	const [isMigratingSchema, setIsMigratingSchema] = (0, import_react.useState)(false);
	const [togglingGiftId, setTogglingGiftId] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)(() => unifiedCatalogItems.find((g) => g.id === "test_gift_alpha_mate_10000") || unifiedCatalogItems[0] || DEFAULT_ALPHA_MATE_TEST_GIFT_CONFIG);
	const [isUploadingAnim, setIsUploadingAnim] = (0, import_react.useState)(false);
	const [isUploadingThumb, setIsUploadingThumb] = (0, import_react.useState)(false);
	const [isProbing, setIsProbing] = (0, import_react.useState)(false);
	const [isConverting, setIsConverting] = (0, import_react.useState)(false);
	const [isSaving, setIsSaving] = (0, import_react.useState)(false);
	const [statusMessage, setStatusMessage] = (0, import_react.useState)(null);
	const [previewNonce, setPreviewNonce] = (0, import_react.useState)(1);
	const [previewMuted, setPreviewMuted] = (0, import_react.useState)(true);
	const [previewLoop, setPreviewLoop] = (0, import_react.useState)(true);
	const [previewSource, setPreviewSource] = (0, import_react.useState)("optimized");
	const [stageControlClicks, setStageControlClicks] = (0, import_react.useState)(0);
	const [isFullScreenTestOpen, setIsFullScreenTestOpen] = (0, import_react.useState)(false);
	const animFileInputRef = (0, import_react.useRef)(null);
	const thumbFileInputRef = (0, import_react.useRef)(null);
	const capabilities = (0, import_react.useMemo)(() => detectDeviceGiftCapabilities(), []);
	const normalizedGiftAdminEmail = firebaseUser?.email?.toLowerCase() || "";
	const isOfficialAdmin = normalizedGiftAdminEmail === "alphamateapp@gmail.com" || normalizedGiftAdminEmail === "faiziromeo102@gmail.com";
	const notify = (type, text) => {
		setStatusMessage({
			type,
			text
		});
		window.setTimeout(() => {
			setStatusMessage((prev) => prev?.text === text ? null : prev);
		}, 5500);
	};
	const handleSelectExisting = (item) => {
		setDraft({ ...item });
		setPreviewSource(item.optimizedFileUrl ? "optimized" : "original");
		setPreviewNonce((n) => n + 1);
	};
	const handleLoadSvgSpecimen = async () => {
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const specimen = {
			...createBlankGiftConfig(),
			id: "sample_transparent_svg_crown",
			name: "Royal Crown SVG (Transparent Test)",
			description: "Sanitized transparent animated SVG gift using SMIL <animateTransform> with zero background box.",
			category: "Test & Showcase",
			coins: 1e3,
			icon: "👑",
			thumbnailUrl: SAMPLE_TRANSPARENT_SVG_URL,
			previewImageUrl: SAMPLE_TRANSPARENT_SVG_URL,
			originalFileUrl: SAMPLE_TRANSPARENT_SVG_URL,
			optimizedFileUrl: SAMPLE_TRANSPARENT_SVG_URL,
			animationUrl: SAMPLE_TRANSPARENT_SVG_URL,
			format: "svg",
			displayMode: "transparent",
			transparencyStatus: "alpha_verified",
			opacity: 100,
			durationMs: 6e3,
			loop: true,
			playbackSpeed: 1,
			position: "center",
			scale: .95,
			priority: 80,
			status: "draft",
			conversionStatus: "not_needed",
			isTestGift: true,
			analysis: {
				format: "svg",
				container: "image/svg+xml",
				codec: "SVG (SMIL)",
				pixFmt: "vector-rgba",
				width: 320,
				height: 320,
				fps: 60,
				durationSec: 5,
				fileSizeBytes: 1850,
				hasAlpha: true,
				hasAudio: false,
				transparencyStatus: "alpha_verified",
				recommendedMode: "transparent",
				androidWebViewCompatible: true,
				warnings: [],
				svgFeatures: {
					hasSmil: true,
					hasCssKeyframes: false,
					unsupportedFeatures: []
				}
			},
			createdAt: now,
			updatedAt: now
		};
		setDraft(specimen);
		setPreviewNonce((n) => n + 1);
		notify("ok", "Loaded transparent SMIL SVG test specimen. Preview all 3 modes on the stage or publish it.");
	};
	const handleUploadAnimation = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setIsUploadingAnim(true);
		try {
			const [localDurationSec, res] = await Promise.all([detectLocalVideoDurationSec(file), uploadAdminGiftFile(file, "animation")]);
			if (!res.success || !res.originalFileUrl || !res.format) {
				notify("err", res.error || "Failed to upload animation file.");
				return;
			}
			const analysis = res.analysis;
			const effectiveDurationSec = analysis?.durationSec && analysis.durationSec >= 1 ? analysis.durationSec : localDurationSec && localDurationSec >= 1 ? localDurationSec : null;
			const detectedDurationMs = effectiveDurationSec ? Math.min(6e4, Math.max(1500, Math.round(effectiveDurationSec * 1e3))) : Math.max(1e4, draft.durationMs);
			const isTransparentNative = res.format === "svga" || res.format === "svg" || Boolean(analysis?.hasAlpha);
			const isVideoUpload = res.format === "webm" || res.format === "mp4" || res.format === "mov";
			setDraft((prev) => ({
				...prev,
				giftKind: "animated",
				originalFileUrl: res.originalFileUrl,
				optimizedFileUrl: res.format === "svga" || res.format === "svg" || res.format === "gif" || res.format === "webm" ? res.originalFileUrl : void 0,
				animationUrl: res.originalFileUrl,
				format: res.format,
				transparencyStatus: analysis?.transparencyStatus || (isTransparentNative ? "alpha_verified" : "unknown"),
				displayMode: isTransparentNative ? "transparent" : analysis?.recommendedMode || "semi_transparent",
				opacity: isTransparentNative ? 100 : 90,
				position: "fullscreen",
				edgeFeather: !isTransparentNative,
				blendMode: "normal",
				loop: isVideoUpload ? false : prev.loop,
				durationMs: detectedDurationMs,
				conversionStatus: res.format === "mov" ? "pending" : "not_needed",
				conversionMessage: res.format === "svga" ? "SVGA uploaded — native transparent canvas playback ready (zero background box)." : res.format === "mov" ? "MOV uploaded — click \"Convert to Optimized WebM (VP9)\" for Android & Web compatibility." : analysis?.hasAlpha ? "Alpha channel verified on upload — pure transparent playback ready." : "Uploaded and analyzed via server ffprobe — Full-width Soft Edge Merge enabled automatically.",
				analysis,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			}));
			setPreviewSource("original");
			setPreviewNonce((n) => n + 1);
			notify(analysis?.warnings?.length ? "warn" : "ok", `Uploaded ${file.name} (${res.format.toUpperCase()}). ${isTransparentNative ? "Native transparency verified — zero background box." : "Full-width edge-feathered merge enabled so corners & borders dissolve seamlessly."}`);
		} catch (err) {
			notify("err", err?.message || "Failed to upload animation file.");
		} finally {
			setIsUploadingAnim(false);
		}
	};
	const handleUploadThumbnail = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setIsUploadingThumb(true);
		try {
			const res = await uploadAdminGiftFile(file, "thumbnail");
			if (!res.success || !res.fileUrl) {
				notify("err", res.error || "Failed to upload thumbnail image.");
				return;
			}
			setDraft((prev) => ({
				...prev,
				thumbnailUrl: res.fileUrl,
				previewImageUrl: res.fileUrl,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			}));
			notify("ok", `Thumbnail uploaded (${file.name}).`);
		} catch (err) {
			notify("err", err?.message || "Failed to upload thumbnail image.");
		} finally {
			setIsUploadingThumb(false);
		}
	};
	const handleRunLiveProbe = async () => {
		const targetUrl = draft.originalFileUrl || draft.animationUrl;
		if (!targetUrl) {
			notify("err", "Upload or select a gift media file first.");
			return;
		}
		setIsProbing(true);
		try {
			const res = await probeAdminLocalGiftFile(targetUrl);
			if (!res.success || !res.analysis) {
				notify("err", res.error || "Server ffprobe inspection failed.");
				return;
			}
			setDraft((prev) => ({
				...prev,
				format: res.format || prev.format,
				transparencyStatus: res.analysis.transparencyStatus,
				durationMs: res.analysis.durationSec && res.analysis.durationSec >= 1.5 ? Math.min(6e4, Math.round(res.analysis.durationSec * 1e3)) : prev.durationMs,
				analysis: res.analysis,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			}));
			notify(res.analysis.hasAlpha ? "ok" : "warn", `Live ffprobe completed: ${res.analysis.codec} (${res.analysis.pixFmt}), ${res.analysis.width}x${res.analysis.height} @ ${res.analysis.fps}fps.`);
		} catch (err) {
			notify("err", err?.message || "Server ffprobe inspection failed.");
		} finally {
			setIsProbing(false);
		}
	};
	const handleConvertToWebm = async () => {
		const sourceUrl = draft.originalFileUrl;
		if (!sourceUrl) {
			notify("err", "Upload a MOV, MP4, or WebM video first.");
			return;
		}
		if (draft.format === "svga" || draft.format === "svg" || draft.format === "gif") {
			notify("warn", "SVGA, SVG, and GIF files play natively without FFmpeg video conversion.");
			return;
		}
		setIsConverting(true);
		setDraft((prev) => ({
			...prev,
			conversionStatus: "converting"
		}));
		try {
			const res = await convertAdminGiftToWebm(sourceUrl);
			if (!res.success || !res.optimizedFileUrl) {
				setDraft((prev) => ({
					...prev,
					conversionStatus: "failed",
					conversionMessage: res.error || "FFmpeg conversion failed."
				}));
				notify("err", res.error || "FFmpeg WebM conversion failed.");
				return;
			}
			setDraft((prev) => ({
				...prev,
				optimizedFileUrl: res.optimizedFileUrl,
				animationUrl: res.optimizedFileUrl,
				conversionStatus: "completed",
				conversionMessage: res.preservedAlpha ? "Converted to VP9 WebM with Alpha (yuva420p) — original preserved separately." : "Converted to optimized VP9 WebM (yuv420p) — source had no alpha channel; original preserved separately.",
				transparencyStatus: res.analysis?.transparencyStatus || prev.transparencyStatus,
				analysis: res.analysis || prev.analysis,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			}));
			setPreviewSource("optimized");
			setPreviewNonce((n) => n + 1);
			notify(res.preservedAlpha ? "ok" : "warn", res.preservedAlpha ? "Converted to VP9 WebM with Alpha! Ready for Transparent Mode." : "Optimized VP9 WebM created (source had no alpha channel — use Semi-Transparent or Overlay/Background Mode).");
		} catch (err) {
			notify("err", err?.message || "FFmpeg WebM conversion failed.");
		} finally {
			setIsConverting(false);
		}
	};
	const handleSaveGift = async (overrideStatus) => {
		if (!draft.name.trim()) {
			notify("err", "Gift name is required.");
			return;
		}
		const playableUrl = draft.optimizedFileUrl || draft.animationUrl || draft.originalFileUrl || "";
		const isStaticMode = draft.giftKind === "static" || !playableUrl;
		if (!isStaticMode && !playableUrl) {
			notify("err", "Upload a WebM/SVGA/MP4 animation or switch Gift Type to Static Sticker before saving.");
			return;
		}
		if (isStaticMode && !draft.thumbnailUrl && !draft.icon) {
			notify("err", "Upload a PNG thumbnail or provide an icon for this static gift.");
			return;
		}
		if (draft.coins < 1) {
			notify("err", "Coin price must be at least 1.");
			return;
		}
		setIsSaving(true);
		try {
			const nextStatus = overrideStatus || draft.status;
			const effectiveKind = isStaticMode ? "static" : "animated";
			const toSave = {
				...draft,
				schemaVersion: 2,
				giftKind: effectiveKind,
				status: nextStatus,
				isActive: nextStatus === "published",
				show: nextStatus === "published",
				animationUrl: effectiveKind === "animated" ? playableUrl : "",
				originalFileUrl: effectiveKind === "animated" ? draft.originalFileUrl || playableUrl : "",
				optimizedFileUrl: effectiveKind === "animated" ? draft.optimizedFileUrl : void 0,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				updatedAtMs: Date.now()
			};
			const res = await saveAdvancedGift(toSave);
			if (res.success) {
				setDraft(toSave);
				notify("ok", res.message);
			} else notify("err", res.message);
		} catch (err) {
			notify("err", err?.message || "Failed to save gift.");
		} finally {
			setIsSaving(false);
		}
	};
	const handleQuickToggleStatus = async (item) => {
		setTogglingGiftId(item.id);
		try {
			const nextStatus = item.status === "published" ? "disabled" : "published";
			const res = await saveAdvancedGift({
				...item,
				status: nextStatus,
				isActive: nextStatus === "published",
				show: nextStatus === "published",
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				updatedAtMs: Date.now()
			});
			if (res.success) {
				if (draft.id === item.id) setDraft((prev) => ({
					...prev,
					status: nextStatus,
					isActive: nextStatus === "published",
					show: nextStatus === "published"
				}));
				notify("ok", `"${item.name}" is now ${nextStatus === "published" ? "LIVE (Published)" : "PAUSED (Hidden)"}.`);
			} else notify("err", res.message);
		} catch (err) {
			notify("err", err?.message || "Unable to toggle gift status.");
		} finally {
			setTogglingGiftId(null);
		}
	};
	const handleMigrateUnifiedSchema = async () => {
		setIsMigratingSchema(true);
		try {
			const res = await migrateUnifiedGiftCatalog();
			notify(res.success ? "ok" : "err", res.message);
		} catch (err) {
			notify("err", err?.message || "Schema migration failed.");
		} finally {
			setIsMigratingSchema(false);
		}
	};
	const handleDeleteGift = async (giftId) => {
		if (giftId === "test_gift_alpha_mate_10000") {
			notify("warn", "The default 10,000-coin Test Gift can be disabled/unpublished, or edited anytime.");
			return;
		}
		const res = await deleteAdvancedGift(giftId);
		if (res.success) {
			notify("ok", res.message);
			if (draft.id === giftId) setDraft(DEFAULT_ALPHA_MATE_TEST_GIFT_CONFIG);
		} else notify("err", res.message);
	};
	const filteredCatalogItems = (0, import_react.useMemo)(() => {
		const q = catalogSearch.trim().toLowerCase();
		return [...unifiedCatalogItems.filter((item) => {
			const hasAnim = item.giftKind === "animated" && Boolean(item.optimizedFileUrl || item.animationUrl || item.originalFileUrl);
			if (catalogFilter === "animated" && !hasAnim) return false;
			if (catalogFilter === "static" && hasAnim) return false;
			if (catalogFilter === "published" && item.status !== "published") return false;
			if (catalogFilter === "inactive" && item.status === "published") return false;
			if (!q) return true;
			return item.name.toLowerCase().includes(q) || item.id.toLowerCase().includes(q) || (item.category || "").toLowerCase().includes(q) || String(item.coins).includes(q);
		})].sort((a, b) => {
			if (catalogSort === "coins_asc") return a.coins - b.coins;
			if (catalogSort === "coins_desc") return b.coins - a.coins;
			if (catalogSort === "newest") return (b.createdAtMs || 0) - (a.createdAtMs || 0);
			if (a.isTestGift && !b.isTestGift) return -1;
			if (!a.isTestGift && b.isTestGift) return 1;
			const pDiff = (a.priority || 50) - (b.priority || 50);
			if (pDiff !== 0) return pDiff;
			return (b.createdAtMs || 0) - (a.createdAtMs || 0);
		});
	}, [
		unifiedCatalogItems,
		catalogFilter,
		catalogSearch,
		catalogSort
	]);
	const previewConfig = (0, import_react.useMemo)(() => {
		if (draft.giftKind === "static") return {
			...draft,
			animationUrl: "",
			optimizedFileUrl: void 0
		};
		const activeUrl = previewSource === "original" ? draft.originalFileUrl || draft.animationUrl : draft.optimizedFileUrl || draft.animationUrl || draft.originalFileUrl;
		return {
			...draft,
			animationUrl: activeUrl,
			optimizedFileUrl: previewSource === "original" ? void 0 : draft.optimizedFileUrl
		};
	}, [draft, previewSource]);
	const previewEvent = (0, import_react.useMemo)(() => {
		if (previewConfig.giftKind === "static" || !previewConfig.animationUrl) return null;
		return {
			id: `admin_preview_${previewConfig.id}_${previewNonce}`,
			gift: advancedGiftConfigToGift(previewConfig),
			senderName: "Super Admin",
			senderVipTier: 5,
			recipientName: "Host Arena",
			comboCount: 1,
			quantity: 1,
			timestamp: Date.now()
		};
	}, [previewConfig, previewNonce]);
	const transparencyBadge = () => {
		switch (draft.transparencyStatus) {
			case "alpha_verified": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-black uppercase",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3" }), "Alpha Channel Verified"]
			});
			case "alpha_limited_gif": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-[10px] font-black uppercase",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3 h-3" }), "GIF 1-Bit Transparency (Limited)"]
			});
			case "opaque_no_alpha": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-400/45 text-rose-200 text-[10px] font-black uppercase",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3 h-3" }), "Opaque — No Alpha Channel"]
			});
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-700/40 border border-zinc-500/40 text-zinc-300 text-[10px] font-bold uppercase",
				children: "Uninspected"
			});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "p-6 rounded-3xl bg-[#120A24] border border-[#A855F7]/30 shadow-2xl space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 flex-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-8 h-8 rounded-xl bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-amber-400 flex items-center justify-center shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-white" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base sm:text-lg font-black text-white",
							children: "Unified Gift Catalog & Animation Manager"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 text-[10px] font-mono font-bold uppercase",
							children: "/gifts Schema v2 • Static & Animated"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-400 mt-1",
					children: "Single unified Firestore catalog for all static sticker gifts and animated WebM/SVGA/MP4 gifts — indexed by status, kind, category, and priority."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								const testGift = unifiedCatalogItems.find((g) => g.id === "test_gift_alpha_mate_10000") || DEFAULT_ALPHA_MATE_TEST_GIFT_CONFIG;
								handleSelectExisting(testGift);
							},
							className: "px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "10,000 Coin Test Gift" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleLoadSvgSpecimen,
							className: "px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SVG Test" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setDraft(createBlankGiftConfig("static"));
								setPreviewNonce((n) => n + 1);
							},
							className: "px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "New Static Gift" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setDraft(createBlankGiftConfig("animated"));
								setPreviewNonce((n) => n + 1);
							},
							className: "px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-black inline-flex items-center gap-1.5 shadow-md cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "New Animated Gift" })]
						})
					]
				})]
			}),
			(catalogSyncStats.legacyCount > 0 || catalogSyncStats.unindexedCount > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5 rounded-2xl bg-amber-500/12 border border-amber-400/35 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "w-4 h-4 text-amber-300 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-amber-100",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold",
								children: "Unified Schema Indexing Available:"
							}),
							" ",
							catalogSyncStats.legacyCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								catalogSyncStats.legacyCount,
								" legacy ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "/advancedGifts"
								}),
								" record",
								catalogSyncStats.legacyCount === 1 ? "" : "s",
								" "
							] }),
							catalogSyncStats.legacyCount > 0 && catalogSyncStats.unindexedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "• " }),
							catalogSyncStats.unindexedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								catalogSyncStats.unindexedCount,
								" pre-v2 gift",
								catalogSyncStats.unindexedCount === 1 ? "" : "s",
								" missing unified index fields (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "giftKind"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "priority"
								}),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "isActive"
								}),
								")."
							] })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: !isOfficialAdmin || isMigratingSchema,
					onClick: handleMigrateUnifiedSchema,
					className: "px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-black inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isMigratingSchema ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMigratingSchema ? "Unifying & Indexing..." : "Unify & Index All Gifts" })]
				})]
			}),
			statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `p-3.5 rounded-2xl border text-xs font-semibold flex items-center gap-2 ${statusMessage.type === "ok" ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-200" : statusMessage.type === "warn" ? "bg-amber-500/15 border-amber-500/40 text-amber-200" : "bg-rose-500/15 border-rose-500/40 text-rose-200"}`,
				children: [statusMessage.type === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusMessage.text })]
			}),
			!isOfficialAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Previewing in read-only mode. Sign in with an Official Admin account (",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
						className: "font-mono",
						children: "alphamateapp@gmail.com"
					}),
					" or ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
						className: "font-mono",
						children: "faiziromeo102@gmail.com"
					}),
					") to upload files, run FFmpeg conversions, and publish changes to Firestore."
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 xl:grid-cols-12 gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "xl:col-span-7 space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-2xl bg-[#180E30] border border-white/10 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-4 h-4 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-black uppercase tracking-wider text-zinc-200",
										children: "1. Gift Type, Thumbnail & Animation Media"
									})]
								}), transparencyBadge()]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/40 border border-white/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setDraft((prev) => ({
										...prev,
										giftKind: "animated"
									})),
									className: `px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${(draft.giftKind || (draft.animationUrl ? "animated" : "static")) === "animated" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow" : "text-zinc-400 hover:text-white"}`,
									children: "Animated Gift (WebM / SVGA / MP4)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setDraft((prev) => ({
										...prev,
										giftKind: "static",
										edgeFeather: false
									})),
									className: `px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${draft.giftKind === "static" ? "bg-amber-500/25 border border-amber-400/50 text-amber-200 shadow" : "text-zinc-400 hover:text-white"}`,
									children: "Static Sticker Gift (PNG / Icon)"
								})]
							}),
							draft.giftKind === "static" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-amber-500/10 border border-amber-400/25 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] text-amber-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold",
										children: "Static Gift Mode:"
									}), " Displays your PNG icon in the Gift Box with particle/banner effects (no video file required)."]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: draft.animationType || "sparkle",
									onChange: (e) => setDraft((prev) => ({
										...prev,
										animationType: e.target.value
									})),
									className: "px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-xs text-white font-semibold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "sparkle",
											children: "Effect: Sparkle"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "heart",
											children: "Effect: Heart Burst"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "crown",
											children: "Effect: Royal Crown"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "ring",
											children: "Effect: Diamond Ring"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "car",
											children: "Effect: Supercar"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "yacht",
											children: "Effect: Luxury Yacht"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "rocket",
											children: "Effect: Rocket"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "dragon",
											children: "Effect: Dragon"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-xl bg-black/30 border border-dashed border-[#A855F7]/40 flex flex-col gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] font-bold text-white flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Animation Asset" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-mono text-purple-300 uppercase",
												children: draft.format
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-zinc-400",
											children: "Supports WebM (VP9 / VP9 Alpha), SVGA (100% transparent), MOV, MP4, animated SVG, and GIF."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: animFileInputRef,
											type: "file",
											accept: ".svga,.webm,.mov,.mp4,.svg,.gif,video/webm,video/quicktime,video/mp4,image/svg+xml,image/gif",
											onChange: handleUploadAnimation,
											className: "hidden"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isUploadingAnim,
											onClick: () => animFileInputRef.current?.click(),
											className: "px-3 py-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isUploadingAnim ? "Uploading & Inspecting..." : "Upload Animation File" })]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-xl bg-black/30 border border-dashed border-white/20 flex flex-col gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] font-bold text-white flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gift Thumbnail / Preview" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-3.5 h-3.5 text-amber-300" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-zinc-400",
											children: "Optional icon shown in Gift Picker Drawer & fallback if device lacks codec."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: thumbFileInputRef,
											type: "file",
											accept: ".png,.jpg,.jpeg,.webp,.gif,.svg,image/*",
											onChange: handleUploadThumbnail,
											className: "hidden"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isUploadingThumb,
											onClick: () => thumbFileInputRef.current?.click(),
											className: "px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isUploadingThumb ? "Uploading Thumbnail..." : "Upload Thumbnail Image" })]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-black/35 border border-white/10 space-y-2.5 text-[11px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-[10px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "truncate text-zinc-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-500",
												children: "Original: "
											}), draft.originalFileUrl || "Not uploaded"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "truncate text-emerald-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-500",
												children: "Optimized: "
											}), draft.optimizedFileUrl || "Using original"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 pt-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: isProbing || !draft.originalFileUrl,
												onClick: handleRunLiveProbe,
												className: "px-3 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isProbing ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isProbing ? "Running FFprobe..." : "Run Live FFprobe Analysis" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: isConverting || !draft.originalFileUrl || draft.format === "svga" || draft.format === "svg" || draft.format === "gif",
												onClick: handleConvertToWebm,
												className: "px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-45",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: `w-3.5 h-3.5 ${isConverting ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isConverting ? "Converting via FFmpeg..." : "Convert to Optimized WebM (VP9)" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "ml-auto px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300 uppercase",
												children: ["Conversion: ", draft.conversionStatus]
											})
										]
									}),
									draft.conversionMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10.5px] text-purple-200",
										children: draft.conversionMessage
									})
								]
							}),
							draft.analysis && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-[#0D071B] border border-white/10 space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10.5px] font-mono",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2 rounded-lg bg-white/5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-zinc-500 text-[9px] uppercase",
													children: "Codec"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-white font-bold truncate",
													children: draft.analysis.codec || "—"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2 rounded-lg bg-white/5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-zinc-500 text-[9px] uppercase",
													children: "Pixel Format"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `font-bold truncate ${draft.analysis.hasAlpha ? "text-emerald-300" : "text-amber-300"}`,
													children: draft.analysis.pixFmt || "—"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2 rounded-lg bg-white/5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-zinc-500 text-[9px] uppercase",
													children: "Dimensions / FPS"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-white font-bold",
													children: [
														draft.analysis.width || 0,
														"×",
														draft.analysis.height || 0,
														" @ ",
														draft.analysis.fps || 0,
														"fps"
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2 rounded-lg bg-white/5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-zinc-500 text-[9px] uppercase",
													children: "Duration / Size"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-white font-bold",
													children: [
														draft.analysis.durationSec || 0,
														"s • ",
														formatBytes(draft.analysis.fileSizeBytes)
													]
												})]
											})
										]
									}),
									draft.analysis.warnings && draft.analysis.warnings.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1.5 pt-1",
										children: draft.analysis.warnings.map((w, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[10.5px] text-amber-200 flex items-start gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: w })]
										}, idx))
									}),
									draft.analysis.svgFeatures && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10.5px] text-emerald-200 flex flex-wrap gap-2 pt-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["SMIL: ", draft.analysis.svgFeatures.hasSmil ? "Yes" : "No"] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["CSS Keyframes: ", draft.analysis.svgFeatures.hasCssKeyframes ? "Yes" : "No"] }),
											draft.analysis.svgFeatures.unsupportedFeatures.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-amber-300",
												children: ["• Sanitized: ", draft.analysis.svgFeatures.unsupportedFeatures.join("; ")]
											})
										]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-2xl bg-[#180E30] border border-white/10 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xs font-black uppercase tracking-wider text-zinc-200",
									children: "2. Gift Metadata & 3 Display Modes"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] font-bold text-zinc-400 uppercase block mb-1",
										children: "Gift Name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: draft.name,
										onChange: (e) => setDraft({
											...draft,
											name: e.target.value
										}),
										className: "w-full h-9 px-3 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-[#EC4899]",
										placeholder: "Alpha Mate Dragon"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] font-bold text-zinc-400 uppercase block mb-1",
										children: "Coin Price (Coins)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1,
										max: 1e7,
										value: draft.coins,
										onChange: (e) => setDraft({
											...draft,
											coins: Math.max(1, Number(e.target.value) || 1)
										}),
										className: "w-full h-9 px-3 rounded-xl bg-black/40 border border-white/15 text-xs text-amber-300 font-mono font-bold focus:outline-none focus:border-[#EC4899]"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] font-bold text-zinc-400 uppercase block mb-1",
										children: "Category"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: draft.category,
										onChange: (e) => setDraft({
											...draft,
											category: e.target.value
										}),
										className: "w-full h-9 px-3 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-[#EC4899]"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] font-bold text-zinc-400 uppercase block mb-1",
										children: "Description"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: draft.description,
										onChange: (e) => setDraft({
											...draft,
											description: e.target.value
										}),
										className: "w-full h-9 px-3 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-[#EC4899]"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10px] font-bold text-zinc-400 uppercase block mb-1",
									children: "Gift ID"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: draft.id,
									onChange: (e) => setDraft({
										...draft,
										id: e.target.value.replace(/[^a-zA-Z0-9_-]/g, "_")
									}),
									className: "w-full h-9 px-3 rounded-xl bg-black/40 border border-white/15 text-xs text-zinc-300 font-mono focus:outline-none focus:border-[#EC4899]"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[10px] font-bold text-zinc-400 uppercase block mb-2",
								children: "Display Mode (Select & Preview Live on Stage)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
								children: [
									{
										mode: "transparent",
										title: "Mode 1: Transparent",
										desc: "Pure alpha cutout, zero background box; host, seats & controls stay visible."
									},
									{
										mode: "semi_transparent",
										title: "Mode 2: Semi-Transparent",
										desc: "10%–100% animation opacity, fade-in/out & particles; UI stays crisp."
									},
									{
										mode: "overlay_background",
										title: "Mode 3: Overlay / Background",
										desc: "Cinematic effect BEHIND host & seats; comments & controls stay on top."
									}
								].map((item) => {
									const active = draft.displayMode === item.mode;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setDraft({
												...draft,
												displayMode: item.mode
											});
											setPreviewNonce((n) => n + 1);
										},
										className: `p-3 rounded-xl text-left border transition-all cursor-pointer ${active ? "bg-gradient-to-br from-[#7928CA]/40 to-[#EC4899]/30 border-[#EC4899] shadow-lg" : "bg-black/30 border-white/10 hover:border-white/25"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-black text-white",
											children: item.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-300 mt-1 leading-snug",
											children: item.desc
										})]
									}, item.mode);
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[10px] font-bold text-zinc-400 flex justify-between mb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Opacity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-amber-300 font-mono",
											children: [draft.opacity, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 10,
										max: 100,
										value: draft.opacity,
										onChange: (e) => setDraft({
											...draft,
											opacity: Number(e.target.value)
										}),
										className: "w-full accent-[#EC4899]"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[10px] font-bold text-zinc-400 flex justify-between mb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Duration" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-amber-300 font-mono",
											children: [(draft.durationMs / 1e3).toFixed(1), "s"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 1500,
										max: 3e4,
										step: 500,
										value: Math.min(3e4, draft.durationMs),
										onChange: (e) => setDraft({
											...draft,
											durationMs: Number(e.target.value)
										}),
										className: "w-full accent-[#EC4899]"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[10px] font-bold text-zinc-400 flex justify-between mb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Scale" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-amber-300 font-mono",
											children: [draft.scale.toFixed(2), "x"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: .4,
										max: 1.5,
										step: .05,
										value: draft.scale,
										onChange: (e) => setDraft({
											...draft,
											scale: Number(e.target.value)
										}),
										className: "w-full accent-[#EC4899]"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[10px] font-bold text-zinc-400 flex justify-between mb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Speed" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-amber-300 font-mono",
											children: [draft.playbackSpeed.toFixed(2), "x"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: .5,
										max: 2,
										step: .1,
										value: draft.playbackSpeed,
										onChange: (e) => setDraft({
											...draft,
											playbackSpeed: Number(e.target.value)
										}),
										className: "w-full accent-[#EC4899]"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] font-bold text-zinc-400 uppercase block mb-1",
										children: "Position"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: draft.position,
										onChange: (e) => setDraft({
											...draft,
											position: e.target.value
										}),
										className: "w-full h-9 px-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-white",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "center",
												children: "Center"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "top",
												children: "Top"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "bottom",
												children: "Bottom"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "fullscreen",
												children: "Fullscreen"
											})
										]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] font-bold text-zinc-400 uppercase block mb-1",
										children: "Format"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: draft.format,
										onChange: (e) => setDraft({
											...draft,
											format: e.target.value
										}),
										className: "w-full h-9 px-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-white uppercase",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "webm",
												children: "WebM (VP9)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "svga",
												children: "SVGA (Transparent)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "mov",
												children: "MOV (QuickTime)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "mp4",
												children: "MP4 (H.264/HEVC)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "svg",
												children: "SVG (Animated)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "gif",
												children: "GIF (Animated)"
											})
										]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] font-bold text-zinc-400 uppercase block mb-1",
										children: "Priority (1–100)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1,
										max: 100,
										value: draft.priority,
										onChange: (e) => setDraft({
											...draft,
											priority: Math.min(100, Math.max(1, Number(e.target.value) || 50))
										}),
										className: "w-full h-9 px-3 rounded-xl bg-black/50 border border-white/15 text-xs text-white font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] font-bold text-zinc-400 uppercase block mb-1",
										children: "Publish Status"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: draft.status,
										onChange: (e) => setDraft({
											...draft,
											status: e.target.value
										}),
										className: "w-full h-9 px-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-white capitalize",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "draft",
												children: "Draft"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "processing",
												children: "Processing"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "published",
												children: "Published"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "disabled",
												children: "Disabled"
											})
										]
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-black/30 border border-purple-500/25",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10px] font-bold text-purple-200 uppercase block mb-1",
									children: "Video Edge Blend Mode"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: draft.blendMode || "normal",
									onChange: (e) => {
										setDraft({
											...draft,
											blendMode: e.target.value
										});
										setPreviewNonce((n) => n + 1);
									},
									className: "w-full h-9 px-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "normal",
											children: "Normal (Rich Full Colors)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "screen",
											children: "Screen (Auto-Remove Black BG)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "lighten",
											children: "Lighten (Soft Glow Merge)"
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-start gap-2 cursor-pointer text-xs text-zinc-200 pt-2 sm:pt-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: draft.edgeFeather !== void 0 ? draft.edgeFeather : draft.format !== "svga" && draft.format !== "svg" && draft.transparencyStatus !== "alpha_verified",
											onChange: (e) => {
												setDraft({
													...draft,
													edgeFeather: e.target.checked
												});
												setPreviewNonce((n) => n + 1);
											},
											className: "accent-[#EC4899] mt-0.5"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-white block leading-tight",
											children: "Soft Blurred Edge Merge"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: "Dissolves all 4 corners & top/bottom/side edges into screen"
										})] })]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-4 text-xs text-zinc-200 pt-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: draft.loop,
											onChange: (e) => setDraft({
												...draft,
												loop: e.target.checked
											}),
											className: "accent-[#EC4899]"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Loop Animation" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: draft.enableParticles !== false,
											onChange: (e) => setDraft({
												...draft,
												enableParticles: e.target.checked
											}),
											className: "accent-[#EC4899]"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mode 2/3 Particles" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: draft.enableSound !== false,
											onChange: (e) => setDraft({
												...draft,
												enableSound: e.target.checked
											}),
											className: "accent-[#EC4899]"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Play Media Audio" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: Boolean(draft.isTestGift),
											onChange: (e) => setDraft({
												...draft,
												isTestGift: e.target.checked
											}),
											className: "accent-cyan-400"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-cyan-300 font-bold",
											children: "Mark as [TEST GIFT]"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 pt-3 border-t border-white/10",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isSaving,
										onClick: () => handleSaveGift("published"),
										className: "px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 text-black text-xs font-black inline-flex items-center gap-1.5 shadow-lg cursor-pointer disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSaving ? "Saving..." : "Publish to Live & Party Rooms" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isSaving,
										onClick: () => handleSaveGift("draft"),
										className: "px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Draft" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isSaving,
										onClick: () => handleSaveGift("disabled"),
										className: "px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/35 text-amber-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Unpublish / Disable" })]
									}),
									draft.id !== "test_gift_alpha_mate_10000" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleDeleteGift(draft.id),
										className: "ml-auto px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Delete" })]
									})
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "xl:col-span-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-2xl bg-[#180E30] border border-white/10 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4 text-cyan-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-black uppercase tracking-wider text-zinc-200",
										children: "7-Layer Live Room Preview"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [
										draft.optimizedFileUrl && draft.optimizedFileUrl !== draft.originalFileUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setPreviewSource((s) => s === "optimized" ? "original" : "optimized");
												setPreviewNonce((n) => n + 1);
											},
											className: "px-2 py-1 rounded-lg bg-white/10 text-[10px] font-mono text-purple-200 cursor-pointer",
											children: ["Src: ", previewSource]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setPreviewMuted((m) => !m),
											className: "p-1.5 rounded-lg bg-white/10 text-zinc-200 hover:text-white cursor-pointer",
											title: previewMuted ? "Unmute Preview" : "Mute Preview",
											children: previewMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setPreviewLoop((l) => !l),
											className: `px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${previewLoop ? "bg-emerald-500/20 text-emerald-300" : "bg-white/10 text-zinc-300"}`,
											children: previewLoop ? "Loop ON" : "Once"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setPreviewNonce((n) => n + 1),
											className: "px-2 py-1 rounded-lg bg-[#7928CA] text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Replay" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: !previewEvent,
											onClick: () => {
												setPreviewNonce((n) => n + 1);
												setIsFullScreenTestOpen(true);
											},
											className: "px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#EC4899] to-amber-500 text-white text-[10px] font-black inline-flex items-center gap-1 cursor-pointer disabled:opacity-40",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Full-Screen Test" })]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative mx-auto w-full max-w-[290px] aspect-[9/16] rounded-3xl overflow-hidden border-2 border-[#A855F7]/40 bg-gradient-to-b from-[#170933] via-[#0F0622] to-[#080312] shadow-2xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_28%,rgba(168,85,247,0.35),rgba(10,4,22,0.95)_70%)]" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversalGiftPlayer, {
										event: previewEvent,
										layer: "background",
										forceMuted: previewMuted,
										previewLoopOverride: previewLoop
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative z-10 pt-12 px-3 flex flex-col items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 to-[#EC4899] p-0.5 shadow-lg",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-full h-full rounded-full bg-[#1C1036] flex items-center justify-center text-sm font-black text-amber-300",
													children: "HOST"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 px-2 py-0.5 rounded-full bg-black/60 text-[9px] font-bold text-white",
												children: "Alpha Host 👑"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-4 gap-2 w-full",
											children: [
												1,
												2,
												3,
												4
											].map((seat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col items-center p-1.5 rounded-xl bg-black/45 border border-white/15 backdrop-blur-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "w-7 h-7 rounded-full bg-purple-900/70 border border-purple-400/50 flex items-center justify-center text-[9px] font-bold text-purple-200",
													children: ["S", seat]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[8px] text-zinc-300 mt-0.5",
													children: ["Seat ", seat]
												})]
											}, seat))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversalGiftPlayer, {
										event: previewEvent,
										layer: "foreground",
										forceMuted: previewMuted,
										previewLoopOverride: previewLoop
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute top-2 left-2 right-2 z-[45] flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-full bg-black/70 border border-white/15 text-[9px] font-black text-white",
											children: "🔴 LIVE • 7-Layer Test"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-full bg-black/70 border border-amber-400/40 text-[8.5px] font-mono text-amber-300 uppercase",
											children: draft.displayMode.replace("_", " ")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute bottom-2 left-2 right-2 z-40 space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1 pointer-events-none",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "inline-block px-2 py-0.5 rounded-lg bg-black/65 border border-white/10 text-[9px] text-zinc-200",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-purple-300 font-bold",
													children: "Sara:"
												}), " Comments stay 100% readable!"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "inline-block px-2 py-0.5 rounded-lg bg-amber-500/20 border border-amber-400/40 text-[9px] text-amber-200 font-bold",
												children: [
													"🎁 ",
													draft.name,
													" (",
													draft.coins.toLocaleString(),
													" 💰)"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative z-50 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setStageControlClicks((c) => c + 1),
												className: "flex-1 py-1.5 px-2 rounded-full bg-black/75 hover:bg-black/90 border border-emerald-400/50 text-[9.5px] font-bold text-emerald-300 cursor-pointer",
												children: [
													"Tap Control Test (",
													stageControlClicks,
													" clicks OK)"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setPreviewNonce((n) => n + 1),
												className: "px-2.5 py-1.5 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-[9.5px] font-black cursor-pointer inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-2.5 h-2.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gift" })]
											})]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-2 border-t border-white/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] font-bold text-zinc-400 uppercase mb-1.5",
									children: "Current Engine Format Support Check"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5 text-[9.5px] font-mono",
									children: [
										{
											label: "WebM VP9",
											ok: capabilities.webmVp9
										},
										{
											label: "SVGA Canvas",
											ok: capabilities.svgaAnimation
										},
										{
											label: "MP4 H.264",
											ok: capabilities.mp4H264
										},
										{
											label: "MOV Direct",
											ok: capabilities.movQuickTime
										},
										{
											label: "SVG Anim",
											ok: capabilities.svgAnimation
										},
										{
											label: "GIF Anim",
											ok: capabilities.gifAnimation
										}
									].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `px-2 py-0.5 rounded-md border ${c.ok ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-300" : "bg-amber-500/15 border-amber-500/35 text-amber-200"}`,
										children: [
											c.label,
											": ",
											c.ok ? "YES" : "CONVERT"
										]
									}, c.label))
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-2xl bg-[#180E30] border border-white/10 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-black uppercase tracking-wider text-zinc-200",
									children: [
										"Unified Gift Catalog (",
										catalogSyncStats.total,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-zinc-400",
									children: [
										"All static & animated gifts from canonical ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "font-mono text-purple-300",
											children: "/gifts"
										}),
										". Select any item to edit, publish, pause, or delete."
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-emerald-300 font-mono",
									children: [
										catalogSyncStats.animatedCount,
										" Animated • ",
										catalogSyncStats.staticCount,
										" Static • ",
										catalogSyncStats.publishedCount,
										" Live"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1 min-w-[160px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: catalogSearch,
										onChange: (e) => setCatalogSearch(e.target.value),
										placeholder: "Search name, category, ID, or coins...",
										className: "w-full pl-8 pr-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-[11px] text-white placeholder-zinc-500 focus:outline-none focus:border-[#A855F7]"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: catalogSort,
									onChange: (e) => setCatalogSort(e.target.value),
									className: "px-2.5 py-1.5 rounded-lg bg-black/40 border border-white/10 text-[10.5px] font-bold text-zinc-200 cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "priority",
											children: "Sort: Priority (Indexed)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "coins_asc",
											children: "Sort: Coins Low → High"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "coins_desc",
											children: "Sort: Coins High → Low"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "newest",
											children: "Sort: Newest First"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [
									{
										id: "all",
										label: `All (${catalogSyncStats.total})`
									},
									{
										id: "animated",
										label: `Animated (${catalogSyncStats.animatedCount})`
									},
									{
										id: "static",
										label: `Static (${catalogSyncStats.staticCount})`
									},
									{
										id: "published",
										label: `Published (${catalogSyncStats.publishedCount})`
									},
									{
										id: "inactive",
										label: `Draft/Paused (${catalogSyncStats.draftOrPausedCount})`
									}
								].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCatalogFilter(tab.id),
									className: `px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${catalogFilter === tab.id ? "bg-[#7928CA] text-white shadow" : "bg-black/35 text-zinc-400 hover:text-white border border-white/10"}`,
									children: tab.label
								}, tab.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2 max-h-96 overflow-y-auto pr-1",
								children: filteredCatalogItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-6 text-center rounded-xl bg-black/25 border border-white/5 text-xs text-zinc-400",
									children: "No gifts match your current search or filter."
								}) : filteredCatalogItems.map((item) => {
									const isSelected = draft.id === item.id;
									const hasAnim = item.giftKind === "animated" && Boolean(item.optimizedFileUrl || item.animationUrl || item.originalFileUrl);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => handleSelectExisting(item),
										className: `p-2.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-2 ${isSelected ? "bg-[#7928CA]/25 border-[#EC4899]" : "bg-black/30 border-white/10 hover:border-white/25"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [item.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: item.thumbnailUrl,
												alt: item.name,
												className: "w-9 h-9 rounded-lg object-contain bg-black/40 p-1 shrink-0"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-lg bg-black/40 flex items-center justify-center text-lg shrink-0",
												children: item.icon || "🎁"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 flex-wrap",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-bold text-white truncate max-w-[135px]",
															children: item.name
														}),
														item.isTestGift && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "px-1.5 py-0.2 rounded bg-cyan-500/25 border border-cyan-400/40 text-cyan-200 text-[8.5px] font-black uppercase",
															children: "TEST"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `px-1.5 py-0.2 rounded border text-[8px] font-black uppercase ${hasAnim ? "bg-purple-500/20 border-purple-400/35 text-purple-200" : "bg-amber-500/20 border-amber-400/35 text-amber-200"}`,
															children: hasAnim ? item.format.toUpperCase() : "STATIC"
														}),
														item.needsSchemaSync && item.sourceCollection !== "default" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "px-1.5 py-0.2 rounded bg-orange-500/20 border border-orange-400/40 text-orange-200 text-[8px] font-black uppercase",
															children: item.sourceCollection === "advancedGifts" ? "LEGACY" : "UNINDEXED"
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[10px] text-zinc-400 font-mono flex items-center gap-1.5 flex-wrap",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-amber-300 font-bold",
															children: [item.coins.toLocaleString(), " 💰"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["P", item.priority] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "truncate max-w-[90px]",
															children: item.category
														}),
														hasAnim && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [(item.durationMs / 1e3).toFixed(1), "s"] })] })
													]
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: !isOfficialAdmin || togglingGiftId === item.id,
												title: item.status === "published" ? "Pause / hide from users" : "Publish live to users",
												onClick: (e) => {
													e.stopPropagation();
													handleQuickToggleStatus(item);
												},
												className: `px-2 py-1 rounded-full text-[9px] font-black uppercase inline-flex items-center gap-1 cursor-pointer disabled:opacity-50 ${item.status === "published" ? "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30" : item.status === "disabled" ? "bg-rose-500/20 text-rose-300 hover:bg-rose-500/30" : "bg-amber-500/20 text-amber-300 hover:bg-amber-500/30"}`,
												children: [item.status === "published" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.status })]
											}), item.id !== "test_gift_alpha_mate_10000" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												title: "Delete gift from unified catalog",
												onClick: (e) => {
													e.stopPropagation();
													handleDeleteGift(item.id);
												},
												className: "p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 transition-colors cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
											})]
										})]
									}, item.id);
								})
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-[10.5px] text-zinc-400 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 font-mono",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Active Test WebM Asset: ", UPLOADED_TEST_WEBM_URL] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All animation layers enforce pointer-events: none • Live controls remain interactive" })]
			}),
			isFullScreenTestOpen && previewEvent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-[120] bg-[#090414] flex flex-col overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(139,92,246,0.42),rgba(18,8,38,0.96)_62%,#06020E_100%)]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversalGiftPlayer, {
						event: previewEvent,
						layer: "background",
						forceMuted: previewMuted,
						previewLoopOverride: previewLoop
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 flex-1 flex flex-col items-center pt-20 px-4 pointer-events-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-center gap-8 mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-amber-400 via-yellow-300 to-[#EC4899] shadow-[0_0_24px_rgba(251,191,36,0.45)]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full h-full rounded-full bg-[#1C1036] flex items-center justify-center text-sm font-black text-amber-300",
										children: "HOST"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1.5 text-xs font-black text-amber-300",
									children: "Alpha Host"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-16 h-16 rounded-full p-1 bg-gradient-to-tr from-purple-400 via-[#EC4899] to-amber-300 shadow-[0_0_20px_rgba(168,85,247,0.4)]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full h-full rounded-full bg-[#1C1036] flex items-center justify-center text-xs font-black text-purple-200",
										children: "VIP 1"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1.5 text-[11px] font-bold text-purple-200",
									children: "VIP Guest"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-3 w-full max-w-sm",
							children: [
								1,
								2,
								3,
								4,
								5,
								6,
								7,
								8
							].map((seat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center p-2 rounded-2xl bg-black/35 border border-white/10 backdrop-blur-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-full bg-purple-950/80 border border-amber-400/50 flex items-center justify-center text-xs font-bold text-amber-200",
									children: seat
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-zinc-300 mt-1",
									children: ["Seat ", seat]
								})]
							}, seat))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversalGiftPlayer, {
						event: previewEvent,
						layer: "foreground",
						forceMuted: previewMuted,
						previewLoopOverride: previewLoop
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-4 inset-x-4 z-50 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 py-1.5 rounded-xl bg-black/75 border border-white/15 backdrop-blur-md text-xs text-white font-bold flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: draft.name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-400",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-300 font-mono uppercase",
									children: draft.format
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-400",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-cyan-300",
									children: draft.edgeFeather !== false && draft.format !== "svga" && draft.format !== "svg" ? "Soft Edge Merge ON" : "Native Transparent"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPreviewMuted((m) => !m),
									className: "min-h-[40px] px-3 rounded-xl bg-black/75 border border-white/20 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
									children: [previewMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: previewMuted ? "Muted" : "Sound On" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPreviewNonce((n) => n + 1),
									className: "min-h-[40px] px-3 rounded-xl bg-[#7928CA] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Replay" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setIsFullScreenTestOpen(false),
									className: "min-h-[40px] px-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black inline-flex items-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Close Test" })]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative z-40 p-4 max-w-md w-full mx-auto space-y-2 pointer-events-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-block px-3 py-1 rounded-xl bg-black/60 border border-white/10 text-xs text-zinc-200 backdrop-blur-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-300 font-bold",
									children: "Super Admin"
								}),
								" sent",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-pink-300 font-bold",
									children: draft.name
								}),
								" (",
								draft.coins.toLocaleString(),
								" coins)"
							]
						})
					})
				]
			})
		]
	});
};
// src/screens/AdminDashboard.tsx
var AdminDashboard = () => {
	const { liveStreams, setDeviceMode, customLogoUrl, openLiveStream, agencyApplications, reviewAgencyApplication, hostJoinRequests, approveHostJoinRequest, rejectHostJoinRequest, officialCoinSellerProfiles, adminAllocateAgencyCoins, agencyTransactions, firebaseUser, giftTransactions } = useApp();
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [selectedStreamId, setSelectedStreamId] = (0, import_react.useState)(liveStreams[0]?.id || "");
	const [actionNotice, setActionNotice] = (0, import_react.useState)(null);
	const [deletionRequests, setDeletionRequests] = (0, import_react.useState)([]);
	const [processingRequestUid, setProcessingRequestUid] = (0, import_react.useState)(null);
	const [stockAllocationInputs, setStockAllocationInputs] = (0, import_react.useState)({});
	const [allocatingAgencyId, setAllocatingAgencyId] = (0, import_react.useState)(null);
	const [adminSection, setAdminSection] = (0, import_react.useState)("overview");
	const [broadConfig, setBroadConfig] = (0, import_react.useState)({
		allowPrivateRooms: true,
		allowSeatEmojis: true,
		allowGalleryBackgrounds: true,
		allowMusicPlayer: true,
		announcementBanner: ""
	});
	const [savingBroadConfig, setSavingBroadConfig] = (0, import_react.useState)(false);
	const normalizedAdminEmail = firebaseUser?.email?.toLowerCase() || "";
	const isOfficialAdminUser = normalizedAdminEmail === "alphamateapp@gmail.com" || normalizedAdminEmail === "faiziromeo102@gmail.com";
	(0, import_react.useEffect)(() => {
		const unsubBroad = subscribeToBroadAdminConfig((cfg) => {
			setBroadConfig(cfg);
		});
		return () => {
			unsubBroad();
		};
	}, []);
	const handleSaveBroadConfig = async () => {
		setSavingBroadConfig(true);
		try {
			await saveBroadAdminConfigToFirestore(broadConfig);
			setActionNotice("BROAD section configuration saved and synced live to all Party Rooms.");
			setTimeout(() => setActionNotice(null), 4e3);
		} catch (err) {
			setActionNotice(err?.message || "Unable to save BROAD configuration.");
			setTimeout(() => setActionNotice(null), 4e3);
		} finally {
			setSavingBroadConfig(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (!isOfficialAdminUser) return;
		let unsubscribe;
		try {
			unsubscribe = subscribeToAccountDeletionRequests((items) => {
				setDeletionRequests(items);
			});
		} catch (err) {
			console.warn("Account deletion queue listener error:", err);
		}
		return () => {
			if (unsubscribe) unsubscribe();
		};
	}, [isOfficialAdminUser]);
	const activeMonitorStream = liveStreams.find((s) => s.id === selectedStreamId) || liveStreams[0];
	const totalViewers = liveStreams.reduce((acc, s) => acc + s.viewerCount, 0);
	const totalGiftCoins = giftTransactions.reduce((acc, g) => acc + (g.totalCoins || 0), 0);
	const totalHostDiamonds = giftTransactions.reduce((acc, g) => acc + (g.hostDiamonds || 0), 0);
	const totalAppShareCoins = giftTransactions.reduce((acc, g) => acc + (g.appShareCoins || 0), 0);
	const handleAction = async (type, stream) => {
		const targetUid = stream.host?.id;
		const hostName = stream.host?.displayName || "Host";
		if (!targetUid) return;
		const res = await recordAdminModerationAction({
			targetUserId: targetUid,
			actionKind: type === "Warning" ? "admin_warning" : "live_suspended",
			reason: type === "Warning" ? `Broadcast moderation warning on "${stream.title}"` : `Live stream "${stream.title}" terminated for guideline violation`,
			adminMessage: type === "Warning" ? "Please follow Alpha Mate Live streaming guidelines during your broadcast." : "Your live stream was terminated and Live access has been temporarily suspended for 24 hours.",
			durationHours: type === "Terminate" ? 24 : null,
			isPermanent: false,
			streamIdToClose: type === "Terminate" ? stream.id : void 0
		});
		setActionNotice(res.success ? `Admin action applied: [${type}] persisted and delivered to ${hostName}.` : res.error || `Unable to deliver [${type}] to ${hostName}.`);
		setTimeout(() => setActionNotice(null), 4e3);
	};
	const handleDeletionQueueAction = async (reqItem, action) => {
		try {
			setProcessingRequestUid(reqItem.uid);
			await adminProcessAccountDeletionRequest(reqItem, action);
			setActionNotice(action === "restore" ? `Account restored to active status for ${reqItem.displayName} (${reqItem.email}).` : `Permanent deletion marked finalized for ${reqItem.displayName} (${reqItem.email}).`);
			setTimeout(() => setActionNotice(null), 4e3);
		} catch (err) {
			setActionNotice(err?.message || "Unable to process account deletion request.");
			setTimeout(() => setActionNotice(null), 4e3);
		} finally {
			setProcessingRequestUid(null);
		}
	};
	const handleAllocateAgencyStock = async (agencyId) => {
		const raw = stockAllocationInputs[agencyId] || "100000";
		const amount = parseInt(raw.replace(/[^0-9]/g, ""), 10);
		if (!amount || amount <= 0) {
			setActionNotice("Please enter a valid positive coin stock amount.");
			setTimeout(() => setActionNotice(null), 3500);
			return;
		}
		setAllocatingAgencyId(agencyId);
		try {
			const res = await adminAllocateAgencyCoins(agencyId, amount);
			setActionNotice(res.message);
			if (res.success) setStockAllocationInputs((prev) => ({
				...prev,
				[agencyId]: ""
			}));
		} finally {
			setAllocatingAgencyId(null);
			setTimeout(() => setActionNotice(null), 4e3);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full h-full min-h-0 bg-[#07040D] text-white flex flex-col overflow-hidden antialiased selection:bg-[#7928CA]/30",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "shrink-0 h-16 border-b border-[#A855F7]/20 bg-[#0C061A]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlphaMateLogo, {
						size: "sm",
						showText: true,
						withGlow: true,
						customLogoUrl
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-6 w-[1px] bg-zinc-700 mx-1 hidden sm:block" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#7928CA]/20 border border-[#A855F7]/30 text-xs font-mono font-bold text-[#C084FC]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-3.5 h-3.5 animate-pulse text-emerald-400" }), "ADMIN STREAM MONITOR CONSOLE"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 sm:gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 p-1 rounded-xl bg-black/50 border border-white/10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setAdminSection("overview"),
							className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${adminSection === "overview" ? "bg-[#7928CA] text-white shadow" : "text-zinc-400 hover:text-white"}`,
							children: "Overview"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setAdminSection("gifts"),
							className: `px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${adminSection === "gifts" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow" : "text-zinc-300 hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Unified Gift Catalog" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setAdminSection("rtc"),
							className: `px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${adminSection === "rtc" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow" : "text-zinc-300 hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "w-3.5 h-3.5 text-cyan-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "RTC Engine" })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setDeviceMode("mobile"),
					className: "flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white font-bold text-xs shadow-lg shadow-[#7928CA]/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline",
						children: "Switch to Mobile View"
					})]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-6 pb-24 max-w-7xl w-full mx-auto space-y-6",
				children: [
					actionNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs font-semibold flex items-center gap-2 animate-fade-in",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: actionNotice })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 rounded-3xl bg-[#120A24] border border-[#A855F7]/20 shadow-lg",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-zinc-400 text-xs font-bold uppercase mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active Broadcasts" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-4 h-4 text-[#EC4899] animate-pulse" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-2xl font-black text-white font-mono",
										children: [liveStreams.length, " Streams"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-emerald-400 mt-1 flex items-center gap-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100% Streaming Pipeline Health" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 rounded-3xl bg-[#120A24] border border-[#A855F7]/20 shadow-lg",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-zinc-400 text-xs font-bold uppercase mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Live Concurrent Viewers" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-[#A855F7]" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-2xl font-black text-white font-mono",
										children: totalViewers.toLocaleString()
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-emerald-400 mt-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Peak: 14,200 this session" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 rounded-3xl bg-[#120A24] border border-[#A855F7]/20 shadow-lg",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-zinc-400 text-xs font-bold uppercase mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "60/40 Gift Revenue (Rs. 2.50)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "w-4 h-4 text-amber-400" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-2xl font-black text-amber-300 font-mono",
										children: [totalGiftCoins.toLocaleString(), " Coins"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-emerald-300 font-mono font-bold mt-0.5",
										children: [
											"Gross: ",
											formatPkr(calculateCoinPricePkr(totalGiftCoins)),
											" · App 40%: ",
											formatPkr(calculateCoinPricePkr(totalAppShareCoins))
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-zinc-300 mt-1 font-mono",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Host 60%: ",
											totalHostDiamonds.toLocaleString(),
											" 💎 (",
											formatPkr(calculateDiamondValuePkr(totalHostDiamonds)),
											")"
										] })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 rounded-3xl bg-[#120A24] border border-[#A855F7]/20 shadow-lg",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-zinc-400 text-xs font-bold uppercase mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Safety & Auto-Mod" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 text-emerald-400" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-2xl font-black text-emerald-400 font-mono",
										children: "0 Infractions"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-zinc-400 mt-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AI stream vision scanner active" })
									})
								]
							})
						]
					}),
					adminSection === "rtc" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RtcEngineManagementPanel, { onToast: (msg) => {
						setActionNotice(msg);
						setTimeout(() => setActionNotice(null), 4e3);
					} }),
					adminSection !== "rtc" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedGiftManager, {}),
					adminSection === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[#120A24] border border-[#A855F7]/25 p-5 shadow-xl space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-5 h-5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-black text-white",
												children: "BROAD Section Live Controls"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-zinc-400",
												children: "Manage Party Room features & live BROAD announcement banner from Admin Panel"
											})] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: !isOfficialAdminUser || savingBroadConfig,
											onClick: handleSaveBroadConfig,
											className: "px-4 py-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow cursor-pointer disabled:opacity-50",
											children: savingBroadConfig ? "Saving..." : "Save BROAD Settings"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
										children: [
											["allowPrivateRooms", "Private Rooms (Password)"],
											["allowSeatEmojis", "Seat Emoji Reactions"],
											["allowGalleryBackgrounds", "Gallery Room Themes"],
											["allowMusicPlayer", "Party Music Player"]
										].map(([key, label]) => {
											const enabled = broadConfig[key] !== false;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setBroadConfig((prev) => ({
													...prev,
													[key]: !enabled
												})),
												className: `p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${enabled ? "bg-emerald-500/10 border-emerald-400/35 text-white" : "bg-white/5 border-white/10 text-zinc-400"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold",
													children: label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${enabled ? "bg-emerald-500/20 text-emerald-300" : "bg-zinc-700/60 text-zinc-400"}`,
													children: enabled ? "ON" : "OFF"
												})]
											}, key);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400",
											children: "BROAD Discovery Announcement Banner (optional)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											maxLength: 180,
											value: broadConfig.announcementBanner || "",
											onChange: (e) => setBroadConfig((prev) => ({
												...prev,
												announcementBanner: e.target.value
											})),
											placeholder: "e.g. Welcome to Alpha Mate Live Party! Tap any room or host your own BROAD.",
											className: "w-full h-10 px-3.5 rounded-xl bg-[#0B0616] border border-white/15 focus:border-[#A855F7] focus:outline-none text-xs text-white"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "lg:col-span-2 rounded-3xl bg-[#120A24] border border-[#A855F7]/20 p-5 shadow-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between mb-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-base font-bold text-white",
											children: "Live Broadcast Feeds"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-zinc-400",
											children: "Monitor stream uptime, resolution, and viewer density"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												placeholder: "Filter streams...",
												value: searchQuery,
												onChange: (e) => setSearchQuery(e.target.value),
												className: "h-9 pl-9 pr-3 rounded-xl bg-[#0B0616] border border-white/10 text-xs text-white focus:outline-none focus:border-[#A855F7]"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-left text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "border-b border-white/10 text-zinc-400 uppercase text-[10px] tracking-wider",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "pb-3 font-semibold",
														children: "Host / Room"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "pb-3 font-semibold",
														children: "Category"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "pb-3 font-semibold",
														children: "Viewers"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "pb-3 font-semibold",
														children: "Bitrate"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "pb-3 font-semibold text-right",
														children: "Moderation Actions"
													})
												]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
												className: "divide-y divide-white/5",
												children: liveStreams.map((stream) => {
													const isSelected = selectedStreamId === stream.id;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
														className: `hover:bg-white/[0.02] transition-colors ${isSelected ? "bg-[#1C1036]/50" : ""}`,
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-3",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-center gap-2.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																		src: safeImageSrc(stream.host.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
																		alt: stream.host.displayName,
																		className: "w-8 h-8 rounded-full object-cover border border-[#A855F7]"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																		className: "font-bold text-white",
																		children: stream.host.displayName
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																		className: "text-[10px] text-zinc-400 max-w-[140px] truncate",
																		children: stream.title
																	})] })]
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-3",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "px-2 py-0.5 rounded-md bg-[#21133D] text-[10px] font-semibold text-[#C084FC]",
																	children: stream.category
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-3 font-mono text-zinc-200",
																children: stream.viewerCount.toLocaleString()
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-3 font-mono text-emerald-400",
																children: "4.8 Mbps (1080p)"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-3 text-right",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-center justify-end gap-1.5",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			onClick: () => setSelectedStreamId(stream.id),
																			className: "px-2.5 py-1 rounded-lg bg-[#251745] hover:bg-[#352163] text-white text-[10px] font-bold",
																			children: "Inspect"
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			onClick: () => handleAction("Warning", stream),
																			className: "px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-[10px] font-bold",
																			children: "Warn"
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			onClick: () => handleAction("Terminate", stream),
																			className: "px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[10px] font-bold",
																			children: "Terminate"
																		})
																	]
																})
															})
														]
													}, stream.id);
												})
											})]
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3xl bg-[#120A24] border border-[#A855F7]/20 p-5 shadow-xl flex flex-col justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between mb-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Real-time Stream Monitor" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[9px] font-bold",
												children: "LIVE FEED"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative rounded-2xl overflow-hidden aspect-video bg-black border border-white/10 mb-3",
											children: [
												safeImageSrc(activeMonitorStream?.thumbnail) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: safeImageSrc(activeMonitorStream?.thumbnail),
													alt: "Monitor",
													className: "w-full h-full object-cover"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/70 text-[9px] font-mono text-white",
													children: ["PID: ", activeMonitorStream?.id]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] text-white bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Host: ", activeMonitorStream?.host.displayName] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono text-amber-300",
														children: [activeMonitorStream?.viewerCount, " viewers"]
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between text-zinc-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Audio Codec:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-white",
														children: "Opus 128kbps stereo"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between text-zinc-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Video Encoding:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-white",
														children: "H.264 / NVENC (Hardware)"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between text-zinc-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Latency to Edge:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-emerald-400",
														children: "142ms (Ultra-Low)"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between text-zinc-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reported Violations:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-white",
														children: "0 Flags"
													})]
												})
											]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => {
											if (activeMonitorStream) {
												setDeviceMode("mobile");
												openLiveStream(activeMonitorStream);
											}
										},
										className: "w-full mt-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold hover:brightness-110 cursor-pointer",
										children: "Open Full Stream In-App"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[#120A24] border border-[#A855F7]/20 p-5 shadow-xl space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-white/10 pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-5 h-5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-black text-white",
											children: "Official Agency License Applications"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400",
											children: "Review creator KYC & approve official Coin Seller or Host Agency licenses"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold border border-amber-400/30",
										children: [agencyApplications.filter((a) => a.status === "pending").length, " Pending Review"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b border-white/10 text-zinc-400 uppercase text-[10px] tracking-wider",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Applicant"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Agency Type"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Agency Name & Tag"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "WhatsApp / Phone"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "CNIC / ID"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Status"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2 text-right",
													children: "Official Decision"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "divide-y divide-white/5",
											children: agencyApplications.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "hover:bg-white/5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-3 font-bold text-white",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: app.applicantName }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-[10px] text-zinc-500 font-mono",
															children: ["ID: ", app.applicantUniqueId]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-3",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `px-2 py-0.5 rounded text-[10px] font-bold uppercase ${app.type === "coin_seller" ? "bg-amber-400/20 text-amber-300" : "bg-purple-500/20 text-purple-300"}`,
															children: app.type === "coin_seller" ? "Coin Seller" : "Host Agency"
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "font-bold text-zinc-200",
															children: app.agencyName
														}), app.agencyTag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[9.5px] font-mono text-amber-400",
															children: [
																"[",
																app.agencyTag,
																"]"
															]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-3 font-mono text-zinc-300",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: app.whatsapp }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[10px] text-zinc-500",
															children: app.phoneNumber
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-3 font-mono text-zinc-400",
														children: app.idCardNumber || "N/A (Exempt)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-3",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `px-2 py-0.5 rounded-full text-[9.5px] font-bold uppercase ${app.status === "approved" ? "bg-emerald-500/20 text-emerald-300" : app.status === "rejected" ? "bg-rose-500/20 text-rose-300" : "bg-amber-400/20 text-amber-300"}`,
															children: app.status
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-3 text-right",
														children: app.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-end gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																onClick: () => {
																	const res = reviewAgencyApplication(app.id, "reject");
																	setActionNotice(res.message);
																	setTimeout(() => setActionNotice(null), 4e3);
																},
																className: "px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[10.5px] font-bold cursor-pointer",
																children: "Reject"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																onClick: () => {
																	const res = reviewAgencyApplication(app.id, "approve");
																	setActionNotice(res.message);
																	setTimeout(() => setActionNotice(null), 4e3);
																},
																className: "px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-[10.5px] font-bold cursor-pointer border border-emerald-500/30",
																children: "Approve License"
															})]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] text-zinc-500 font-mono",
															children: "Processed"
														})
													})
												]
											}, app.id))
										})]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[#120A24] border border-purple-500/25 p-5 shadow-xl space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5 text-purple-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-black text-white",
											children: "Host Agency Join Requests"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400",
											children: "Real-time creator requests from Firestore agency_requests. Approving activates Host Agency membership on their profile."
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-300 text-xs font-bold border border-purple-500/30 font-mono",
										children: [hostJoinRequests.filter((r) => r.status === "pending").length, " Pending"]
									})]
								}), hostJoinRequests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-4 rounded-2xl bg-[#0B0616] border border-white/10 text-xs text-zinc-400",
									children: "No Host Agency join requests submitted yet."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left border-collapse text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b border-white/10 text-zinc-400 uppercase text-[10px]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2.5",
													children: "Applicant"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2.5",
													children: "Selected Host Agency"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2.5",
													children: "WhatsApp & Hours"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2.5",
													children: "Status"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2.5 text-right",
													children: "Action"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "divide-y divide-white/5",
											children: hostJoinRequests.map((req) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "hover:bg-white/5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-3 font-bold text-white",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: req.displayName }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-[10px] text-zinc-500 font-mono",
															children: ["ID: ", req.uniqueId]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "font-bold text-zinc-200",
															children: req.agencyName || req.agencyId
														}), req.agencyCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[9.5px] font-mono text-amber-400",
															children: ["Code: ", req.agencyCode]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-3 font-mono text-zinc-300",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: req.whatsapp }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-[10px] text-zinc-500",
															children: [req.expectedHours, " hrs/week"]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-3",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `px-2 py-0.5 rounded-full text-[9.5px] font-bold uppercase ${req.status === "approved" ? "bg-emerald-500/20 text-emerald-300" : req.status === "rejected" ? "bg-rose-500/20 text-rose-300" : "bg-amber-400/20 text-amber-300"}`,
															children: req.status
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-3 text-right",
														children: req.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-end gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => {
																	const res = rejectHostJoinRequest(req.id, "Request was declined by Alpha Mate Super Admin.");
																	setActionNotice(res.message);
																	setTimeout(() => setActionNotice(null), 4e3);
																},
																className: "px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[10.5px] font-bold cursor-pointer",
																children: "Reject"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => {
																	const res = approveHostJoinRequest(req.id);
																	setActionNotice(res.message);
																	setTimeout(() => setActionNotice(null), 4e3);
																},
																className: "px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-[10.5px] font-bold cursor-pointer border border-emerald-500/30",
																children: "Approve Host"
															})]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] text-zinc-500 font-mono",
															children: "Processed"
														})
													})
												]
											}, req.id))
										})]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[#120A24] border border-amber-400/25 p-5 shadow-xl space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-5 h-5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-black text-white",
											children: "Approved Coin Seller Agencies & Stock Allocation"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400",
											children: "Approved Coin Seller Agencies start with 0 Coins. Only Official Admin can allocate stock."
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2.5 py-1 rounded-full bg-amber-400/15 text-amber-300 text-xs font-bold border border-amber-400/30 font-mono",
										children: [officialCoinSellerProfiles.length, " Approved Merchant(s)"]
									})]
								}), !isOfficialAdminUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-[#0B0616] border border-white/10 text-xs text-zinc-400",
									children: [
										"Sign in as ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-200 font-mono",
											children: "alphamateapp@gmail.com"
										}),
										" to allocate Coin Seller agency stock."
									]
								}) : officialCoinSellerProfiles.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-4 rounded-2xl bg-[#0B0616] border border-white/10 text-xs text-zinc-400",
									children: "No approved Coin Seller Agencies yet. Approve a pending application above first."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2.5",
									children: officialCoinSellerProfiles.map((agency) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3.5 rounded-2xl bg-[#0B0616] border border-white/10 flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-black text-white",
												children: agency.agencyName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[9px] font-mono",
												children: agency.agencyCode
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10.5px] text-zinc-400 mt-0.5 font-mono",
											children: [
												"Owner: ",
												agency.ownerName || agency.ownerUserId,
												" • Current Stock:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-amber-300",
													children: [(agency.agencyBalance || 0).toLocaleString(), " Coins"]
												})
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 1,
												placeholder: "100000",
												value: stockAllocationInputs[agency.agencyId] ?? "",
												onChange: (e) => setStockAllocationInputs((prev) => ({
													...prev,
													[agency.agencyId]: e.target.value
												})),
												className: "w-32 h-9 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs font-mono text-white"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: allocatingAgencyId === agency.agencyId,
												onClick: () => handleAllocateAgencyStock(agency.agencyId),
												className: "px-3 h-9 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-black font-black text-[11px] uppercase cursor-pointer hover:brightness-110 disabled:opacity-50",
												children: allocatingAgencyId === agency.agencyId ? "Allocating..." : "Allocate Stock"
											})]
										})]
									}, agency.agencyId))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[#120A24] border border-amber-400/25 p-5 shadow-xl space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "w-5 h-5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-black text-white",
											children: "60/40 Gift Revenue Split Ledger (Host Diamonds vs App Share)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400",
											children: "Real-time audit of all live, party, moments, PK & demo gifts"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2.5 py-1 rounded-full bg-amber-400/15 text-amber-300 text-xs font-bold border border-amber-400/30 font-mono",
										children: [
											"App 40%: ",
											totalAppShareCoins.toLocaleString(),
											" Coins (",
											formatPkr(calculateCoinPricePkr(totalAppShareCoins)),
											")"
										]
									})]
								}), giftTransactions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-4 rounded-2xl bg-[#0B0616] border border-white/10 text-xs text-zinc-400",
									children: "No gift transactions recorded yet. Send any gift in Live, Party, Moments or Wallet Demo to see the 60/40 split here."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b border-white/10 text-zinc-400 uppercase text-[10px] tracking-wider",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Gift & Context"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Sender"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Recipient Host"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Total Coins"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "60% Host 💎"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2 text-right",
													children: "40% App Share"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "divide-y divide-white/5 font-mono",
											children: giftTransactions.slice(0, 25).map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "hover:bg-white/[0.02]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 font-sans",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-bold text-white",
															children: [
																tx.giftIcon,
																" ",
																tx.giftName,
																" ",
																tx.quantity > 1 ? `x${tx.quantity}` : ""
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "ml-2 px-1.5 py-0.5 rounded bg-purple-500/20 text-[#C084FC] text-[9px] uppercase font-bold",
															children: tx.context
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 text-zinc-300 font-sans",
														children: tx.senderName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 text-zinc-200 font-sans",
														children: tx.recipientName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 text-white",
														children: tx.totalCoins.toLocaleString()
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 text-pink-300 font-bold",
														children: [
															"+",
															tx.hostDiamonds.toLocaleString(),
															" 💎"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 text-right text-amber-300 font-bold",
														children: [tx.appShareCoins.toLocaleString(), " Coins"]
													})
												]
											}, tx.id))
										})]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[#120A24] border border-emerald-400/25 p-5 shadow-xl space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "w-5 h-5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-black text-white",
											children: "Official Agency Coin Transfer Audit Ledger"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400",
											children: "Real-time atomic Firestore transfers from Coin Seller Agencies to user Gifting Wallets"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2.5 py-1 rounded-full bg-emerald-400/15 text-emerald-300 text-xs font-bold border border-emerald-400/30 font-mono",
										children: [
											"Total Distributed: ",
											agencyTransactions.reduce((acc, t) => acc + (t.coins || 0), 0).toLocaleString(),
											" Coins"
										]
									})]
								}), agencyTransactions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-4 rounded-2xl bg-[#0B0616] border border-white/10 text-xs text-zinc-400",
									children: "No agency coin transfers recorded yet."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b border-white/10 text-zinc-400 uppercase text-[10px] tracking-wider",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Agency"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Recipient"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Transferred"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Agency Remaining"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2 text-right",
													children: "Ref & Time"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "divide-y divide-white/5 font-mono",
											children: agencyTransactions.slice(0, 25).map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "hover:bg-white/[0.02]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 font-sans font-bold text-white",
														children: [tx.agencyName || "Official Agency", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "ml-1.5 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[9px] uppercase",
															children: tx.type === "order_delivery" ? "Order" : "Direct"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 font-sans text-zinc-200",
														children: [
															tx.recipientName,
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-zinc-500 font-mono text-[10px]",
																children: [
																	"(",
																	tx.recipientUniqueId,
																	")"
																]
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 text-emerald-300 font-bold",
														children: [
															"+",
															tx.coins.toLocaleString(),
															" 🪙"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 text-amber-300",
														children: tx.remainingBalance.toLocaleString()
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 text-right text-zinc-400 text-[10px]",
														children: [
															tx.referenceId || tx.id.slice(-8),
															" • ",
															tx.timestamp
														]
													})
												]
											}, tx.id))
										})]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-[#120A24] border border-rose-500/25 p-5 shadow-xl space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-black text-white",
											children: "Official Account Deletion & Deactivation Queue (15-Day Review)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400",
											children: "OTP-verified permanent deletions remain pending for 15 days; temporary deactivations never expire"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-300 text-xs font-bold border border-rose-500/30",
										children: [deletionRequests.filter((r) => r.status === "pending_official_deletion").length, " Pending 15-Day Delete"]
									})]
								}), !isOfficialAdminUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-[#0B0616] border border-white/10 text-xs text-zinc-400",
									children: [
										"Sign in with the official administrator account (",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-200 font-mono",
											children: "alphamateapp@gmail.com"
										}),
										") to view and manage live account deletion requests."
									]
								}) : deletionRequests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-4 rounded-2xl bg-[#0B0616] border border-white/10 text-xs text-zinc-400",
									children: "No account deactivation or permanent deletion requests recorded yet."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b border-white/10 text-zinc-400 uppercase text-[10px] tracking-wider",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "User"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Request Type"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "OTP Verified"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "15-Day Scheduled Date"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Reason"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2",
													children: "Status"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pb-2 text-right",
													children: "Official Actions"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "divide-y divide-white/5",
											children: deletionRequests.map((reqItem) => {
												const scheduledMs = reqItem.scheduledPermanentDeletionAt ? Date.parse(reqItem.scheduledPermanentDeletionAt) : NaN;
												const daysRemaining = Number.isFinite(scheduledMs) ? Math.max(0, Math.ceil((scheduledMs - Date.now()) / 864e5)) : null;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													className: "hover:bg-white/[0.02]",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-3",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "font-bold text-white",
																	children: reqItem.displayName
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "text-[10px] text-zinc-400",
																	children: reqItem.email
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "text-[10px] text-zinc-500 font-mono",
																	children: ["ID: ", reqItem.uniqueId || reqItem.uid]
																})
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-3",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: `px-2 py-0.5 rounded text-[10px] font-bold uppercase ${reqItem.type === "permanent_delete" ? "bg-rose-500/20 text-rose-300" : "bg-purple-500/20 text-purple-300"}`,
																children: reqItem.type === "permanent_delete" ? "Permanent Delete" : "Temp Deactivation"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-3",
															children: reqItem.otpVerified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-emerald-400 font-semibold",
																children: "Yes (Email OTP)"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-zinc-500",
																children: "N/A"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-3 font-mono text-[11px] text-zinc-300",
															children: reqItem.type === "deactivation" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-emerald-300",
																children: "Never (Unlimited Recovery)"
															}) : reqItem.scheduledPermanentDeletionAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: new Date(reqItem.scheduledPermanentDeletionAt).toLocaleDateString() }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "text-[10px] text-amber-300",
																children: [daysRemaining, " day(s) remaining"]
															})] }) : "—"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-3 max-w-[180px] truncate text-zinc-400",
															children: reqItem.reason || "No reason provided"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-3",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: `px-2 py-0.5 rounded-full text-[9.5px] font-bold uppercase ${reqItem.status === "pending_official_deletion" ? "bg-amber-500/20 text-amber-300" : reqItem.status === "deactivated" ? "bg-purple-500/20 text-purple-300" : reqItem.status === "recovered" ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300"}`,
																children: reqItem.status.replace(/_/g, " ")
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-3 text-right",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-end gap-1.5",
																children: [
																	(reqItem.status === "deactivated" || reqItem.status === "pending_official_deletion") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																		type: "button",
																		disabled: processingRequestUid === reqItem.uid,
																		onClick: () => handleDeletionQueueAction(reqItem, "restore"),
																		className: "px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-[10.5px] font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Restore" })]
																	}),
																	reqItem.status === "pending_official_deletion" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																		type: "button",
																		disabled: processingRequestUid === reqItem.uid,
																		onClick: () => handleDeletionQueueAction(reqItem, "finalize"),
																		className: "px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[10.5px] font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Finalize" })]
																	}),
																	(reqItem.status === "recovered" || reqItem.status === "permanently_deleted") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[10px] text-zinc-500 font-mono",
																		children: "Closed"
																	})
																]
															})
														})
													]
												}, reqItem.uid);
											})
										})]
									})
								})]
							})
						]
					})
				]
			})
		})]
	});
};
export { AdminDashboard };
