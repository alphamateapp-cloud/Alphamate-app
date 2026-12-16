import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { E as ToggleLeft, Hn as CircleCheck, J as ShieldAlert, K as ShieldCheck, Kt as LayoutGrid, L as SlidersHorizontal, M as Square, Mn as Copy, Mt as Megaphone, P as Sparkles, Q as Settings2, R as SlidersVertical, S as TriangleAlert, T as ToggleRight, W as ShoppingBag, Wn as CircleAlert, Xt as Images, Yn as Check, Zt as Image, _n as FileCode2, _t as PenLine, an as Gift, cn as FolderOpen, ct as Radio, d as Video, dt as Plus, et as Search, ft as Play, hr as ArrowLeft, jn as Cpu, kn as Crown, l as VolumeX, ln as FolderKanban, lr as Award, mn as Film, on as Gem, qt as Layers, r as X, rn as HardDrive, rt as Save, s as WandSparkles, st as RefreshCw, u as Volume2, w as Trash2, xr as require_react, y as Upload, yn as Eye, zn as CircleX, zt as Lock } from "./vendor-icons-BTdpsz-M.js";
import { At as mergeAllManageableGifts, Bt as toggleSuperAdminGiftActive, Ct as DEFAULT_PARTY_ROOM_SETTINGS, Dt as formatBytesCompact, Et as deleteSuperAdminMedia, Ft as saveLiveRoomSettings, Gt as audioManager, Ht as upsertSuperAdminDoc, It as savePartyRoomSettings, Lt as saveSuperAdminGift, Mt as replaceSuperAdminMedia, Nt as saveAppConfig, Ot as isAuthorizedSuperAdminEmail, Pt as saveFeatureFlags, Rt as subscribeToSuperAdminCollection, St as DEFAULT_LIVE_ROOM_SETTINGS, Tt as deleteSuperAdminGift, Ut as verifySuperAdminAccess, Vt as uploadSuperAdminMedia, bt as DEFAULT_FEATURE_FLAGS, jt as removeSuperAdminDoc, kt as listSuperAdminMedia, n as useApp, wt as cleanupUnusedSuperAdminMedia, xt as DEFAULT_GIFT_CATEGORIES, yt as DEFAULT_APP_CONFIG, zt as subscribeToSuperAdminSingleton } from "./AppContext-Cv6Lp4gH.js";
import { l as auth } from "./firebase-C7XFEa4G.js";
import { A as subscribeToUnifiedGiftCatalog, j as unifiedGiftToGift } from "./giftMediaCache-D22dT7EQ.js";
import { n as detectGreenScreenFromFile, r as extractTransparentThumbnailFromFile, t as UniversalGiftPlayer } from "./UniversalGiftPlayer-cdLlEnA-.js";
import { r as require_jsx_runtime } from "./vendor-motion-7MnpM6yq.js";
import { t as RtcEngineManagementPanel } from "./RtcEngineManagementPanel-oIqhrjU7.js";
// src/components/superadmin/MediaLibraryModule.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var MediaLibraryModule = ({ usedUrls, pickerMode = false, filterKind = "all", onSelectAsset, onClosePicker, onToast }) => {
	const [assets, setAssets] = (0, import_react.useState)([]);
	const [totalBytes, setTotalBytes] = (0, import_react.useState)(0);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [search, setSearch] = (0, import_react.useState)("");
	const [formatFilter, setFormatFilter] = (0, import_react.useState)(filterKind === "thumbnail" ? "png" : "all");
	const [uploadProgress, setUploadProgress] = (0, import_react.useState)(null);
	const [uploadingLabel, setUploadingLabel] = (0, import_react.useState)("");
	const [previewAsset, setPreviewAsset] = (0, import_react.useState)(null);
	const [replacingId, setReplacingId] = (0, import_react.useState)(null);
	const [confirmDeleteAsset, setConfirmDeleteAsset] = (0, import_react.useState)(null);
	const [confirmCleanup, setConfirmCleanup] = (0, import_react.useState)(false);
	const [busyAction, setBusyAction] = (0, import_react.useState)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	const replaceInputRef = (0, import_react.useRef)(null);
	const loadAssets = async () => {
		setLoading(true);
		try {
			const res = await listSuperAdminMedia();
			setAssets(res.assets);
			setTotalBytes(res.totalBytes);
		} catch (err) {
			onToast(err?.message || "Unable to load Media Library", "error");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadAssets();
	}, []);
	const isAssetUsed = (asset) => {
		const clean = String(asset.url || "").split("?")[0];
		return usedUrls.has(asset.url) || usedUrls.has(clean);
	};
	const unusedManagedAssets = (0, import_react.useMemo)(() => assets.filter((a) => a.managed && !isAssetUsed(a)), [assets, usedUrls]);
	const filteredAssets = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		return assets.filter((asset) => {
			if (filterKind === "thumbnail" && ![
				"png",
				"webp",
				"jpg",
				"svg",
				"svg_animated"
			].includes(asset.format)) return false;
			if (filterKind === "animation" && ![
				"webm",
				"svg",
				"svg_animated",
				"mp4",
				"png",
				"gif"
			].includes(asset.format)) return false;
			if (formatFilter === "unused") {
				if (!asset.managed || isAssetUsed(asset)) return false;
			} else if (formatFilter === "svg") {
				if (asset.format !== "svg" && asset.format !== "svg_animated") return false;
			} else if (formatFilter !== "all") {
				if (asset.baseFormat !== formatFilter && asset.format !== formatFilter) return false;
			}
			if (q) {
				if (!`${asset.label} ${asset.originalName} ${asset.format} ${asset.purpose}`.toLowerCase().includes(q)) return false;
			}
			return true;
		});
	}, [
		assets,
		search,
		formatFilter,
		filterKind,
		usedUrls
	]);
	const handleUploadFiles = async (e) => {
		const files = e.target.files;
		if (!files || files.length === 0) return;
		const fileList = Array.from(files);
		e.target.value = "";
		for (let i = 0; i < fileList.length; i++) {
			const file = fileList[i];
			setUploadingLabel(`${file.name} (${i + 1}/${fileList.length})`);
			setUploadProgress(5);
			try {
				const res = await uploadSuperAdminMedia(file, {
					purpose: filterKind === "thumbnail" ? "thumbnail" : "general",
					label: file.name
				}, (pct) => setUploadProgress(pct));
				onToast(`Uploaded ${file.name} (${res.format.toUpperCase()})`, "success");
				if (pickerMode && onSelectAsset && fileList.length === 1) onSelectAsset(res.asset);
			} catch (err) {
				onToast(err?.message || `Failed to upload ${file.name}`, "error");
			}
		}
		setUploadProgress(null);
		setUploadingLabel("");
		await loadAssets();
	};
	const handleReplaceTrigger = (asset) => {
		if (!asset.managed) {
			onToast("Legacy assets are read-only here. Upload a new asset instead.", "info");
			return;
		}
		setReplacingId(asset.id);
		replaceInputRef.current?.click();
	};
	const handleReplaceFile = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file || !replacingId) return;
		setUploadingLabel(`Replacing with ${file.name}...`);
		setUploadProgress(10);
		try {
			await replaceSuperAdminMedia(replacingId, file, (pct) => setUploadProgress(pct));
			onToast("Media asset replaced successfully.", "success");
			await loadAssets();
		} catch (err) {
			onToast(err?.message || "Failed to replace media file", "error");
		} finally {
			setReplacingId(null);
			setUploadProgress(null);
			setUploadingLabel("");
		}
	};
	const handleDeleteAsset = async () => {
		if (!confirmDeleteAsset) return;
		setBusyAction(true);
		try {
			await deleteSuperAdminMedia(confirmDeleteAsset.id);
			onToast(`Deleted ${confirmDeleteAsset.label}`, "success");
			setConfirmDeleteAsset(null);
			await loadAssets();
		} catch (err) {
			onToast(err?.message || "Failed to delete asset", "error");
		} finally {
			setBusyAction(false);
		}
	};
	const handleCleanupUnused = async () => {
		setBusyAction(true);
		try {
			const res = await cleanupUnusedSuperAdminMedia(Array.from(usedUrls));
			onToast(res.deletedCount > 0 ? `Cleaned ${res.deletedCount} unused file(s), freed ${formatBytesCompact(res.freedBytes)}.` : "No unused managed media files found.", "success");
			setConfirmCleanup(false);
			await loadAssets();
		} catch (err) {
			onToast(err?.message || "Cleanup failed", "error");
		} finally {
			setBusyAction(false);
		}
	};
	const copyAssetUrl = async (url) => {
		try {
			await navigator.clipboard.writeText(url);
			onToast("Asset URL copied.", "info");
		} catch {
			onToast(url, "info");
		}
	};
	const formatLabel = (fmt) => {
		if (fmt === "svg_animated") return "ANIM SVG";
		return fmt.toUpperCase();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileInputRef,
				type: "file",
				multiple: !pickerMode,
				accept: ".png,.webm,.svg,.mp4,.webp,.jpg,.jpeg,.gif,image/png,video/webm,image/svg+xml,video/mp4",
				onChange: handleUploadFiles,
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: replaceInputRef,
				type: "file",
				accept: ".png,.webm,.svg,.mp4,.webp,.jpg,.jpeg,.gif",
				onChange: handleReplaceFile,
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-semibold text-white",
							children: pickerMode ? "Select or Upload Media Asset" : "Centralized Media Library"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-400 mt-0.5 tabular-nums",
							children: [
								assets.length,
								" files · ",
								formatBytesCompact(totalBytes),
								" · PNG, WebM, SVG, Animated SVG, MP4"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [pickerMode && onClosePicker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClosePicker,
								className: "h-11 px-3 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium active:scale-95 transition",
								children: "Close"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => fileInputRef.current?.click(),
								disabled: uploadProgress !== null,
								className: "h-11 px-4 rounded-xl bg-amber-500 text-slate-950 font-semibold text-xs flex items-center gap-1.5 active:scale-95 transition disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }), "Upload"]
							})]
						})]
					}),
					uploadProgress !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#0B0E14] border border-amber-500/30 rounded-xl p-3 space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-amber-300 truncate",
								children: uploadingLabel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-white font-semibold tabular-nums",
								children: [uploadProgress, "%"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 rounded-full bg-white/10 overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-amber-400 transition-all duration-150",
								style: { width: `${uploadProgress}%` }
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: search,
									onChange: (e) => setSearch(e.target.value),
									placeholder: "Search filename or format...",
									className: "w-full h-11 pl-9 pr-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void loadAssets(),
								"aria-label": "Refresh media library",
								className: "h-11 w-11 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center text-slate-300 active:scale-95 transition",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-4 h-4 ${loading ? "animate-spin" : ""}` })
							}),
							!pickerMode && unusedManagedAssets.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setConfirmCleanup(true),
								className: "h-11 px-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-medium flex items-center gap-1.5 active:scale-95 transition whitespace-nowrap",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-3.5 h-3.5" }),
									"Clean (",
									unusedManagedAssets.length,
									")"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar",
						children: [
							{
								id: "all",
								label: "All"
							},
							{
								id: "png",
								label: "PNG"
							},
							{
								id: "webm",
								label: "WebM"
							},
							{
								id: "svg",
								label: "SVG / Anim"
							},
							{
								id: "mp4",
								label: "MP4"
							},
							...!pickerMode ? [{
								id: "unused",
								label: `Unused (${unusedManagedAssets.length})`
							}] : []
						].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setFormatFilter(tab.id),
							className: `h-9 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition ${formatFilter === tab.id ? "bg-amber-500 text-slate-950 font-semibold" : "bg-[#0B0E14] text-slate-300 border border-white/[0.07]"}`,
							children: tab.label
						}, tab.id))
					})
				]
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [
					1,
					2,
					3,
					4
				].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-44 rounded-2xl bg-[#131822] border border-white/[0.06] animate-pulse" }, n))
			}) : filteredAssets.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-8 h-8 text-slate-500 mx-auto" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium text-slate-200",
						children: "No matching media files"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-400",
						children: "Upload PNG thumbnails, transparent WebM, SVG / Animated SVG, or MP4 animations."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3",
				children: filteredAssets.map((asset) => {
					const used = isAssetUsed(asset);
					const isVideo = asset.baseFormat === "webm" || asset.baseFormat === "mp4";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-white/[0.08] rounded-2xl overflow-hidden flex flex-col",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => pickerMode && onSelectAsset ? onSelectAsset(asset) : setPreviewAsset(asset),
							className: "relative h-28 bg-[#0B0E14] flex items-center justify-center overflow-hidden cursor-pointer",
							children: [
								isVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									src: asset.url,
									muted: true,
									loop: true,
									playsInline: true,
									autoPlay: true,
									className: "w-full h-full object-contain"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: asset.url,
									alt: asset.label,
									loading: "lazy",
									className: "w-full h-full object-contain p-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/75 text-[10px] font-semibold text-amber-300 tracking-wide",
									children: formatLabel(asset.format)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `absolute top-2 right-2 px-1.5 py-0.5 rounded text-[10px] font-medium ${used ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800/90 text-slate-400"}`,
									children: used ? "In Use" : "Unused"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2.5 space-y-2 flex-1 flex flex-col justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-white truncate",
								title: asset.label,
								children: asset.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-400 tabular-nums mt-0.5",
								children: [formatBytesCompact(asset.fileSizeBytes), asset.durationSec ? ` · ${asset.durationSec.toFixed(1)}s` : ""]
							})] }), pickerMode && onSelectAsset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onSelectAsset(asset),
								className: "w-full h-10 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center justify-center gap-1 active:scale-95 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), "Use Asset"]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPreviewAsset(asset),
										"aria-label": "Preview asset",
										className: "flex-1 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center active:scale-95 transition",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void copyAssetUrl(asset.url),
										"aria-label": "Copy asset URL",
										className: "flex-1 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center active:scale-95 transition",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" })
									}),
									asset.managed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleReplaceTrigger(asset),
										"aria-label": "Replace file",
										className: "flex-1 h-9 rounded-lg bg-white/[0.06] text-amber-300 flex items-center justify-center active:scale-95 transition",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setConfirmDeleteAsset(asset),
										"aria-label": "Delete asset",
										className: "flex-1 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center active:scale-95 transition",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
									})] })
								]
							})]
						})]
					}, asset.id);
				})
			}),
			previewAsset && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[140] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md bg-[#131822] border border-white/10 rounded-2xl overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-3 border-b border-white/[0.08]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-white truncate",
									children: previewAsset.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-400 tabular-nums",
									children: [
										formatLabel(previewAsset.format),
										" · ",
										formatBytesCompact(previewAsset.fileSizeBytes)
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPreviewAsset(null),
								className: "w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-72 bg-[#0B0E14] flex items-center justify-center p-4",
							children: previewAsset.baseFormat === "webm" || previewAsset.baseFormat === "mp4" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: previewAsset.url,
								controls: true,
								autoPlay: true,
								loop: true,
								playsInline: true,
								className: "max-h-full max-w-full rounded-lg"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: previewAsset.url,
								alt: previewAsset.label,
								className: "max-h-full max-w-full object-contain"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 flex items-center justify-between gap-2 border-t border-white/[0.08]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs text-slate-400",
								children: [previewAsset.isAnimatedSvg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-400" }) : previewAsset.baseFormat === "svg" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode2, { className: "w-4 h-4 text-sky-400" }) : previewAsset.kind === "animation" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-4 h-4 text-violet-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: previewAsset.hasAlpha ? "Alpha transparency supported" : "Standard opaque layer" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void copyAssetUrl(previewAsset.url),
								className: "h-10 px-3 rounded-xl bg-white/[0.08] text-xs font-medium text-white",
								children: "Copy URL"
							})]
						})
					]
				})
			}),
			confirmDeleteAsset && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[150] bg-black/80 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm bg-[#131822] border border-white/10 rounded-2xl p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-semibold text-white",
							children: "Delete Media File?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-400 mt-1",
							children: [
								"\"",
								confirmDeleteAsset.label,
								"\" will be permanently removed from Super Admin media storage."
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmDeleteAsset(null),
							className: "h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busyAction,
							onClick: () => void handleDeleteAsset(),
							className: "h-11 px-4 rounded-xl bg-rose-600 text-white text-xs font-semibold disabled:opacity-50",
							children: busyAction ? "Deleting..." : "Delete File"
						})]
					})]
				})
			}),
			confirmCleanup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[150] bg-black/80 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm bg-[#131822] border border-white/10 rounded-2xl p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-5 h-5 text-amber-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-semibold text-white",
							children: "Clean Up Unused Media?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-400 mt-1",
							children: [
								"This removes ",
								unusedManagedAssets.length,
								" Super Admin media file(s) that are not referenced by any gift, banner, frame, entry effect, or store item."
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmCleanup(false),
							className: "h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busyAction,
							onClick: () => void handleCleanupUnused(),
							className: "h-11 px-4 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold disabled:opacity-50",
							children: busyAction ? "Cleaning..." : "Clean Up Now"
						})]
					})]
				})
			})
		]
	});
};
// src/components/superadmin/GiftEditorModal.tsx
var DEFAULT_NEW_GIFT = (defaultCategory) => {
	const now = Date.now();
	const iso = new Date(now).toISOString();
	return {
		id: `gift_sa_${now.toString(36)}`,
		schemaVersion: 2,
		giftKind: "animated",
		name: "",
		description: "",
		category: defaultCategory || "Popular",
		coins: 99,
		tier: "common",
		icon: "🎁",
		thumbnailUrl: "",
		previewImageUrl: "",
		originalFileUrl: "",
		optimizedFileUrl: "",
		animationUrl: "",
		format: "webm",
		animationType: "sparkle",
		displayMode: "transparent",
		transparencyStatus: "unknown",
		opacity: 95,
		volume: 100,
		durationMs: 5e3,
		loop: false,
		playbackSpeed: 1,
		position: "fullscreen",
		scale: 1,
		priority: 50,
		displayOrder: 50,
		enableParticles: true,
		enableSound: true,
		edgeFeather: false,
		blendMode: "normal",
		status: "published",
		isActive: true,
		show: true,
		conversionStatus: "not_needed",
		createdAt: iso,
		createdAtMs: now,
		updatedAt: iso,
		updatedAtMs: now
	};
};
function mapMediaFormatToGiftFormat(rawFmt) {
	const f = String(rawFmt || "").toLowerCase();
	if (f === "svg_animated" || f === "svg") return "svg";
	if (f === "webm") return "webm";
	if (f === "mp4") return "mp4";
	if (f === "mov") return "mov";
	if (f === "png") return "png";
	if (f === "gif") return "gif";
	if (f === "svga") return "svga";
	return "webm";
}
var GiftEditorModal = ({ editingGift, categories, usedUrls, onSaved, onClose, onToast }) => {
	const isEditing = Boolean(editingGift);
	const defaultCat = categories[0]?.name || "Popular";
	const [draft, setDraft] = (0, import_react.useState)(() => editingGift ? {
		...editingGift,
		opacity: editingGift.opacity ?? 95,
		volume: editingGift.volume ?? 100,
		displayOrder: editingGift.displayOrder ?? editingGift.priority ?? 50
	} : DEFAULT_NEW_GIFT(defaultCat));
	const [thumbUploadPct, setThumbUploadPct] = (0, import_react.useState)(null);
	const [animUploadPct, setAnimUploadPct] = (0, import_react.useState)(null);
	const [uploadError, setUploadError] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [pickerTarget, setPickerTarget] = (0, import_react.useState)(null);
	const [previewPlaying, setPreviewPlaying] = (0, import_react.useState)(false);
	const [previewMuted, setPreviewMuted] = (0, import_react.useState)(false);
	const [previewNonce, setPreviewNonce] = (0, import_react.useState)(1);
	const thumbInputRef = (0, import_react.useRef)(null);
	const animInputRef = (0, import_react.useRef)(null);
	const activeAnimUrl = draft.optimizedFileUrl || draft.animationUrl || draft.originalFileUrl || "";
	const hasAnimationAsset = Boolean(activeAnimUrl);
	const previewEvent = (0, import_react.useMemo)(() => {
		if (!previewPlaying || !hasAnimationAsset) return null;
		const runtimeGift = unifiedGiftToGift({
			...draft,
			giftKind: "animated",
			animationUrl: activeAnimUrl,
			optimizedFileUrl: activeAnimUrl,
			originalFileUrl: activeAnimUrl,
			status: "published",
			isActive: true
		});
		return {
			id: `preview_${draft.id}_${previewNonce}`,
			gift: runtimeGift,
			senderName: "Super Admin",
			recipientName: "Live Preview",
			comboCount: 1,
			quantity: 1,
			timestamp: Date.now()
		};
	}, [
		previewPlaying,
		hasAnimationAsset,
		draft,
		activeAnimUrl,
		previewNonce
	]);
	const handleUploadThumbnail = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setUploadError(null);
		setThumbUploadPct(5);
		try {
			const res = await uploadSuperAdminMedia(file, {
				purpose: "thumbnail",
				label: `${draft.name || "Gift"} Thumbnail`
			}, (pct) => setThumbUploadPct(pct));
			setDraft((prev) => ({
				...prev,
				thumbnailUrl: res.fileUrl,
				previewImageUrl: res.fileUrl,
				thumbnailAssetId: res.asset.id
			}));
			onToast("PNG thumbnail uploaded.", "success");
		} catch (err) {
			setUploadError(err?.message || "Thumbnail upload failed.");
			onToast(err?.message || "Thumbnail upload failed.", "error");
		} finally {
			setThumbUploadPct(null);
		}
	};
	const handleUploadAnimation = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setUploadError(null);
		setAnimUploadPct(5);
		try {
			const isVideoUpload = file.type.startsWith("video/") || /\.(webm|mp4|mov)$/i.test(file.name);
			const [res, greenScan] = await Promise.all([uploadSuperAdminMedia(file, {
				purpose: "animation",
				label: `${draft.name || "Gift"} Animation`
			}, (pct) => setAnimUploadPct(pct)), isVideoUpload ? detectGreenScreenFromFile(file) : Promise.resolve(null)]);
			const nextFormat = mapMediaFormatToGiftFormat(res.format);
			const detectedDurationMs = res.analysis?.durationSec ? Math.min(6e4, Math.max(1500, Math.round(res.analysis.durationSec * 1e3))) : draft.durationMs;
			const greenDetected = Boolean(greenScan?.detected && !greenScan?.hasNativeAlpha);
			const alphaVerified = nextFormat === "svg" || nextFormat === "png" || res.analysis?.hasAlpha === true || greenScan?.hasNativeAlpha === true || greenDetected;
			const chromaColor = greenDetected ? greenScan.hexColor : draft.chromaKeyColor || "#14ed13";
			setDraft((prev) => ({
				...prev,
				giftKind: "animated",
				format: nextFormat,
				animationUrl: res.fileUrl,
				optimizedFileUrl: res.fileUrl,
				originalFileUrl: res.fileUrl,
				animationAssetId: res.asset.id,
				durationMs: detectedDurationMs,
				transparencyStatus: alphaVerified ? "alpha_verified" : "opaque_no_alpha",
				displayMode: alphaVerified ? "transparent" : prev.displayMode,
				opacity: greenDetected || alphaVerified ? 100 : prev.opacity,
				edgeFeather: greenDetected || alphaVerified ? false : prev.edgeFeather,
				chromaKeyEnabled: greenDetected ? true : greenScan?.hasNativeAlpha ? false : prev.chromaKeyEnabled,
				chromaKeyAutoDetect: isVideoUpload && !greenScan?.hasNativeAlpha ? true : false,
				chromaKeyColor: chromaColor,
				chromaKeySimilarity: greenDetected ? .3 : prev.chromaKeySimilarity ?? .3,
				chromaKeySmoothness: greenDetected ? .1 : prev.chromaKeySmoothness ?? .1,
				chromaKeySpill: greenDetected ? .78 : prev.chromaKeySpill ?? .78,
				analysis: res.analysis || prev.analysis
			}));
			setPreviewPlaying(true);
			setPreviewNonce((n) => n + 1);
			if (greenDetected) {
				onToast("Green screen detected — transparent alpha removal enabled in Live Preview!", "success");
				if (!draft.thumbnailUrl) try {
					const thumbFile = await extractTransparentThumbnailFromFile(file, {
						enabled: true,
						keyColor: chromaColor,
						similarity: .3,
						smoothness: .1,
						spill: .78
					});
					if (thumbFile) {
						const thumbRes = await uploadSuperAdminMedia(thumbFile, {
							purpose: "thumbnail",
							label: `${draft.name || "Gift"} Transparent Thumbnail`
						});
						setDraft((prev) => prev.thumbnailUrl ? prev : {
							...prev,
							thumbnailUrl: thumbRes.fileUrl,
							previewImageUrl: thumbRes.fileUrl,
							thumbnailAssetId: thumbRes.asset.id
						});
					}
				} catch {}
			} else onToast(`Uploaded ${res.format.toUpperCase()} animation.`, "success");
		} catch (err) {
			setUploadError(err?.message || "Animation upload failed.");
			onToast(err?.message || "Animation upload failed.", "error");
		} finally {
			setAnimUploadPct(null);
		}
	};
	const handlePickedAsset = (asset) => {
		if (pickerTarget === "thumbnail") setDraft((prev) => ({
			...prev,
			thumbnailUrl: asset.url,
			previewImageUrl: asset.url,
			thumbnailAssetId: asset.id
		}));
		else if (pickerTarget === "animation") {
			const nextFormat = mapMediaFormatToGiftFormat(asset.format);
			const isVideoAsset = nextFormat === "webm" || nextFormat === "mp4" || nextFormat === "mov";
			const isNativeAlpha = nextFormat === "svg" || nextFormat === "png" || Boolean(asset.hasAlpha);
			setDraft((prev) => ({
				...prev,
				giftKind: "animated",
				format: nextFormat,
				animationUrl: asset.url,
				optimizedFileUrl: asset.url,
				originalFileUrl: asset.url,
				animationAssetId: asset.id,
				transparencyStatus: isNativeAlpha ? "alpha_verified" : "opaque_no_alpha",
				displayMode: isNativeAlpha ? "transparent" : prev.displayMode,
				edgeFeather: isNativeAlpha ? false : prev.edgeFeather,
				chromaKeyEnabled: isNativeAlpha ? false : void 0,
				chromaKeyAutoDetect: isVideoAsset && !isNativeAlpha ? true : false
			}));
			setPreviewPlaying(true);
			setPreviewNonce((n) => n + 1);
		}
		setPickerTarget(null);
	};
	const handleTestSound = () => {
		const vol = Math.min(1, Math.max(0, (draft.volume ?? 100) / 100));
		if (vol <= .001) {
			onToast("Volume is set to 0% (Muted). Raise the volume slider to test sound.", "info");
			return;
		}
		try {
			audioManager.playGiftSfx(draft.coins >= 5e3 ? "dragon" : draft.coins >= 500 ? "crown" : "sparkle", { volume: vol });
		} catch {}
	};
	const handleSave = async () => {
		if (!draft.name.trim()) {
			setUploadError("Please enter a Gift Name.");
			return;
		}
		const safeCoins = Math.floor(Number(draft.coins));
		if (!Number.isFinite(safeCoins) || safeCoins < 1) {
			setUploadError("Coin Price must be at least 1 coin.");
			return;
		}
		setSaving(true);
		setUploadError(null);
		try {
			const hasAnim = Boolean(draft.optimizedFileUrl || draft.animationUrl || draft.originalFileUrl);
			const saved = await saveSuperAdminGift({
				...draft,
				name: draft.name.trim(),
				coins: safeCoins,
				giftKind: hasAnim ? "animated" : "static",
				enableSound: (draft.volume ?? 100) > 0,
				isActive: draft.status === "published",
				show: draft.status === "published"
			});
			onToast(`Gift "${saved.name}" saved & synced live.`, "success");
			onSaved(saved);
		} catch (err) {
			const msg = err?.message || "Unable to save gift.";
			setUploadError(msg);
			onToast(msg, "error");
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[130] bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-lg h-[92dvh] max-h-[92dvh] sm:h-[90dvh] sm:max-h-[90dvh] min-h-0 bg-[#0B0E14] border-t sm:border border-white/10 rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: thumbInputRef,
					type: "file",
					accept: ".png,.webp,.svg,image/png,image/webp,image/svg+xml",
					onChange: handleUploadThumbnail,
					className: "hidden"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: animInputRef,
					type: "file",
					accept: ".webm,.svg,.mp4,.mov,.png,.gif,video/webm,image/svg+xml,video/mp4,video/quicktime,image/png",
					onChange: handleUploadAnimation,
					className: "hidden"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-4 py-3.5 bg-[#131822] border-b border-white/[0.08] shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-semibold text-white",
						children: isEditing ? "Edit Gift" : "Create New Gift"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-slate-400 flex items-center gap-1 mt-0.5",
						children: [
							isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3 text-amber-400" }),
							"ID: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-slate-300",
								children: draft.id
							})
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close gift editor",
						className: "w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] p-4 pb-8 space-y-4",
					children: [
						uploadError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-start gap-2 text-xs text-rose-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadError })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#131822] border border-white/[0.08] rounded-2xl overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.06]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-xs font-semibold text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4 text-amber-400" }), "Live Room Preview"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleTestSound,
											className: "h-8 px-2.5 rounded-lg bg-white/[0.06] text-[11px] text-slate-200 flex items-center gap-1 active:scale-95 transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-amber-400" }), "Test SFX"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setPreviewMuted((m) => !m),
											className: "h-8 w-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-slate-200",
											"aria-label": previewMuted ? "Unmute preview" : "Mute preview",
											children: previewMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3.5 h-3.5 text-rose-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-emerald-400" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: !hasAnimationAsset,
											onClick: () => {
												if (previewPlaying) setPreviewPlaying(false);
												else {
													setPreviewPlaying(true);
													setPreviewNonce((n) => n + 1);
												}
											},
											className: "h-8 px-3 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-semibold flex items-center gap-1 disabled:opacity-40",
											children: [previewPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-3 h-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3 h-3" }), previewPlaying ? "Stop" : "Play"]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative h-56 bg-[radial-gradient(circle_at_30%_20%,#2d1b4e,transparent_60%),radial-gradient(circle_at_75%_80%,#133b5c,transparent_55%),#070a10] overflow-hidden flex items-center justify-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-x-6 bottom-5 grid grid-cols-4 gap-3 opacity-55 pointer-events-none",
										children: [
											1,
											2,
											3,
											4
										].map((seat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-col items-center gap-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-[10px] text-white/80",
												children: ["S", seat]
											})
										}, seat))
									}),
									previewPlaying && previewEvent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UniversalGiftPlayer, {
										event: previewEvent,
										layer: "both",
										previewLoopOverride: true,
										forceMuted: previewMuted,
										voiceSafeAudio: false,
										overrideConfig: {
											opacity: draft.opacity,
											volume: draft.volume,
											durationMs: draft.durationMs,
											displayMode: draft.displayMode,
											format: draft.format,
											edgeFeather: draft.chromaKeyEnabled ? false : draft.edgeFeather,
											chromaKeyEnabled: draft.chromaKeyEnabled,
											chromaKeyAutoDetect: draft.chromaKeyAutoDetect,
											chromaKeyColor: draft.chromaKeyColor,
											chromaKeySimilarity: draft.chromaKeySimilarity,
											chromaKeySmoothness: draft.chromaKeySmoothness,
											chromaKeySpill: draft.chromaKeySpill
										},
										onChromaKeyDetected: (detectedHex) => {
											setDraft((prev) => {
												if (prev.chromaKeyEnabled === false) return prev;
												return {
													...prev,
													chromaKeyEnabled: true,
													chromaKeyColor: prev.chromaKeyColor || detectedHex,
													chromaKeySimilarity: prev.chromaKeySimilarity ?? .3,
													chromaKeySmoothness: prev.chromaKeySmoothness ?? .1,
													chromaKeySpill: prev.chromaKeySpill ?? .78,
													displayMode: "transparent",
													transparencyStatus: "alpha_verified",
													edgeFeather: false,
													opacity: 100
												};
											});
										}
									}) : draft.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col items-center gap-2 z-10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: draft.thumbnailUrl,
											alt: draft.name || "Preview",
											className: "w-24 h-24 object-contain drop-shadow-xl",
											style: { opacity: (draft.opacity ?? 95) / 100 }
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-slate-300 bg-black/50 px-2.5 py-1 rounded-lg",
											children: hasAnimationAsset ? "Tap Play to test live animation & sound" : "Thumbnail preview (static gift)"
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center space-y-1 z-10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-7 h-7 text-amber-400/70 mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-400",
											children: "Upload PNG thumbnail or WebM/SVG/MP4 animation"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute top-2 left-2.5 flex items-center gap-1.5 pointer-events-none z-20",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-2 py-1 rounded-md bg-black/65 text-[10px] text-slate-200 tabular-nums",
											children: [
												"Opacity ",
												draft.opacity ?? 95,
												"% · Vol ",
												draft.volume ?? 100,
												"% · ",
												((draft.durationMs || 5e3) / 1e3).toFixed(1),
												"s"
											]
										}), draft.chromaKeyEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-1 rounded-md bg-emerald-500/25 border border-emerald-400/40 text-[10px] font-semibold text-emerald-200",
											children: "Green Key ON"
										})]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs text-slate-400 mb-1",
										children: "Gift Name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: draft.name,
										onChange: (e) => setDraft((p) => ({
											...p,
											name: e.target.value
										})),
										placeholder: "e.g. Royal Phoenix",
										className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-amber-500/50"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs text-slate-400 mb-1",
											children: "Category"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: draft.category,
											onChange: (e) => setDraft((p) => ({
												...p,
												category: e.target.value
											})),
											className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-amber-500/50",
											children: [categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: cat.name,
												children: [
													cat.icon,
													" ",
													cat.name
												]
											}, cat.id)), !categories.some((c) => c.name === draft.category) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: draft.category,
												children: draft.category
											})]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs text-slate-400 mb-1",
											children: "Coin Price"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 1,
											max: 1e8,
											value: draft.coins,
											onChange: (e) => setDraft((p) => ({
												...p,
												coins: Math.max(1, Number(e.target.value) || 1)
											})),
											className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums focus:outline-none focus:border-amber-500/50"
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs text-slate-400 mb-1",
											children: "Display Order"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 0,
											max: 1e4,
											value: draft.displayOrder ?? 50,
											onChange: (e) => setDraft((p) => ({
												...p,
												displayOrder: Math.max(0, Number(e.target.value) || 0),
												priority: Math.min(100, Math.max(1, Number(e.target.value) || 50))
											})),
											className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums focus:outline-none focus:border-amber-500/50"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs text-slate-400 mb-1",
											children: "Status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setDraft((p) => {
												const nextPub = p.status !== "published";
												return {
													...p,
													status: nextPub ? "published" : "disabled",
													isActive: nextPub,
													show: nextPub
												};
											}),
											className: `w-full h-11 px-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition ${draft.status === "published" ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300" : "bg-slate-800/80 border-white/10 text-slate-400"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: draft.status === "published" ? "Active (Live)" : "Inactive (Hidden)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" })]
										})] })]
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-white",
											children: "Gift Thumbnail (PNG / SVG)"
										}), draft.thumbnailUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setDraft((p) => ({
												...p,
												thumbnailUrl: "",
												previewImageUrl: ""
											})),
											className: "text-[11px] text-rose-400",
											children: "Clear"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-14 h-14 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center shrink-0 overflow-hidden",
											children: draft.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: draft.thumbnailUrl,
												alt: "Thumbnail",
												className: "w-full h-full object-contain p-1"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-2xl",
												children: draft.icon || "🎁"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => thumbInputRef.current?.click(),
												disabled: thumbUploadPct !== null,
												className: "flex-1 h-11 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), thumbUploadPct !== null ? `${thumbUploadPct}%` : "Upload PNG"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setPickerTarget("thumbnail"),
												className: "h-11 px-3 rounded-xl bg-white/[0.06] text-slate-200 text-xs font-medium flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "w-3.5 h-3.5" }), "Library"]
											})]
										})]
									}),
									thumbUploadPct !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-1.5 rounded-full bg-white/10 overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full bg-amber-400 transition-all",
											style: { width: `${thumbUploadPct}%` }
										})
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2 pt-2 border-t border-white/[0.06]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-white",
											children: "Animation File (WebM / SVG / Animated SVG / MP4 / PNG)"
										}), hasAnimationAsset && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setPreviewPlaying(false);
												setDraft((p) => ({
													...p,
													giftKind: "static",
													animationUrl: "",
													optimizedFileUrl: "",
													originalFileUrl: ""
												}));
											},
											className: "text-[11px] text-rose-400",
											children: "Remove"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => animInputRef.current?.click(),
											disabled: animUploadPct !== null,
											className: "flex-1 h-11 rounded-xl bg-violet-500/20 border border-violet-500/35 text-violet-200 text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), animUploadPct !== null ? `Uploading ${animUploadPct}%` : "Upload WebM / SVG / MP4"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setPickerTarget("animation"),
											className: "h-11 px-3 rounded-xl bg-white/[0.06] text-slate-200 text-xs font-medium flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "w-3.5 h-3.5" }), "Library"]
										})]
									}),
									animUploadPct !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-1.5 rounded-full bg-white/10 overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full bg-violet-400 transition-all",
											style: { width: `${animUploadPct}%` }
										})
									}),
									hasAnimationAsset && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-emerald-300/90 truncate font-mono",
										children: [
											draft.format.toUpperCase(),
											" · ",
											activeAnimUrl
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-white",
												children: "Animation Opacity"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-semibold text-amber-400 tabular-nums",
												children: [draft.opacity ?? 95, "%"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "range",
											min: 0,
											max: 100,
											step: 1,
											value: draft.opacity ?? 95,
											onChange: (e) => setDraft((p) => ({
												...p,
												opacity: Number(e.target.value)
											})),
											className: "w-full accent-amber-500 h-2 bg-white/10 rounded-lg cursor-pointer"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between text-[10px] text-slate-500 tabular-nums",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0% (Invisible)" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "50%" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100% (Full Solid)" })
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 pt-2 border-t border-white/[0.06]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-white",
												children: "Animation Audio Volume"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-emerald-400 tabular-nums",
												children: (draft.volume ?? 100) === 0 ? "0% (Muted)" : `${draft.volume ?? 100}%`
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "range",
											min: 0,
											max: 100,
											step: 1,
											value: draft.volume ?? 100,
											onChange: (e) => {
												const v = Number(e.target.value);
												setDraft((p) => ({
													...p,
													volume: v,
													enableSound: v > 0
												}));
											},
											className: "w-full accent-emerald-500 h-2 bg-white/10 rounded-lg cursor-pointer"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between text-[10px] text-slate-500 tabular-nums",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0% (Muted)" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "50%" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100% (Full Audio)" })
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3 pt-2 border-t border-white/[0.06]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs text-slate-400 mb-1",
										children: "Duration (seconds)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1.5,
										max: 60,
										step: .5,
										value: Number(((draft.durationMs || 5e3) / 1e3).toFixed(1)),
										onChange: (e) => {
											const sec = Math.min(60, Math.max(1.5, Number(e.target.value) || 4));
											setDraft((p) => ({
												...p,
												durationMs: Math.round(sec * 1e3)
											}));
										},
										className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums focus:outline-none focus:border-amber-500/50"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs text-slate-400 mb-1",
										children: "Overlay Layer Mode"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: draft.displayMode,
										onChange: (e) => setDraft((p) => ({
											...p,
											displayMode: e.target.value
										})),
										className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-amber-500/50",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "transparent",
												children: "Transparent Floating"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "semi_transparent",
												children: "Semi-Transparent"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "overlay_background",
												children: "Behind Seats Overlay"
											})
										]
									})] })]
								}),
								(draft.format === "webm" || draft.format === "mp4" || draft.format === "mov") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-3 border-t border-white/[0.06] space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "w-4 h-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-white",
												children: "Green Screen Removal (Alpha Transparency)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-slate-400",
												children: "Removes green/blue screen live so only the animated object floats over rooms"
											})] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setDraft((p) => {
												const nextEnabled = !p.chromaKeyEnabled;
												return {
													...p,
													chromaKeyEnabled: nextEnabled,
													chromaKeyAutoDetect: nextEnabled ? true : false,
													chromaKeyColor: p.chromaKeyColor || "#14ed13",
													chromaKeySimilarity: p.chromaKeySimilarity ?? .3,
													chromaKeySmoothness: p.chromaKeySmoothness ?? .1,
													chromaKeySpill: p.chromaKeySpill ?? .78,
													displayMode: nextEnabled ? "transparent" : p.displayMode,
													transparencyStatus: nextEnabled ? "alpha_verified" : p.transparencyStatus,
													edgeFeather: nextEnabled ? false : p.edgeFeather,
													opacity: nextEnabled ? 100 : p.opacity
												};
											}),
											className: `h-8 px-3 rounded-lg text-[11px] font-semibold border transition shrink-0 ${draft.chromaKeyEnabled ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-200" : "bg-white/[0.06] border-white/10 text-slate-300"}`,
											children: draft.chromaKeyEnabled ? "ON (Alpha)" : "OFF"
										})]
									}), draft.chromaKeyEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-xl bg-[#0B0E14] border border-emerald-500/20 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] text-slate-300",
													children: "Key Background Color"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5",
													children: [[
														{
															label: "Studio Green",
															hex: "#14ed13"
														},
														{
															label: "Pure Green",
															hex: "#00ff00"
														},
														{
															label: "Chroma Blue",
															hex: "#0047ff"
														}
													].map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														title: preset.label,
														onClick: () => setDraft((p) => ({
															...p,
															chromaKeyColor: preset.hex
														})),
														className: `w-6 h-6 rounded-md border transition ${(draft.chromaKeyColor || "#14ed13").toLowerCase() === preset.hex ? "border-white scale-110" : "border-white/20 opacity-75"}`,
														style: { backgroundColor: preset.hex }
													}, preset.hex)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "color",
														value: draft.chromaKeyColor || "#14ed13",
														onChange: (e) => setDraft((p) => ({
															...p,
															chromaKeyColor: e.target.value
														})),
														"aria-label": "Custom chroma key color",
														className: "w-7 h-6 rounded bg-transparent border border-white/20 cursor-pointer"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between text-[11px]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-slate-300",
														children: "Removal Sensitivity"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-emerald-300 font-semibold tabular-nums",
														children: [Math.round((draft.chromaKeySimilarity ?? .3) * 100), "%"]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "range",
													min: 5,
													max: 60,
													step: 1,
													value: Math.round((draft.chromaKeySimilarity ?? .3) * 100),
													onChange: (e) => setDraft((p) => ({
														...p,
														chromaKeySimilarity: Number(e.target.value) / 100
													})),
													className: "w-full accent-emerald-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between text-[11px]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-slate-300",
														children: "Edge Smoothness"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-emerald-300 font-semibold tabular-nums",
														children: [Math.round((draft.chromaKeySmoothness ?? .1) * 100), "%"]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "range",
													min: 2,
													max: 30,
													step: 1,
													value: Math.round((draft.chromaKeySmoothness ?? .1) * 100),
													onChange: (e) => setDraft((p) => ({
														...p,
														chromaKeySmoothness: Number(e.target.value) / 100
													})),
													className: "w-full accent-emerald-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between text-[11px]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-slate-300",
														children: "Green Fringe Cleanup (Despill)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-emerald-300 font-semibold tabular-nums",
														children: [Math.round((draft.chromaKeySpill ?? .78) * 100), "%"]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "range",
													min: 0,
													max: 100,
													step: 2,
													value: Math.round((draft.chromaKeySpill ?? .78) * 100),
													onChange: (e) => setDraft((p) => ({
														...p,
														chromaKeySpill: Number(e.target.value) / 100
													})),
													className: "w-full accent-emerald-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
												})]
											})
										]
									})]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 bg-[#131822] border-t border-white/[0.08] flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "h-12 px-5 rounded-xl bg-white/[0.06] text-slate-300 text-sm font-medium",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: saving || thumbUploadPct !== null || animUploadPct !== null,
						onClick: () => void handleSave(),
						className: "flex-1 h-12 rounded-xl bg-amber-500 text-slate-950 text-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition disabled:opacity-50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4" }), saving ? "Publishing..." : isEditing ? "Save Changes Live" : "Publish New Gift"]
					})]
				})
			]
		}), pickerTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-[145] bg-black/90 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full max-w-lg h-[88dvh] max-h-[88dvh] min-h-0 bg-[#0B0E14] border border-white/10 rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] p-4 pb-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaLibraryModule, {
						usedUrls,
						pickerMode: true,
						filterKind: pickerTarget,
						onSelectAsset: handlePickedAsset,
						onClosePicker: () => setPickerTarget(null),
						onToast
					})
				})
			})
		})]
	});
};
// src/components/superadmin/AppConfigModules.tsx
var SwitchRow = ({ label, description, checked, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
	type: "button",
	onClick: () => onChange(!checked),
	className: "w-full min-h-[52px] flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-[#0B0E14] border border-white/[0.07] text-left active:scale-[0.99] transition",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-white",
			children: label
		}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-[11px] text-slate-400 mt-0.5",
			children: description
		})]
	}), checked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRight, { className: "w-8 h-8 text-emerald-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleLeft, { className: "w-8 h-8 text-slate-500 shrink-0" })]
});
var ConfirmDeleteDialog = ({ title, detail, busy, onCancel, onConfirm }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "fixed inset-0 z-[150] bg-black/80 flex items-center justify-center p-4",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full max-w-sm bg-[#131822] border border-white/10 rounded-2xl p-5 space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "text-sm font-semibold text-white",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-slate-400 mt-1",
				children: detail
			})] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-end gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onCancel,
				className: "h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium",
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: busy,
				onClick: onConfirm,
				className: "h-11 px-4 rounded-xl bg-rose-600 text-white text-xs font-semibold disabled:opacity-50",
				children: busy ? "Deleting..." : "Delete"
			})]
		})]
	})
});
var GiftCategoriesModule = ({ categories, onToast }) => {
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [deleting, setDeleting] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const sorted = [...categories].sort((a, b) => (a.displayOrder ?? 50) - (b.displayOrder ?? 50));
	const openNew = () => setEditing({
		id: `cat_${Date.now().toString(36)}`,
		name: "",
		icon: "🎁",
		description: "",
		displayOrder: sorted.length + 1,
		isActive: true
	});
	const handleSave = async () => {
		if (!editing || !editing.name.trim()) {
			onToast("Category name is required.", "error");
			return;
		}
		setSaving(true);
		try {
			await upsertSuperAdminDoc("gift_categories", {
				...editing,
				name: editing.name.trim()
			}, "gift_categories");
			onToast(`Category "${editing.name}" saved.`, "success");
			setEditing(null);
		} catch (err) {
			onToast(err?.message || "Failed to save category", "error");
		} finally {
			setSaving(false);
		}
	};
	const handleDelete = async () => {
		if (!deleting) return;
		setSaving(true);
		try {
			await removeSuperAdminDoc("gift_categories", deleting.id, "gift_categories");
			onToast(`Deleted category "${deleting.name}".`, "success");
			setDeleting(null);
		} catch (err) {
			onToast(err?.message || "Delete failed", "error");
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold text-white",
					children: "Gift Categories"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-400",
					children: "Organize gifts shown in Live & Party Room trays."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: openNew,
					className: "h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), "Add Category"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: sorted.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center text-xl shrink-0",
							children: cat.icon || "🎁"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-white truncate",
								children: cat.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-400 tabular-nums",
								children: [
									"Order #",
									cat.displayOrder,
									" · ",
									cat.isActive ? "Active" : "Hidden"
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void upsertSuperAdminDoc("gift_categories", {
									...cat,
									isActive: !cat.isActive
								}, "gift_categories").then(() => onToast(`Category ${cat.isActive ? "disabled" : "enabled"}.`, "success")).catch((err) => onToast(err?.message || "Failed to update category", "error")),
								className: `h-10 px-2.5 rounded-xl text-[11px] font-semibold ${cat.isActive ? "bg-emerald-500/15 text-emerald-300" : "bg-white/[0.06] text-slate-400"}`,
								children: cat.isActive ? "Active" : "Off"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(cat),
								className: "w-10 h-10 rounded-xl bg-white/[0.06] text-slate-200 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDeleting(cat),
								className: "w-10 h-10 rounded-xl bg-rose-500/15 text-rose-300 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
							})
						]
					})]
				}, cat.id))
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-base font-semibold text-white",
								children: "Gift Category"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(null),
								className: "w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-4 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs text-slate-400 mb-1",
								children: "Icon"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: editing.icon,
								onChange: (e) => setEditing({
									...editing,
									icon: e.target.value
								}),
								className: "w-full h-11 px-2 text-center rounded-xl bg-[#0B0E14] border border-white/[0.08] text-lg text-white"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs text-slate-400 mb-1",
									children: "Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: editing.name,
									onChange: (e) => setEditing({
										...editing,
										name: e.target.value
									}),
									placeholder: "e.g. Luxury",
									className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs text-slate-400 mb-1",
								children: "Display Order"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								value: editing.displayOrder,
								onChange: (e) => setEditing({
									...editing,
									displayOrder: Number(e.target.value) || 0
								}),
								className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs text-slate-400 mb-1",
								children: "Description"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: editing.description || "",
								onChange: (e) => setEditing({
									...editing,
									description: e.target.value
								}),
								placeholder: "Short note",
								className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
							label: "Active in Gift Tray",
							checked: editing.isActive,
							onChange: (v) => setEditing({
								...editing,
								isActive: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: saving,
							onClick: () => void handleSave(),
							className: "w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50",
							children: saving ? "Saving..." : "Save Category"
						})
					]
				})
			}),
			deleting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteDialog, {
				title: "Delete Gift Category?",
				detail: `Remove "${deleting.name}" from Gift Categories? Existing gifts will not be deleted.`,
				busy: saving,
				onCancel: () => setDeleting(null),
				onConfirm: () => void handleDelete()
			})
		]
	});
};
var GiftAnimationsModule = ({ gifts, onOpenGiftEditor, onToast }) => {
	const animatedGifts = gifts.filter((g) => Boolean(g.optimizedFileUrl || g.animationUrl || g.originalFileUrl));
	const [localEdits, setLocalEdits] = (0, import_react.useState)({});
	const [savingId, setSavingId] = (0, import_react.useState)(null);
	const getVals = (g) => localEdits[g.id] || {
		opacity: g.opacity ?? 95,
		volume: g.volume ?? 100,
		durationMs: g.durationMs ?? 5e3
	};
	const patchLocal = (id, base, patch) => {
		setLocalEdits((prev) => ({
			...prev,
			[id]: {
				opacity: prev[id]?.opacity ?? base.opacity ?? 95,
				volume: prev[id]?.volume ?? base.volume ?? 100,
				durationMs: prev[id]?.durationMs ?? base.durationMs ?? 5e3,
				...patch
			}
		}));
	};
	const handleQuickSave = async (gift) => {
		const vals = getVals(gift);
		setSavingId(gift.id);
		try {
			await saveSuperAdminGift({
				...gift,
				opacity: vals.opacity,
				volume: vals.volume,
				durationMs: vals.durationMs,
				enableSound: vals.volume > 0
			});
			onToast(`Animation tuning saved for "${gift.name}".`, "success");
		} catch (err) {
			onToast(err?.message || "Failed to update animation", "error");
		} finally {
			setSavingId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "text-sm font-semibold text-white",
			children: "Gift Animations Control"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-slate-400",
			children: "Tune live opacity (0–100%), audio volume (0–100%), and duration for all animated gifts."
		})] }), animatedGifts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400",
			children: "No animated gift assets yet. Add or edit a gift to attach WebM, SVG, Animated SVG, or MP4 animations."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3",
			children: animatedGifts.map((g) => {
				const vals = getVals(g);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-12 h-12 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center overflow-hidden shrink-0",
									children: g.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: g.thumbnailUrl,
										alt: g.name,
										className: "w-full h-full object-contain p-1"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5 text-amber-400" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-white truncate",
										children: g.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-400 tabular-nums",
										children: [
											g.format.toUpperCase(),
											" · ",
											g.coins.toLocaleString(),
											" coins · ",
											(vals.durationMs / 1e3).toFixed(1),
											"s"
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onOpenGiftEditor(g),
								className: "h-10 px-3 rounded-xl bg-white/[0.06] text-xs font-medium text-amber-300 shrink-0",
								children: "Preview / File"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 gap-2.5 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-[11px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-slate-300 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersVertical, { className: "w-3 h-3 text-amber-400" }), " Opacity"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-amber-300 font-semibold tabular-nums",
										children: [vals.opacity, "%"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 0,
									max: 100,
									value: vals.opacity,
									onChange: (e) => patchLocal(g.id, g, { opacity: Number(e.target.value) }),
									className: "w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-[11px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-slate-300 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3 h-3 text-emerald-400" }), " Volume"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-emerald-300 font-semibold tabular-nums",
										children: vals.volume === 0 ? "Muted (0%)" : `${vals.volume}%`
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 0,
									max: 100,
									value: vals.volume,
									onChange: (e) => patchLocal(g.id, g, { volume: Number(e.target.value) }),
									className: "w-full accent-emerald-500 h-1.5 bg-white/10 rounded-lg"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Duration(s):" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1.5,
									max: 60,
									step: .5,
									value: Number((vals.durationMs / 1e3).toFixed(1)),
									onChange: (e) => patchLocal(g.id, g, { durationMs: Math.round(Math.min(60, Math.max(1.5, Number(e.target.value) || 4)) * 1e3) }),
									className: "w-20 h-9 px-2 rounded-lg bg-[#0B0E14] border border-white/[0.08] text-white tabular-nums text-xs"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: savingId === g.id,
								onClick: () => void handleQuickSave(g),
								className: "h-10 px-4 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), savingId === g.id ? "Saving..." : "Apply Live"]
							})]
						})
					]
				}, g.id);
			})
		})]
	});
};
var EntryEffectsModule = ({ items, onToast }) => {
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [deleting, setDeleting] = (0, import_react.useState)(null);
	const [uploadPct, setUploadPct] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const fileRef = (0, import_react.useRef)(null);
	const openNew = () => setEditing({
		id: `entry_${Date.now().toString(36)}`,
		name: "",
		description: "",
		animationUrl: "",
		thumbnailUrl: "",
		format: "webm",
		durationMs: 4500,
		opacity: 95,
		volume: 85,
		coinPrice: 5e3,
		minVipLevel: 1,
		displayOrder: items.length + 1,
		isActive: true
	});
	const handleUpload = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file || !editing) return;
		setUploadPct(10);
		try {
			const res = await uploadSuperAdminMedia(file, {
				purpose: "entry_effect",
				label: editing.name || file.name
			}, (p) => setUploadPct(p));
			const fmt = res.format === "svg_animated" || res.format === "svg" || res.format === "webm" || res.format === "mp4" || res.format === "png" ? res.format : "webm";
			setEditing({
				...editing,
				animationUrl: res.fileUrl,
				format: fmt
			});
			onToast(`Uploaded ${res.format.toUpperCase()} entry effect.`, "success");
		} catch (err) {
			onToast(err?.message || "Upload failed", "error");
		} finally {
			setUploadPct(null);
		}
	};
	const handleSave = async () => {
		if (!editing || !editing.name.trim()) {
			onToast("Entry Effect name is required.", "error");
			return;
		}
		setSaving(true);
		try {
			await upsertSuperAdminDoc("entry_effects", {
				...editing,
				name: editing.name.trim()
			}, "entry_effects");
			onToast(`Entry effect "${editing.name}" saved.`, "success");
			setEditing(null);
		} catch (err) {
			onToast(err?.message || "Failed to save entry effect", "error");
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold text-white",
					children: "Entry Effects"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-400",
					children: "VIP & custom room entrance animations (WebM / SVG / MP4)."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: openNew,
					className: "h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), " Add Effect"]
				})]
			}),
			items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400",
				children: "No custom entry effects created yet. Tap \"Add Effect\" to publish one live."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-white truncate",
							children: item.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-400 tabular-nums",
							children: [
								item.format.toUpperCase(),
								" · ",
								item.coinPrice.toLocaleString(),
								" coins · VIP ",
								item.minVipLevel,
								"+ · Opacity ",
								item.opacity,
								"% · Vol ",
								item.volume,
								"%"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void upsertSuperAdminDoc("entry_effects", {
									...item,
									isActive: !item.isActive
								}, "entry_effects").then(() => onToast(`Entry effect ${item.isActive ? "disabled" : "enabled"}.`, "success")).catch((err) => onToast(err?.message || "Failed to update entry effect", "error")),
								className: `h-9 px-2.5 rounded-lg text-[11px] font-semibold ${item.isActive ? "bg-emerald-500/15 text-emerald-300" : "bg-white/[0.06] text-slate-400"}`,
								children: item.isActive ? "Live" : "Off"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(item),
								className: "w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDeleting(item),
								className: "w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
							})
						]
					})]
				}, item.id))
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: fileRef,
					type: "file",
					accept: ".webm,.svg,.mp4,.png",
					onChange: handleUpload,
					className: "hidden"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-base font-semibold text-white",
								children: "Entry Effect"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(null),
								className: "w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs text-slate-400 mb-1",
							children: "Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: editing.name,
							onChange: (e) => setEditing({
								...editing,
								name: e.target.value
							}),
							placeholder: "Golden Dragon Ride",
							className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs text-slate-400 mb-1",
								children: "Coin Price"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 0,
								value: editing.coinPrice,
								onChange: (e) => setEditing({
									...editing,
									coinPrice: Math.max(0, Number(e.target.value) || 0)
								}),
								className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs text-slate-400 mb-1",
								children: "Min VIP Level"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 0,
								max: 12,
								value: editing.minVipLevel,
								onChange: (e) => setEditing({
									...editing,
									minVipLevel: Math.max(0, Number(e.target.value) || 0)
								}),
								className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs text-slate-400",
									children: "Animation Asset (WebM / SVG / MP4 / PNG)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => fileRef.current?.click(),
									className: "w-full h-11 rounded-xl bg-violet-500/20 border border-violet-500/35 text-violet-200 text-xs font-semibold flex items-center justify-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }), uploadPct !== null ? `Uploading ${uploadPct}%` : editing.animationUrl ? "Replace Animation File" : "Upload Animation File"]
								}),
								editing.animationUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-emerald-300 font-mono truncate",
									children: editing.animationUrl
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-[11px] text-slate-300 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Opacity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [editing.opacity, "%"] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 100,
								value: editing.opacity,
								onChange: (e) => setEditing({
									...editing,
									opacity: Number(e.target.value)
								}),
								className: "w-full accent-amber-500"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-[11px] text-slate-300 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Volume" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [editing.volume, "%"] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 100,
								value: editing.volume,
								onChange: (e) => setEditing({
									...editing,
									volume: Number(e.target.value)
								}),
								className: "w-full accent-emerald-500"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
							label: "Active",
							checked: editing.isActive,
							onChange: (v) => setEditing({
								...editing,
								isActive: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: saving,
							onClick: () => void handleSave(),
							className: "w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50",
							children: saving ? "Saving..." : "Save Entry Effect"
						})
					]
				})]
			}),
			deleting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteDialog, {
				title: "Delete Entry Effect?",
				detail: `Delete "${deleting.name}" permanently?`,
				busy: saving,
				onCancel: () => setDeleting(null),
				onConfirm: async () => {
					setSaving(true);
					try {
						await removeSuperAdminDoc("entry_effects", deleting.id, "entry_effects");
						onToast("Entry effect deleted.", "success");
						setDeleting(null);
					} catch (err) {
						onToast(err?.message || "Failed to delete entry effect", "error");
					} finally {
						setSaving(false);
					}
				}
			})
		]
	});
};
var FramesModule = ({ items, onToast }) => {
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [deleting, setDeleting] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const fileRef = (0, import_react.useRef)(null);
	const openNew = () => setEditing({
		id: `frame_${Date.now().toString(36)}`,
		name: "",
		category: "avatar_frame",
		imageUrl: "",
		coinPrice: 2e3,
		durationDays: 30,
		minVipLevel: 0,
		displayOrder: items.length + 1,
		isActive: true
	});
	const handleUpload = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file || !editing) return;
		try {
			const res = await uploadSuperAdminMedia(file, {
				purpose: "frame",
				label: editing.name || file.name
			});
			setEditing({
				...editing,
				imageUrl: res.fileUrl
			});
			onToast("Frame artwork uploaded.", "success");
		} catch (err) {
			onToast(err?.message || "Upload failed", "error");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold text-white",
					children: "Frames & Decorations"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-400",
					children: "Avatar frames, seat rings, chat bubbles, and profile themes."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: openNew,
					className: "h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), " Add Frame"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-2.5",
				children: [items.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center overflow-hidden shrink-0",
							children: f.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: f.imageUrl,
								alt: f.name,
								className: "w-full h-full object-contain p-1"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-5 h-5 text-amber-400" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-white truncate",
								children: f.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-400 tabular-nums",
								children: [
									f.category.replace("_", " "),
									" · ",
									f.coinPrice.toLocaleString(),
									" coins · ",
									f.durationDays,
									"d"
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void upsertSuperAdminDoc("vip_frames", {
									...f,
									isActive: !f.isActive
								}, "frames").then(() => onToast(`Frame ${f.isActive ? "disabled" : "enabled"}.`, "success")).catch((err) => onToast(err?.message || "Failed to update frame", "error")),
								className: `h-9 px-2.5 rounded-lg text-[11px] font-semibold ${f.isActive ? "bg-emerald-500/15 text-emerald-300" : "bg-white/[0.06] text-slate-400"}`,
								children: f.isActive ? "Live" : "Off"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(f),
								className: "w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDeleting(f),
								className: "w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
							})
						]
					})]
				}, f.id)), items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400",
					children: "No custom frames saved yet. Add PNG or Animated SVG frames above."
				})]
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: fileRef,
					type: "file",
					accept: ".png,.svg,.webm,.webp",
					onChange: handleUpload,
					className: "hidden"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-base font-semibold text-white",
								children: "Frame / Decoration"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(null),
								className: "w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: editing.name,
							onChange: (e) => setEditing({
								...editing,
								name: e.target.value
							}),
							placeholder: "Frame Name (e.g. Royal Gold Halo)",
							className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: editing.category,
							onChange: (e) => setEditing({
								...editing,
								category: e.target.value
							}),
							className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "avatar_frame",
									children: "Avatar Frame"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "seat_decoration",
									children: "Seat Decoration"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "chat_bubble",
									children: "Chat Bubble"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "profile_theme",
									children: "Profile Theme"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs text-slate-400 mb-1",
								children: "Coin Price"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 0,
								value: editing.coinPrice,
								onChange: (e) => setEditing({
									...editing,
									coinPrice: Math.max(0, Number(e.target.value) || 0)
								}),
								className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs text-slate-400 mb-1",
								children: "Validity (Days)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 1,
								value: editing.durationDays,
								onChange: (e) => setEditing({
									...editing,
									durationDays: Math.max(1, Number(e.target.value) || 7)
								}),
								className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => fileRef.current?.click(),
							className: "w-full h-11 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }),
								" ",
								editing.imageUrl ? "Replace Frame PNG/SVG" : "Upload Frame PNG/SVG"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
							label: "Active",
							checked: editing.isActive,
							onChange: (v) => setEditing({
								...editing,
								isActive: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: saving,
							onClick: async () => {
								if (!editing.name.trim()) return onToast("Frame name required.", "error");
								setSaving(true);
								try {
									await upsertSuperAdminDoc("vip_frames", {
										...editing,
										name: editing.name.trim()
									}, "frames");
									onToast("Frame saved live.", "success");
									setEditing(null);
								} catch (err) {
									onToast(err?.message || "Failed to save frame", "error");
								} finally {
									setSaving(false);
								}
							},
							className: "w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm",
							children: saving ? "Saving..." : "Save Frame"
						})
					]
				})]
			}),
			deleting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteDialog, {
				title: "Delete Frame?",
				detail: `Delete "${deleting.name}" permanently?`,
				busy: saving,
				onCancel: () => setDeleting(null),
				onConfirm: async () => {
					setSaving(true);
					try {
						await removeSuperAdminDoc("vip_frames", deleting.id, "frames");
						onToast("Frame deleted.", "success");
						setDeleting(null);
					} catch (err) {
						onToast(err?.message || "Failed to delete frame", "error");
					} finally {
						setSaving(false);
					}
				}
			})
		]
	});
};
var BadgesLevelsModule = ({ badges, levels, onToast }) => {
	const [subTab, setSubTab] = (0, import_react.useState)("badges");
	const [editBadge, setEditBadge] = (0, import_react.useState)(null);
	const [editLevel, setEditLevel] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 bg-[#131822] p-1 rounded-xl border border-white/[0.08]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSubTab("badges"),
						className: `h-9 px-3.5 rounded-lg text-xs font-semibold ${subTab === "badges" ? "bg-amber-500 text-slate-950" : "text-slate-300"}`,
						children: [
							"Badges (",
							badges.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSubTab("levels"),
						className: `h-9 px-3.5 rounded-lg text-xs font-semibold ${subTab === "levels" ? "bg-amber-500 text-slate-950" : "text-slate-300"}`,
						children: [
							"Levels (",
							levels.length,
							")"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						if (subTab === "badges") setEditBadge({
							id: `badge_${Date.now().toString(36)}`,
							name: "",
							icon: "🏅",
							badgeType: "wealth",
							minLevel: 1,
							color: "#F59E0B",
							isActive: true
						});
						else {
							const nextLvl = levels.length > 0 ? Math.max(...levels.map((l) => l.level)) + 1 : 1;
							setEditLevel({
								id: `level_${nextLvl}`,
								level: nextLvl,
								title: `Level ${nextLvl}`,
								requiredXp: nextLvl * 1e3,
								rewardCoins: nextLvl * 100,
								badgeIcon: "⭐",
								isActive: true
							});
						}
					},
					className: "h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }),
						"Add ",
						subTab === "badges" ? "Badge" : "Level"
					]
				})]
			}),
			subTab === "badges" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [badges.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-xl bg-[#0B0E14] flex items-center justify-center text-lg",
							style: {
								borderColor: b.color,
								borderWidth: 1
							},
							children: b.icon || "🏅"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-white truncate",
								children: b.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-400",
								children: [
									b.badgeType.toUpperCase(),
									" · Lv.",
									b.minLevel,
									"+ · ",
									b.isActive ? "Active" : "Off"
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setEditBadge(b),
							className: "w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void removeSuperAdminDoc("badge_configs", b.id, "badges").then(() => onToast("Badge removed.", "success")).catch((err) => onToast(err?.message || "Failed to delete badge", "error")),
							className: "w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
						})]
					})]
				}, b.id)), badges.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400",
					children: "No custom badges configured yet. Tap \"Add Badge\" to create one."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [[...levels].sort((a, b) => a.level - b.level).map((lv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-10 h-10 rounded-xl bg-amber-500/15 text-amber-300 font-bold text-xs flex items-center justify-center tabular-nums",
							children: ["Lv.", lv.level]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-semibold text-white",
							children: [
								lv.badgeIcon,
								" ",
								lv.title
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-400 tabular-nums",
							children: [
								lv.requiredXp.toLocaleString(),
								" XP · Reward ",
								lv.rewardCoins.toLocaleString(),
								" coins"
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setEditLevel(lv),
							className: "w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void removeSuperAdminDoc("level_configs", lv.id, "levels").then(() => onToast("Level removed.", "success")).catch((err) => onToast(err?.message || "Failed to delete level", "error")),
							className: "w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
						})]
					})]
				}, lv.id)), levels.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400",
					children: "No custom level thresholds saved yet. Tap \"Add Level\" to configure XP & coin rewards."
				})]
			}),
			editBadge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-base font-semibold text-white",
								children: "Configure Badge"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditBadge(null),
								className: "w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-4 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: editBadge.icon,
								onChange: (e) => setEditBadge({
									...editBadge,
									icon: e.target.value
								}),
								className: "h-11 text-center rounded-xl bg-[#0B0E14] border border-white/[0.08] text-lg text-white"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: editBadge.name,
								onChange: (e) => setEditBadge({
									...editBadge,
									name: e.target.value
								}),
								placeholder: "Badge Name",
								className: "col-span-3 h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: editBadge.badgeType,
								onChange: (e) => setEditBadge({
									...editBadge,
									badgeType: e.target.value
								}),
								className: "h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "wealth",
										children: "Wealth"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "charm",
										children: "Charm"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "vip",
										children: "VIP"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "host",
										children: "Host"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "event",
										children: "Event"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "special",
										children: "Special"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 1,
								value: editBadge.minLevel,
								onChange: (e) => setEditBadge({
									...editBadge,
									minLevel: Math.max(1, Number(e.target.value) || 1)
								}),
								placeholder: "Min Level",
								className: "h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
							label: "Active",
							checked: editBadge.isActive,
							onChange: (v) => setEditBadge({
								...editBadge,
								isActive: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: saving,
							onClick: async () => {
								if (!editBadge.name.trim()) return onToast("Badge name required.", "error");
								setSaving(true);
								try {
									await upsertSuperAdminDoc("badge_configs", {
										...editBadge,
										name: editBadge.name.trim()
									}, "badges");
									onToast("Badge saved.", "success");
									setEditBadge(null);
								} catch (err) {
									onToast(err?.message || "Failed to save badge", "error");
								} finally {
									setSaving(false);
								}
							},
							className: "w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50",
							children: saving ? "Saving..." : "Save Badge"
						})
					]
				})
			}),
			editLevel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-base font-semibold text-white",
								children: "Configure Level"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditLevel(null),
								className: "w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs text-slate-400 mb-1",
								children: "Level #"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 1,
								value: editLevel.level,
								onChange: (e) => setEditLevel({
									...editLevel,
									level: Math.max(1, Number(e.target.value) || 1)
								}),
								className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs text-slate-400 mb-1",
								children: "Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: editLevel.title,
								onChange: (e) => setEditLevel({
									...editLevel,
									title: e.target.value
								}),
								className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs text-slate-400 mb-1",
								children: "Required XP"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 0,
								value: editLevel.requiredXp,
								onChange: (e) => setEditLevel({
									...editLevel,
									requiredXp: Math.max(0, Number(e.target.value) || 0)
								}),
								className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs text-slate-400 mb-1",
								children: "Reward Coins"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 0,
								value: editLevel.rewardCoins,
								onChange: (e) => setEditLevel({
									...editLevel,
									rewardCoins: Math.max(0, Number(e.target.value) || 0)
								}),
								className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: saving,
							onClick: async () => {
								setSaving(true);
								try {
									await upsertSuperAdminDoc("level_configs", editLevel, "levels");
									onToast(`Level ${editLevel.level} saved.`, "success");
									setEditLevel(null);
								} catch (err) {
									onToast(err?.message || "Failed to save level config", "error");
								} finally {
									setSaving(false);
								}
							},
							className: "w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50",
							children: saving ? "Saving..." : "Save Level Config"
						})
					]
				})
			})
		]
	});
};
var VipSvipModule = ({ tiers, onToast }) => {
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [perksText, setPerksText] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const openEditor = (tier) => {
		setEditing(tier);
		setPerksText((tier.perks || []).join("\n"));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold text-white",
					children: "VIP / SVIP Settings"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-400",
					children: "Configure tier pricing, badges, frames, and privileges."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => openEditor({
						id: `vip_${Date.now().toString(36)}`,
						tierType: "VIP",
						level: tiers.length + 1,
						name: `VIP ${tiers.length + 1}`,
						monthlyCoins: 1e4,
						perks: [
							"Exclusive Avatar Frame",
							"Priority Room Entry",
							"Custom Entry Effect"
						],
						badgeColor: "#F59E0B",
						isActive: true
					}),
					className: "h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), " Add Tier"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [[...tiers].sort((a, b) => a.level - b.level).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold",
								children: [
									t.tierType,
									" ",
									t.level
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-white truncate",
								children: t.name
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-400 tabular-nums mt-1",
							children: [
								t.monthlyCoins.toLocaleString(),
								" coins/mo · ",
								(t.perks || []).length,
								" perks"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => openEditor(t),
							className: "w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void removeSuperAdminDoc("vip_tiers", t.id, "vip_tiers").then(() => onToast("Tier deleted.", "success")).catch((err) => onToast(err?.message || "Failed to delete tier", "error")),
							className: "w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
						})]
					})]
				}, t.id)), tiers.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400",
					children: "No custom VIP/SVIP tiers saved yet. Tap \"Add Tier\" to configure VIP & SVIP plans."
				})]
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-base font-semibold text-white",
								children: "VIP / SVIP Tier"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(null),
								className: "w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: editing.tierType,
									onChange: (e) => setEditing({
										...editing,
										tierType: e.target.value
									}),
									className: "h-11 px-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "VIP",
										children: "VIP"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "SVIP",
										children: "SVIP"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									max: 20,
									value: editing.level,
									onChange: (e) => setEditing({
										...editing,
										level: Math.max(1, Number(e.target.value) || 1)
									}),
									placeholder: "Level",
									className: "h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: editing.name,
									onChange: (e) => setEditing({
										...editing,
										name: e.target.value
									}),
									placeholder: "Name",
									className: "h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs text-slate-400 mb-1",
							children: "Monthly Coin Cost"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 100,
							value: editing.monthlyCoins,
							onChange: (e) => setEditing({
								...editing,
								monthlyCoins: Math.max(0, Number(e.target.value) || 0)
							}),
							className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs text-slate-400 mb-1",
							children: "Perks (one per line)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: perksText,
							onChange: (e) => setPerksText(e.target.value),
							className: "w-full p-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
							label: "Active",
							checked: editing.isActive,
							onChange: (v) => setEditing({
								...editing,
								isActive: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: saving,
							onClick: async () => {
								setSaving(true);
								try {
									await upsertSuperAdminDoc("vip_tiers", {
										...editing,
										perks: perksText.split("\n").map((s) => s.trim()).filter(Boolean)
									}, "vip_tiers");
									onToast(`${editing.name} saved live.`, "success");
									setEditing(null);
								} catch (err) {
									onToast(err?.message || "Failed to save VIP tier", "error");
								} finally {
									setSaving(false);
								}
							},
							className: "w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50",
							children: saving ? "Saving..." : "Save VIP Tier"
						})
					]
				})
			})
		]
	});
};
var StoreManagementModule = ({ items, onToast }) => {
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const fileRef = (0, import_react.useRef)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold text-white",
					children: "Store Management"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-400",
					children: "Manage Store frames, rides, bubbles, and featured items."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setEditing({
						id: `store_${Date.now().toString(36)}`,
						name: "",
						category: "frames",
						thumbnailUrl: "",
						coinPrice: 1500,
						durationDays: 30,
						isFeatured: false,
						displayOrder: items.length + 1,
						isActive: true
					}),
					className: "h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), " Add Item"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center overflow-hidden shrink-0",
							children: item.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.thumbnailUrl,
								alt: item.name,
								className: "w-full h-full object-contain p-1"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-5 h-5 text-amber-400" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-white truncate",
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-400 tabular-nums",
								children: [
									item.category,
									" · ",
									item.coinPrice.toLocaleString(),
									" coins · ",
									item.durationDays,
									"d"
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void upsertSuperAdminDoc("store_items", {
									...item,
									isActive: !item.isActive
								}, "store").then(() => onToast(`Store item ${item.isActive ? "hidden" : "published"}.`, "success")).catch((err) => onToast(err?.message || "Failed to update store item", "error")),
								className: `h-9 px-2.5 rounded-lg text-[11px] font-semibold ${item.isActive ? "bg-emerald-500/15 text-emerald-300" : "bg-white/[0.06] text-slate-400"}`,
								children: item.isActive ? "Live" : "Off"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(item),
								className: "w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void removeSuperAdminDoc("store_items", item.id, "store").then(() => onToast("Store item removed.", "success")).catch((err) => onToast(err?.message || "Failed to delete store item", "error")),
								className: "w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
							})
						]
					})]
				}, item.id)), items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400",
					children: "No custom store items yet. Tap \"Add Item\" to publish directly to the in-app Store."
				})]
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: fileRef,
					type: "file",
					accept: ".png,.svg,.webm,.mp4,.webp",
					onChange: async (e) => {
						const file = e.target.files?.[0];
						e.target.value = "";
						if (!file) return;
						try {
							const res = await uploadSuperAdminMedia(file, {
								purpose: "store",
								label: editing.name || file.name
							});
							setEditing({
								...editing,
								thumbnailUrl: res.fileUrl
							});
							onToast("Store asset uploaded.", "success");
						} catch (err) {
							onToast(err?.message || "Upload failed", "error");
						}
					},
					className: "hidden"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-base font-semibold text-white",
								children: "Store Item"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(null),
								className: "w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: editing.name,
							onChange: (e) => setEditing({
								...editing,
								name: e.target.value
							}),
							placeholder: "Item Name",
							className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: editing.category,
									onChange: (e) => setEditing({
										...editing,
										category: e.target.value
									}),
									className: "h-11 px-2 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "frames",
											children: "Frames"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "entry_effects",
											children: "Entry Effects"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "bubbles",
											children: "Bubbles"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "rides",
											children: "Rides"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "themes",
											children: "Themes"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "special",
											children: "Special"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									value: editing.coinPrice,
									onChange: (e) => setEditing({
										...editing,
										coinPrice: Math.max(1, Number(e.target.value) || 1)
									}),
									placeholder: "Coins",
									className: "h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									value: editing.durationDays,
									onChange: (e) => setEditing({
										...editing,
										durationDays: Math.max(1, Number(e.target.value) || 7)
									}),
									placeholder: "Days",
									className: "h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => fileRef.current?.click(),
							className: "w-full h-11 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }),
								" ",
								editing.thumbnailUrl ? "Replace Thumbnail" : "Upload PNG / SVG Artwork"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
							label: "Featured in Store",
							checked: editing.isFeatured,
							onChange: (v) => setEditing({
								...editing,
								isFeatured: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
							label: "Active",
							checked: editing.isActive,
							onChange: (v) => setEditing({
								...editing,
								isActive: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: saving,
							onClick: async () => {
								if (!editing.name.trim()) return onToast("Item name required.", "error");
								setSaving(true);
								try {
									await upsertSuperAdminDoc("store_items", {
										...editing,
										name: editing.name.trim()
									}, "store");
									onToast("Store item published.", "success");
									setEditing(null);
								} catch (err) {
									onToast(err?.message || "Failed to save store item", "error");
								} finally {
									setSaving(false);
								}
							},
							className: "w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50",
							children: saving ? "Saving..." : "Save Store Item"
						})
					]
				})]
			})
		]
	});
};
var BannersModule = ({ banners, onToast }) => {
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const fileRef = (0, import_react.useRef)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold text-white",
					children: "Banners & Promo Content"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-400",
					children: "Home, Party Lobby, Live Lobby & Store promotional banners."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setEditing({
						id: `banner_${Date.now().toString(36)}`,
						title: "",
						subtitle: "",
						imageUrl: "",
						placement: "home_top",
						actionScreen: "store",
						displayOrder: banners.length + 1,
						isActive: true
					}),
					className: "h-11 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), " Add Banner"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5",
				children: [banners.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl overflow-hidden",
					children: [b.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-28 bg-[#0B0E14] overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: b.imageUrl,
							alt: b.title,
							className: "w-full h-full object-cover"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-white truncate",
								children: b.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-400 truncate",
								children: [
									b.placement.replace("_", " "),
									" · Order #",
									b.displayOrder
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void upsertSuperAdminDoc("banners", {
										...b,
										isActive: !b.isActive
									}, "banners").then(() => onToast(`Banner ${b.isActive ? "hidden" : "live"}.`, "success")).catch((err) => onToast(err?.message || "Failed to update banner", "error")),
									className: `h-9 px-2.5 rounded-lg text-[11px] font-semibold ${b.isActive ? "bg-emerald-500/15 text-emerald-300" : "bg-white/[0.06] text-slate-400"}`,
									children: b.isActive ? "Live" : "Off"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setEditing(b),
									className: "w-9 h-9 rounded-lg bg-white/[0.06] text-slate-200 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void removeSuperAdminDoc("banners", b.id, "banners").then(() => onToast("Banner deleted.", "success")).catch((err) => onToast(err?.message || "Failed to delete banner", "error")),
									className: "w-9 h-9 rounded-lg bg-rose-500/15 text-rose-300 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
								})
							]
						})]
					})]
				}, b.id)), banners.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-6 text-center text-xs text-slate-400",
					children: "No promotional banners active. Tap \"Add Banner\" to publish one live."
				})]
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-[140] bg-black/80 flex items-end sm:items-center justify-center overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: fileRef,
					type: "file",
					accept: ".png,.svg,.jpg,.jpeg,.webp",
					onChange: async (e) => {
						const file = e.target.files?.[0];
						e.target.value = "";
						if (!file) return;
						try {
							const res = await uploadSuperAdminMedia(file, {
								purpose: "banner",
								label: editing.title || file.name
							});
							setEditing({
								...editing,
								imageUrl: res.fileUrl
							});
							onToast("Banner image uploaded.", "success");
						} catch (err) {
							onToast(err?.message || "Upload failed", "error");
						}
					},
					className: "hidden"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 pb-8 space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-base font-semibold text-white",
								children: "Promotional Banner"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(null),
								className: "w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: editing.title,
							onChange: (e) => setEditing({
								...editing,
								title: e.target.value
							}),
							placeholder: "Banner Headline",
							className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: editing.subtitle || "",
							onChange: (e) => setEditing({
								...editing,
								subtitle: e.target.value
							}),
							placeholder: "Subtitle (optional)",
							className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: editing.placement,
								onChange: (e) => setEditing({
									...editing,
									placement: e.target.value
								}),
								className: "h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "home_top",
										children: "Home Top"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "party_lobby",
										children: "Party Lobby"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "live_lobby",
										children: "Live Lobby"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "store_top",
										children: "Store Top"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								value: editing.displayOrder,
								onChange: (e) => setEditing({
									...editing,
									displayOrder: Number(e.target.value) || 0
								}),
								placeholder: "Order",
								className: "h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => fileRef.current?.click(),
							className: "w-full h-11 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }),
								" ",
								editing.imageUrl ? "Replace Banner Image" : "Upload Banner PNG/JPG/SVG"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
							label: "Active",
							checked: editing.isActive,
							onChange: (v) => setEditing({
								...editing,
								isActive: v
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: saving,
							onClick: async () => {
								if (!editing.title.trim()) return onToast("Banner title required.", "error");
								setSaving(true);
								try {
									await upsertSuperAdminDoc("banners", {
										...editing,
										title: editing.title.trim()
									}, "banners");
									onToast("Banner published live.", "success");
									setEditing(null);
								} catch (err) {
									onToast(err?.message || "Failed to publish banner", "error");
								} finally {
									setSaving(false);
								}
							},
							className: "w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm disabled:opacity-50",
							children: saving ? "Publishing..." : "Publish Banner"
						})
					]
				})]
			})
		]
	});
};
var PartyRoomSettingsModule = ({ settings, onToast }) => {
	const [draft, setDraft] = (0, import_react.useState)(settings);
	const [saving, setSaving] = (0, import_react.useState)(false);
	import_react.useEffect(() => {
		setDraft(settings);
	}, [settings]);
	const handleSave = async () => {
		setSaving(true);
		try {
			await savePartyRoomSettings(draft);
			onToast("Party Room settings saved & synced live.", "success");
		} catch (err) {
			onToast(err?.message || "Save failed", "error");
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold text-white",
					children: "Party Room Settings"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs text-slate-400 mb-1",
						children: "Max Seats"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 4,
						max: 16,
						value: draft.maxSeats,
						onChange: (e) => setDraft({
							...draft,
							maxSeats: Math.max(4, Number(e.target.value) || 8)
						}),
						className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs text-slate-400 mb-1",
						children: "Default Seats"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 4,
						max: 12,
						value: draft.defaultSeatCount,
						onChange: (e) => setDraft({
							...draft,
							defaultSeatCount: Math.max(4, Number(e.target.value) || 8)
						}),
						className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs text-slate-400 mb-1",
						children: "Min Level to Host"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 1,
						max: 100,
						value: draft.minLevelToCreateRoom,
						onChange: (e) => setDraft({
							...draft,
							minLevelToCreateRoom: Math.max(1, Number(e.target.value) || 1)
						}),
						className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs text-slate-400 mb-1",
						children: "Auto-Close (mins)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 1,
						max: 120,
						value: draft.autoCloseInactiveMinutes,
						onChange: (e) => setDraft({
							...draft,
							autoCloseInactiveMinutes: Math.max(1, Number(e.target.value) || 15)
						}),
						className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "block text-xs text-slate-400 mb-1",
				children: "Room Welcome Notice"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				rows: 2,
				value: draft.welcomeNotice,
				onChange: (e) => setDraft({
					...draft,
					welcomeNotice: e.target.value
				}),
				className: "w-full p-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Allow Private / Password Rooms",
				checked: draft.allowPrivateRooms,
				onChange: (v) => setDraft({
					...draft,
					allowPrivateRooms: v
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Allow Room Music Player",
				checked: draft.allowMusicPlayer,
				onChange: (v) => setDraft({
					...draft,
					allowMusicPlayer: v
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Allow Seat Emoji Reactions",
				checked: draft.allowSeatEmojis,
				onChange: (v) => setDraft({
					...draft,
					allowSeatEmojis: v
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Allow Custom Gallery Backgrounds",
				checked: draft.allowCustomBackgrounds,
				onChange: (v) => setDraft({
					...draft,
					allowCustomBackgrounds: v
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Enable Party Gift Animations",
				checked: draft.allowGiftAnimations,
				onChange: (v) => setDraft({
					...draft,
					allowGiftAnimations: v
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: saving,
				onClick: () => void handleSave(),
				className: "w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4" }),
					" ",
					saving ? "Saving..." : "Save Party Room Settings"
				]
			})
		]
	});
};
var LiveRoomSettingsModule = ({ settings, onToast }) => {
	const [draft, setDraft] = (0, import_react.useState)(settings);
	const [saving, setSaving] = (0, import_react.useState)(false);
	import_react.useEffect(() => {
		setDraft(settings);
	}, [settings]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold text-white",
					children: "Live Room Settings"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs text-slate-400 mb-1",
						children: "PK Time (s)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 60,
						max: 1800,
						value: draft.defaultPkDurationSec,
						onChange: (e) => setDraft({
							...draft,
							defaultPkDurationSec: Math.max(60, Number(e.target.value) || 300)
						}),
						className: "w-full h-11 px-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs text-slate-400 mb-1",
						children: "Min Level"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 1,
						max: 100,
						value: draft.minLevelToGoLive,
						onChange: (e) => setDraft({
							...draft,
							minLevelToGoLive: Math.max(1, Number(e.target.value) || 1)
						}),
						className: "w-full h-11 px-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white tabular-nums"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs text-slate-400 mb-1",
						children: "Quality"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: draft.defaultVideoQuality,
						onChange: (e) => setDraft({
							...draft,
							defaultVideoQuality: e.target.value
						}),
						className: "w-full h-11 px-2 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "480p",
								children: "480p"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "720p",
								children: "720p HD"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "1080p",
								children: "1080p FHD"
							})
						]
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Allow Solo Live Streaming",
				checked: draft.allowSoloLive,
				onChange: (v) => setDraft({
					...draft,
					allowSoloLive: v
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Allow 1v1 Co-Host Mode",
				checked: draft.allowCoHost1v1,
				onChange: (v) => setDraft({
					...draft,
					allowCoHost1v1: v
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Allow PK Battles",
				checked: draft.allowPkBattles,
				onChange: (v) => setDraft({
					...draft,
					allowPkBattles: v
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Enable Beauty Filters",
				checked: draft.beautyFiltersEnabled,
				onChange: (v) => setDraft({
					...draft,
					beautyFiltersEnabled: v
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Allow Live Gifts",
				checked: draft.allowLiveGifts,
				onChange: (v) => setDraft({
					...draft,
					allowLiveGifts: v
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Allow Live Chat",
				checked: draft.allowLiveChat,
				onChange: (v) => setDraft({
					...draft,
					allowLiveChat: v
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: saving,
				onClick: async () => {
					setSaving(true);
					try {
						await saveLiveRoomSettings(draft);
						onToast("Live Room settings saved & synced live.", "success");
					} catch (err) {
						onToast(err?.message || "Save failed", "error");
					} finally {
						setSaving(false);
					}
				},
				className: "w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4" }),
					" ",
					saving ? "Saving..." : "Save Live Room Settings"
				]
			})
		]
	});
};
var AppConfigModule = ({ config, onToast }) => {
	const [draft, setDraft] = (0, import_react.useState)(config);
	const [saving, setSaving] = (0, import_react.useState)(false);
	import_react.useEffect(() => {
		setDraft(config);
	}, [config]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold text-white",
					children: "App Configuration"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-xs text-slate-400 mb-1",
					children: "App Display Name"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: draft.appName,
					onChange: (e) => setDraft({
						...draft,
						appName: e.target.value
					}),
					className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-xs text-slate-400 mb-1",
					children: "Min App Version"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: draft.minSupportedVersion,
					onChange: (e) => setDraft({
						...draft,
						minSupportedVersion: e.target.value
					}),
					className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "block text-xs text-slate-400 mb-1",
				children: "Support Email"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: draft.supportEmail,
				onChange: (e) => setDraft({
					...draft,
					supportEmail: e.target.value
				}),
				className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Global Announcement Banner",
				description: "Display a live notice across active app screens",
				checked: draft.announcementActive,
				onChange: (v) => setDraft({
					...draft,
					announcementActive: v
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				rows: 2,
				value: draft.globalAnnouncement,
				onChange: (e) => setDraft({
					...draft,
					globalAnnouncement: e.target.value
				}),
				placeholder: "Announcement message for users...",
				className: "w-full p-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
				label: "Maintenance Mode",
				description: "Temporarily pause live interactions with maintenance message",
				checked: draft.maintenanceMode,
				onChange: (v) => setDraft({
					...draft,
					maintenanceMode: v
				})
			}),
			draft.maintenanceMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				rows: 2,
				value: draft.maintenanceMessage,
				onChange: (e) => setDraft({
					...draft,
					maintenanceMessage: e.target.value
				}),
				className: "w-full p-3 rounded-xl bg-[#0B0E14] border border-rose-500/30 text-xs text-rose-200"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 pt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between text-[11px] text-slate-300 mb-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Default Gift Opacity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [draft.giftDefaultOpacity, "%"] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 0,
					max: 100,
					value: draft.giftDefaultOpacity,
					onChange: (e) => setDraft({
						...draft,
						giftDefaultOpacity: Number(e.target.value)
					}),
					className: "w-full accent-amber-500"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between text-[11px] text-slate-300 mb-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Default Gift Volume" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [draft.giftDefaultVolume, "%"] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 0,
					max: 100,
					value: draft.giftDefaultVolume,
					onChange: (e) => setDraft({
						...draft,
						giftDefaultVolume: Number(e.target.value)
					}),
					className: "w-full accent-emerald-500"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: saving,
				onClick: async () => {
					setSaving(true);
					try {
						await saveAppConfig(draft);
						onToast("App Configuration saved & synced live.", "success");
					} catch (err) {
						onToast(err?.message || "Save failed", "error");
					} finally {
						setSaving(false);
					}
				},
				className: "w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4" }),
					" ",
					saving ? "Saving..." : "Save App Configuration"
				]
			})
		]
	});
};
var FeatureManagementModule = ({ flags, onToast }) => {
	const [draft, setDraft] = (0, import_react.useState)(flags);
	const [saving, setSaving] = (0, import_react.useState)(false);
	import_react.useEffect(() => {
		setDraft(flags);
	}, [flags]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold text-white",
					children: "Feature Management"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-slate-400",
				children: "Enable or disable app modules in real time without rebuilding or reinstalling the app."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: [
					{
						key: "liveStreaming",
						label: "Live Streaming",
						desc: "Enable solo and co-host live video rooms"
					},
					{
						key: "partyRooms",
						label: "Party Rooms",
						desc: "Enable multi-seat audio & interactive party rooms"
					},
					{
						key: "pkBattles",
						label: "PK Battles",
						desc: "Enable 1v1 live PK matches and scoring"
					},
					{
						key: "momentsReels",
						label: "Moments & Reels",
						desc: "Enable short video & photo feeds"
					},
					{
						key: "giftStore",
						label: "In-App Store",
						desc: "Enable frames, rides, and cosmetic store"
					},
					{
						key: "giftAnimations",
						label: "Gift Animations",
						desc: "Play WebM, SVG, and MP4 gift animations in rooms"
					},
					{
						key: "agencySystem",
						label: "Agency System",
						desc: "Enable host agencies and recruitment center"
					},
					{
						key: "dailyRewards",
						label: "Daily Rewards",
						desc: "Enable daily login check-in and tasks"
					},
					{
						key: "leaderboards",
						label: "Rankings & Leaderboards",
						desc: "Show live wealth, charm, and star charts"
					},
					{
						key: "voiceChat",
						label: "Real-Time Voice Engine",
						desc: "Enable microphone & voice seat audio"
					}
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
					label: item.label,
					description: item.desc,
					checked: Boolean(draft[item.key]),
					onChange: (v) => setDraft((p) => ({
						...p,
						[item.key]: v
					}))
				}, item.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: saving,
				onClick: async () => {
					setSaving(true);
					try {
						await saveFeatureFlags(draft);
						onToast("Feature flags updated live.", "success");
					} catch (err) {
						onToast(err?.message || "Save failed", "error");
					} finally {
						setSaving(false);
					}
				},
				className: "w-full h-12 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }),
					" ",
					saving ? "Publishing..." : "Apply Feature Flags Live"
				]
			})
		]
	});
};
// src/screens/SuperAdminScreen.tsx
var MODULES = [
	{
		id: "overview",
		label: "Overview",
		shortLabel: "Home",
		desc: "Control dashboard & live stats",
		icon: LayoutGrid
	},
	{
		id: "gifts",
		label: "Gifts Management",
		shortLabel: "Gifts",
		desc: "Add, edit, price & toggle all gifts",
		icon: Gift
	},
	{
		id: "gift_categories",
		label: "Gift Categories",
		shortLabel: "Categories",
		desc: "Organize gift tray tabs",
		icon: FolderKanban
	},
	{
		id: "gift_animations",
		label: "Gift Animations",
		shortLabel: "Animations",
		desc: "Tune opacity, volume & duration",
		icon: Sparkles
	},
	{
		id: "media_library",
		label: "Media Library",
		shortLabel: "Media",
		desc: "PNG, WebM, SVG, Anim SVG & MP4",
		icon: Images
	},
	{
		id: "entry_effects",
		label: "Entry Effects",
		shortLabel: "Entry FX",
		desc: "Room entrance rides & animations",
		icon: WandSparkles
	},
	{
		id: "frames",
		label: "Frames & Decorations",
		shortLabel: "Frames",
		desc: "Avatar frames, rings & bubbles",
		icon: Crown
	},
	{
		id: "badges_levels",
		label: "Badges & Levels",
		shortLabel: "Badges",
		desc: "Level XP thresholds & badges",
		icon: Award
	},
	{
		id: "vip_svip",
		label: "VIP / SVIP Settings",
		shortLabel: "VIP/SVIP",
		desc: "VIP tiers, perks & monthly cost",
		icon: Gem
	},
	{
		id: "store",
		label: "Store Management",
		shortLabel: "Store",
		desc: "Publish & feature store cosmetics",
		icon: ShoppingBag
	},
	{
		id: "banners",
		label: "Banners & Promo",
		shortLabel: "Banners",
		desc: "Home, Party & Live promo banners",
		icon: Megaphone
	},
	{
		id: "party_settings",
		label: "Party Room Settings",
		shortLabel: "Party",
		desc: "Seats, mic policy, music & rules",
		icon: Radio
	},
	{
		id: "live_settings",
		label: "Live Room Settings",
		shortLabel: "Live",
		desc: "PK duration, 1v1 & stream quality",
		icon: Video
	},
	{
		id: "rtc_engine",
		label: "RTC Engine Management",
		shortLabel: "RTC Engine",
		desc: "Agora & Cloudflare SFU live switching",
		icon: Cpu
	},
	{
		id: "app_config",
		label: "App Configuration",
		shortLabel: "App Config",
		desc: "Maintenance, notices & defaults",
		icon: Settings2
	},
	{
		id: "features",
		label: "Feature Management",
		shortLabel: "Features",
		desc: "Enable or pause app features live",
		icon: SlidersHorizontal
	}
];
var SuperAdminScreen = () => {
	const { currentUser, navigateBack, setCurrentScreen } = useApp();
	const [authState, setAuthState] = (0, import_react.useState)("checking");
	const [verifiedEmail, setVerifiedEmail] = (0, import_react.useState)("");
	const [denyReason, setDenyReason] = (0, import_react.useState)("");
	const [activeModule, setActiveModule] = (0, import_react.useState)("overview");
	const mainScrollRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		mainScrollRef.current?.scrollTo({
			top: 0,
			behavior: "auto"
		});
	}, [activeModule]);
	const [toast, setToast] = (0, import_react.useState)(null);
	const showToast = (message, type = "info") => {
		const id = Date.now();
		setToast({
			id,
			message,
			type
		});
		window.setTimeout(() => {
			setToast((prev) => prev?.id === id ? null : prev);
		}, 3400);
	};
	const [firestoreGifts, setFirestoreGifts] = (0, import_react.useState)([]);
	const [categories, setCategories] = (0, import_react.useState)(DEFAULT_GIFT_CATEGORIES);
	const [entryEffects, setEntryEffects] = (0, import_react.useState)([]);
	const [frames, setFrames] = (0, import_react.useState)([]);
	const [badges, setBadges] = (0, import_react.useState)([]);
	const [levels, setLevels] = (0, import_react.useState)([]);
	const [vipTiers, setVipTiers] = (0, import_react.useState)([]);
	const [storeItems, setStoreItems] = (0, import_react.useState)([]);
	const [banners, setBanners] = (0, import_react.useState)([]);
	const [partySettings, setPartySettings] = (0, import_react.useState)(DEFAULT_PARTY_ROOM_SETTINGS);
	const [liveSettings, setLiveSettings] = (0, import_react.useState)(DEFAULT_LIVE_ROOM_SETTINGS);
	const [appConfig, setAppConfig] = (0, import_react.useState)(DEFAULT_APP_CONFIG);
	const [featureFlags, setFeatureFlags] = (0, import_react.useState)(DEFAULT_FEATURE_FLAGS);
	const [giftSearch, setGiftSearch] = (0, import_react.useState)("");
	const [giftCategoryFilter, setGiftCategoryFilter] = (0, import_react.useState)("all");
	const [giftStatusFilter, setGiftStatusFilter] = (0, import_react.useState)("all");
	const [editingGift, setEditingGift] = (0, import_react.useState)(void 0);
	const [deletingGift, setDeletingGift] = (0, import_react.useState)(null);
	const [deletingBusy, setDeletingBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const localEmail = auth.currentUser?.email || currentUser?.email || "";
		if (!isAuthorizedSuperAdminEmail(localEmail)) {
			setAuthState("denied");
			setDenyReason("This account does not have In-App Super Admin permission.");
			return;
		}
		verifySuperAdminAccess().then((res) => {
			if (cancelled) return;
			if (res.authorized) {
				setVerifiedEmail(res.email || localEmail);
				setAuthState("authorized");
			} else {
				setAuthState("denied");
				setDenyReason(res.error || "Server authorization check failed.");
			}
		});
		return () => {
			cancelled = true;
		};
	}, [currentUser?.email]);
	(0, import_react.useEffect)(() => {
		if (authState !== "authorized") return;
		const unsubs = [
			subscribeToUnifiedGiftCatalog((unified) => {
				setFirestoreGifts(unified.gifts);
			}),
			subscribeToSuperAdminCollection("gift_categories", setCategories, DEFAULT_GIFT_CATEGORIES),
			subscribeToSuperAdminCollection("entry_effects", setEntryEffects),
			subscribeToSuperAdminCollection("vip_frames", setFrames),
			subscribeToSuperAdminCollection("badge_configs", setBadges),
			subscribeToSuperAdminCollection("level_configs", setLevels),
			subscribeToSuperAdminCollection("vip_tiers", setVipTiers),
			subscribeToSuperAdminCollection("store_items", setStoreItems),
			subscribeToSuperAdminCollection("banners", setBanners),
			subscribeToSuperAdminSingleton("app_settings", "party_room", DEFAULT_PARTY_ROOM_SETTINGS, setPartySettings),
			subscribeToSuperAdminSingleton("app_settings", "live_room", DEFAULT_LIVE_ROOM_SETTINGS, setLiveSettings),
			subscribeToSuperAdminSingleton("app_settings", "global_config", DEFAULT_APP_CONFIG, setAppConfig),
			subscribeToSuperAdminSingleton("app_controls", "features", DEFAULT_FEATURE_FLAGS, setFeatureFlags)
		];
		return () => {
			unsubs.forEach((u) => {
				try {
					u();
				} catch {}
			});
		};
	}, [authState]);
	const allGifts = (0, import_react.useMemo)(() => mergeAllManageableGifts(firestoreGifts), [firestoreGifts]);
	const filteredGifts = (0, import_react.useMemo)(() => {
		const q = giftSearch.trim().toLowerCase();
		return allGifts.filter((g) => {
			if (giftCategoryFilter !== "all" && g.category !== giftCategoryFilter) return false;
			if (giftStatusFilter === "active" && g.status !== "published") return false;
			if (giftStatusFilter === "inactive" && g.status === "published") return false;
			if (giftStatusFilter === "animated" && !(g.optimizedFileUrl || g.animationUrl || g.originalFileUrl)) return false;
			if (q) {
				if (!`${g.name} ${g.id} ${g.category} ${g.format}`.toLowerCase().includes(q)) return false;
			}
			return true;
		});
	}, [
		allGifts,
		giftSearch,
		giftCategoryFilter,
		giftStatusFilter
	]);
	const usedMediaUrls = (0, import_react.useMemo)(() => {
		const urls = /* @__PURE__ */ new Set();
		const add = (u) => {
			if (u && typeof u === "string") {
				urls.add(u);
				urls.add(u.split("?")[0]);
			}
		};
		allGifts.forEach((g) => {
			add(g.thumbnailUrl);
			add(g.previewImageUrl);
			add(g.animationUrl);
			add(g.optimizedFileUrl);
			add(g.originalFileUrl);
		});
		entryEffects.forEach((e) => {
			add(e.animationUrl);
			add(e.thumbnailUrl);
		});
		frames.forEach((f) => {
			add(f.imageUrl);
			add(f.animationUrl);
		});
		badges.forEach((b) => add(b.imageUrl));
		storeItems.forEach((s) => {
			add(s.thumbnailUrl);
			add(s.animationUrl);
		});
		banners.forEach((b) => add(b.imageUrl));
		return urls;
	}, [
		allGifts,
		entryEffects,
		frames,
		badges,
		storeItems,
		banners
	]);
	const activeGiftsCount = (0, import_react.useMemo)(() => allGifts.filter((g) => g.status === "published").length, [allGifts]);
	const animatedGiftsCount = (0, import_react.useMemo)(() => allGifts.filter((g) => Boolean(g.optimizedFileUrl || g.animationUrl || g.originalFileUrl)).length, [allGifts]);
	const handleBack = () => {
		if (activeModule !== "overview") {
			setActiveModule("overview");
			return;
		}
		if (navigateBack) navigateBack();
		else setCurrentScreen("settings");
	};
	if (authState === "checking") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-full w-full bg-[#0B0E14] text-white flex flex-col items-center justify-center p-6 gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-6 h-6 text-amber-400 animate-pulse" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-slate-200",
			children: "Verifying Super Admin credentials..."
		})]
	});
	if (authState === "denied") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-full w-full bg-[#0B0E14] text-white flex flex-col items-center justify-center p-6 text-center space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-7 h-7 text-rose-400" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1 max-w-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-lg font-semibold text-white",
					children: "Access Restricted"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-400",
					children: denyReason
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setCurrentScreen("home"),
				className: "h-11 px-6 rounded-xl bg-white/[0.08] text-sm font-medium text-white",
				children: "Return to App"
			})
		]
	});
	const activeModuleMeta = MODULES.find((m) => m.id === activeModule) || MODULES[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-full w-full min-h-0 bg-[#0B0E14] text-white flex flex-col overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "shrink-0 z-40 bg-[#0B0E14]/95 backdrop-blur-md border-b border-white/[0.08]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "h-14 px-3 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleBack,
							"aria-label": "Go back",
							className: "w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-200 active:scale-95 transition shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-sm font-semibold text-white truncate",
									children: activeModule === "overview" ? "Super Admin Panel" : activeModuleMeta.label
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-400 truncate",
								children: verifiedEmail
							})]
						})]
					}), activeModule === "gifts" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setEditingGift(null),
						className: "h-10 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), " New Gift"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-3 pb-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar",
					children: MODULES.map((m) => {
						const Icon = m.icon;
						const active = activeModule === m.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveModule(m.id),
							className: `h-9 px-3 rounded-xl text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition ${active ? "bg-amber-500 text-slate-950 font-semibold" : "bg-[#131822] text-slate-300 border border-white/[0.07]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5" }), m.shortLabel]
						}, m.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				ref: mainScrollRef,
				className: "flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-3.5 py-4 max-w-2xl w-full mx-auto space-y-4 pb-24",
					children: [
						activeModule === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-slate-400",
													children: "Total Gifts"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-2xl font-bold text-white tabular-nums mt-1",
													children: allGifts.length
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-emerald-400 mt-1 tabular-nums",
													children: [activeGiftsCount, " active live"]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-slate-400",
													children: "Animated Gifts"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-2xl font-bold text-amber-400 tabular-nums mt-1",
													children: animatedGiftsCount
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-slate-400 mt-1",
													children: "WebM · SVG · MP4 · PNG"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-slate-400",
													children: "Catalog & Cosmetics"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-2xl font-bold text-white tabular-nums mt-1",
													children: categories.length + frames.length + entryEffects.length + storeItems.length
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-slate-400 mt-1 tabular-nums",
													children: [
														categories.length,
														" cats · ",
														frames.length,
														" frames · ",
														storeItems.length,
														" store"
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-slate-400",
													children: "Live Controls"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-2xl font-bold text-emerald-400 tabular-nums mt-1",
													children: appConfig.maintenanceMode ? "Paused" : "Active"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-slate-400 mt-1 tabular-nums",
													children: [banners.filter((b) => b.isActive).length, " active banners"]
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setActiveModule("gifts");
											setEditingGift(null);
										},
										className: "h-12 rounded-2xl bg-amber-500 text-slate-950 font-semibold text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), " Add New Gift"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setActiveModule("media_library"),
										className: "h-12 rounded-2xl bg-[#131822] border border-white/[0.1] text-white font-semibold text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, { className: "w-4 h-4 text-amber-400" }), " Open Media Library"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-xs font-semibold text-slate-400 uppercase tracking-wider px-1",
										children: "All App Control Modules"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-2.5",
										children: MODULES.filter((m) => m.id !== "overview").map((m) => {
											const Icon = m.icon;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setActiveModule(m.id),
												className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 text-left space-y-2 active:scale-[0.98] transition hover:border-amber-500/30",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-9 h-9 rounded-xl bg-amber-500/12 border border-amber-500/20 flex items-center justify-center text-amber-400",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-4 h-4" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-semibold text-white",
													children: m.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-slate-400 mt-0.5 line-clamp-2",
													children: m.desc
												})] })]
											}, m.id);
										})
									})]
								})
							]
						}),
						activeModule === "gifts" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: giftSearch,
										onChange: (e) => setGiftSearch(e.target.value),
										placeholder: "Search gift name, ID, category...",
										className: "w-full h-11 pl-9 pr-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: giftCategoryFilter,
										onChange: (e) => setGiftCategoryFilter(e.target.value),
										className: "h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: "all",
											children: [
												"All Categories (",
												allGifts.length,
												")"
											]
										}), categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: c.name,
											children: [
												c.icon,
												" ",
												c.name
											]
										}, c.id))]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: giftStatusFilter,
										onChange: (e) => setGiftStatusFilter(e.target.value),
										className: "h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "all",
												children: "All Statuses"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "active",
												children: "Active Only"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "inactive",
												children: "Inactive Only"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "animated",
												children: "Animated Only"
											})
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [filteredGifts.map((gift) => {
									const isActive = gift.status === "published";
									const hasAnim = Boolean(gift.optimizedFileUrl || gift.animationUrl || gift.originalFileUrl);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3 flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-13 h-13 w-12 h-12 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center overflow-hidden shrink-0",
												children: gift.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: gift.thumbnailUrl,
													alt: gift.name,
													loading: "lazy",
													className: "w-full h-full object-contain p-1"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-2xl",
													children: gift.icon || "🎁"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-sm font-semibold text-white truncate",
															children: gift.name
														}), hasAnim && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 text-[10px] font-semibold uppercase shrink-0",
															children: gift.format
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-amber-300 font-medium tabular-nums mt-0.5",
														children: [
															gift.coins.toLocaleString(),
															" coins · ",
															gift.category
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[10px] text-slate-400 tabular-nums mt-0.5",
														children: [
															"Opacity ",
															gift.opacity ?? 95,
															"% · Vol ",
															gift.volume ?? 100,
															"% · Order #",
															gift.displayOrder ?? gift.priority ?? 50
														]
													})
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: async () => {
														try {
															const updated = await toggleSuperAdminGiftActive(gift);
															showToast(`"${updated.name}" is now ${updated.status === "published" ? "Active" : "Inactive"}.`, "success");
														} catch (err) {
															showToast(err?.message || "Unable to toggle gift status", "error");
														}
													},
													"aria-label": isActive ? "Disable gift" : "Enable gift",
													className: `h-10 px-2.5 rounded-xl text-[11px] font-semibold flex items-center gap-1 ${isActive ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30" : "bg-white/[0.06] text-slate-400 border border-white/[0.06]"}`,
													children: [isActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-3.5 h-3.5" }), isActive ? "On" : "Off"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setEditingGift(gift),
													"aria-label": "Edit gift",
													className: "w-10 h-10 rounded-xl bg-white/[0.06] text-slate-200 flex items-center justify-center active:scale-95 transition",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setDeletingGift(gift),
													"aria-label": "Delete gift",
													className: "w-10 h-10 rounded-xl bg-rose-500/15 text-rose-300 flex items-center justify-center active:scale-95 transition",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
												})
											]
										})]
									}, gift.id);
								}), filteredGifts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center text-xs text-slate-400",
									children: "No gifts match your current search/filter."
								})]
							})]
						}),
						activeModule === "gift_categories" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftCategoriesModule, {
							categories,
							onToast: showToast
						}),
						activeModule === "gift_animations" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftAnimationsModule, {
							gifts: allGifts,
							onOpenGiftEditor: (g) => setEditingGift(g),
							onToast: showToast
						}),
						activeModule === "media_library" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaLibraryModule, {
							usedUrls: usedMediaUrls,
							onToast: showToast
						}),
						activeModule === "entry_effects" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryEffectsModule, {
							items: entryEffects,
							onToast: showToast
						}),
						activeModule === "frames" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FramesModule, {
							items: frames,
							onToast: showToast
						}),
						activeModule === "badges_levels" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgesLevelsModule, {
							badges,
							levels,
							onToast: showToast
						}),
						activeModule === "vip_svip" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipSvipModule, {
							tiers: vipTiers,
							onToast: showToast
						}),
						activeModule === "store" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreManagementModule, {
							items: storeItems,
							onToast: showToast
						}),
						activeModule === "banners" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BannersModule, {
							banners,
							onToast: showToast
						}),
						activeModule === "party_settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyRoomSettingsModule, {
							settings: partySettings,
							onToast: showToast
						}),
						activeModule === "live_settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveRoomSettingsModule, {
							settings: liveSettings,
							onToast: showToast
						}),
						activeModule === "rtc_engine" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RtcEngineManagementPanel, { onToast: showToast }),
						activeModule === "app_config" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppConfigModule, {
							config: appConfig,
							onToast: showToast
						}),
						activeModule === "features" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureManagementModule, {
							flags: featureFlags,
							onToast: showToast
						})
					]
				})
			}),
			editingGift !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftEditorModal, {
				editingGift,
				categories,
				usedUrls: usedMediaUrls,
				onSaved: () => setEditingGift(void 0),
				onClose: () => setEditingGift(void 0),
				onToast: showToast
			}),
			deletingGift && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[150] bg-black/80 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm bg-[#131822] border border-white/10 rounded-2xl p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "text-sm font-semibold text-white",
							children: [
								"Remove Gift \"",
								deletingGift.name,
								"\"?"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-400 mt-1",
							children: "This removes the gift from the live catalog without affecting past user transactions or wallet history."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setDeletingGift(null),
							className: "h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: deletingBusy,
							onClick: async () => {
								setDeletingBusy(true);
								try {
									await deleteSuperAdminGift(deletingGift.id, deletingGift.name);
									showToast(`Removed gift "${deletingGift.name}".`, "success");
									setDeletingGift(null);
								} catch (err) {
									showToast(err?.message || "Delete failed", "error");
								} finally {
									setDeletingBusy(false);
								}
							},
							className: "h-11 px-4 rounded-xl bg-rose-600 text-white text-xs font-semibold disabled:opacity-50",
							children: deletingBusy ? "Removing..." : "Remove Gift"
						})]
					})]
				})
			}),
			toast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed bottom-6 left-1/2 -translate-x-1/2 z-[170] w-[calc(100%-2rem)] max-w-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `px-4 py-3 rounded-2xl border shadow-2xl text-xs font-medium flex items-center gap-2 ${toast.type === "success" ? "bg-emerald-950/95 border-emerald-500/40 text-emerald-200" : toast.type === "error" ? "bg-rose-950/95 border-rose-500/40 text-rose-200" : "bg-[#131822]/95 border-white/15 text-slate-100"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex-1",
						children: toast.message
					})
				})
			})
		]
	});
};
export { SuperAdminScreen };
