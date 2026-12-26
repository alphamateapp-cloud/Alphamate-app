import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { $ as Server, Bt as Lock, Cn as ExternalLink, E as ToggleLeft, Fn as Coins, In as Cloud, J as ShieldAlert, Jt as Layers, K as ShieldCheck, Kn as CircleAlert, L as SlidersHorizontal, M as Square, Mn as CreditCard, Mt as MessageCircle, Nn as Cpu, Nt as Megaphone, P as Sparkles, Pn as Copy, Q as Settings2, Qt as Image, R as SlidersVertical, Rn as Clock, S as TriangleAlert, T as ToggleRight, Tn as Download, Vn as CircleX, W as ShoppingBag, Wn as CircleCheck, Zn as Check, Zt as Images, at as RotateCcw, c as Wallet, ct as RefreshCw, d as Video, en as History, fr as Award, hn as FileWarning, in as HardDrive, it as Save, jn as Crown, l as VolumeX, ln as FolderOpen, lr as Banknote, m as User, mn as Film, mt as Play, nr as Calendar, on as Gift, p as Users, pt as Plus, qt as LayoutGrid, r as X, s as WandSparkles, sn as Gem, t as ZoomIn, tt as Search, u as Volume2, un as FolderKanban, ur as Ban, ut as Radio, v as UserCheck, vn as FileCode2, w as Trash2, wr as Activity, xn as Eye, y as Upload, yr as ArrowLeft, yt as PenLine } from "./vendor-icons-DBNWhXIh.js";
import { Bn as saveSuperAdminGift, Bt as openExternalWhatsApp, Cn as DEFAULT_PARTY_ROOM_SETTINGS, Dn as deleteSuperAdminMedia, En as deleteSuperAdminGift, Fn as saveAppConfig, Gn as upsertSuperAdminDoc, Hn as subscribeToSuperAdminSingleton, Ht as audioManager, In as saveFeatureFlags, Jt as processWithdrawalActionAsSuperAdmin, Kn as verifySuperAdminAccess, Kt as getWithdrawalStatusMeta, Ln as saveLevelSystemSettings, Mn as mergeAllManageableGifts, Nn as removeSuperAdminDoc, On as formatBytesCompact, Pn as replaceSuperAdminMedia, Qt as subscribeToWithdrawalPayments, Rn as saveLiveRoomSettings, Rt as buildWhatsAppUrl, Sn as DEFAULT_LIVE_ROOM_SETTINGS, Tn as clearAllSuperAdminGifts, Un as toggleSuperAdminGiftActive, Vn as subscribeToSuperAdminCollection, Wn as uploadSuperAdminMedia, Wt as WITHDRAWAL_METHOD_LABELS, Xt as subscribeToAllWithdrawals, Zt as subscribeToWithdrawalAuditLogs, _ as useApp, at as fetchRtcUsageDashboardSnapshot, bn as DEFAULT_GIFT_CATEGORIES, cn as fetchPrivateKycDocumentObjectUrl, ct as getAccountingCycleStartDateKey, dt as getMonthStartDateKey, fn as maskCnic, ft as saveRtcTrackingStartDateKey, gn as subscribeToKycReviewsForUser, hn as subscribeToAllKycRequests, it as buildRtcUsageStatementCsv, jn as listSuperAdminMedia, kn as isAuthorizedSuperAdminEmail, lt as getDaysAgoDateKey, n as APP_VERSION, ot as fetchRtcUsageRange, pn as reviewKycRequestAsSuperAdmin, s as LevelBadgeIcon, sn as formatPkr, st as formatMinutesLabel, t as DEFAULT_PLAY_STORE_URL, un as getKycStatusMeta, ut as getLocalDateKey, vn as DEFAULT_APP_CONFIG, wn as cleanupUnusedSuperAdminMedia, xn as DEFAULT_LEVEL_SYSTEM_SETTINGS, yn as DEFAULT_FEATURE_FLAGS, zn as savePartyRoomSettings, zt as normalizeWhatsAppNumber } from "./index-CcWP2ids.js";
import { At as subscribeToAllCoinPurchaseOrders, _ as db, d as auth, it as rejectCoinPurchaseOrderFirestore, u as approveCoinPurchaseOrderFirestore } from "./firebase-CLsra1_k.js";
import { h as unifiedGiftToGift, m as subscribeToUnifiedGiftCatalog } from "./giftAnimationEngine-DTdHTqKM.js";
import { a as extractTransparentThumbnailFromFile, i as detectGreenScreenFromFile, n as ResolvedMediaVideo, r as UniversalGiftPlayer, t as ResolvedMediaImg } from "./ResolvedMedia-6rSUWHu-.js";
import { a as formatCoinsCompact, m as getTierGroupForLevel, n as LEVEL_TIER_GROUPS, r as applyRuntimeLevelSystemConfig, s as getDefaultLevelCoinsMap } from "./levelData-BFCis1NE.js";
import { t as RtcEngineManagementPanel } from "./RtcEngineManagementPanel-baA3UPBr.js";
import { Ct as writeBatch, Dt as doc, Et as collection, _t as query, bt as startAfter, lt as getDocs, pt as orderBy, ut as limit, yt as setDoc } from "./vendor-firebase-UUq_qwwi.js";
import { w as toLeaderboardStorageMonthKey } from "./leaderboardService-CyyMmNuC.js";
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
								isVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedMediaVideo, {
									src: asset.url,
									muted: true,
									loop: true,
									playsInline: true,
									autoPlay: true,
									className: "w-full h-full object-contain",
									fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-6 h-6 text-violet-400/70" })
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedMediaImg, {
									src: asset.url,
									alt: asset.label,
									loading: "lazy",
									className: "w-full h-full object-contain p-2",
									fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-6 h-6 text-slate-500" })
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
							children: previewAsset.baseFormat === "webm" || previewAsset.baseFormat === "mp4" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedMediaVideo, {
								src: previewAsset.url,
								controls: true,
								autoPlay: true,
								loop: true,
								playsInline: true,
								className: "max-h-full max-w-full rounded-lg",
								fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-8 h-8 text-violet-400/70" })
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedMediaImg, {
								src: previewAsset.url,
								alt: previewAsset.label,
								className: "max-h-full max-w-full object-contain",
								fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-8 h-8 text-slate-500" })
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
		updatedAtMs: now,
		catalogResetVersion: 2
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
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedMediaImg, {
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
											children: draft.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedMediaImg, {
												src: draft.thumbnailUrl,
												alt: "Thumbnail",
												className: "w-full h-full object-contain p-1",
												fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-2xl",
													children: draft.icon || "🎁"
												})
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
									children: g.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedMediaImg, {
										src: g.thumbnailUrl,
										alt: g.name,
										className: "w-full h-full object-contain p-1",
										fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5 text-amber-400" })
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
							children: f.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedMediaImg, {
								src: f.imageUrl,
								alt: f.name,
								className: "w-full h-full object-contain p-1",
								fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-5 h-5 text-amber-400" })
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
var LEVEL_NUMBERS_0_TO_50 = Array.from({ length: 51 }, (_, i) => i);
var BadgesLevelsModule = ({ badges, levelSystemSettings, onToast }) => {
	const [subTab, setSubTab] = (0, import_react.useState)("levels");
	const [editBadge, setEditBadge] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [tierFilter, setTierFilter] = (0, import_react.useState)("ALL");
	const [draftVipStep, setDraftVipStep] = (0, import_react.useState)(levelSystemSettings?.vipLevelStep || 4);
	const [draftCoins, setDraftCoins] = (0, import_react.useState)(() => {
		const defaults = getDefaultLevelCoinsMap();
		const initial = {};
		for (let lv = 0; lv <= 50; lv++) {
			const k = String(lv);
			const val = levelSystemSettings?.levelCoins?.[k] ?? defaults[k] ?? 0;
			initial[k] = String(val);
		}
		return initial;
	});
	const [savingLevels, setSavingLevels] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const defaults = getDefaultLevelCoinsMap();
		setDraftVipStep(levelSystemSettings?.vipLevelStep || 4);
		const next = {};
		for (let lv = 0; lv <= 50; lv++) {
			const k = String(lv);
			const val = levelSystemSettings?.levelCoins?.[k] ?? defaults[k] ?? 0;
			next[k] = String(val);
		}
		setDraftCoins(next);
	}, [levelSystemSettings]);
	const savedCoinsRef = (0, import_react.useMemo)(() => {
		const defaults = getDefaultLevelCoinsMap();
		const map = {};
		for (let lv = 0; lv <= 50; lv++) {
			const k = String(lv);
			map[k] = Number(levelSystemSettings?.levelCoins?.[k] ?? defaults[k] ?? 0);
		}
		return map;
	}, [levelSystemSettings]);
	const dirtyCount = (0, import_react.useMemo)(() => {
		let count = 0;
		const savedStep = levelSystemSettings?.vipLevelStep || 4;
		if (draftVipStep !== savedStep) count++;
		for (let lv = 1; lv <= 50; lv++) {
			const k = String(lv);
			if (Math.max(0, Math.floor(Number(draftCoins[k] || 0))) !== savedCoinsRef[k]) count++;
		}
		return count;
	}, [
		draftCoins,
		draftVipStep,
		levelSystemSettings?.vipLevelStep,
		savedCoinsRef
	]);
	const filteredLevelNumbers = (0, import_react.useMemo)(() => {
		if (tierFilter === "ALL") return LEVEL_NUMBERS_0_TO_50;
		return LEVEL_NUMBERS_0_TO_50.filter((lv) => getTierGroupForLevel(lv).name === tierFilter);
	}, [tierFilter]);
	const handleSaveLevelSystem = async () => {
		setSavingLevels(true);
		try {
			const nextCoins = { "0": 0 };
			for (let lv = 1; lv <= 50; lv++) {
				const k = String(lv);
				const parsed = Math.floor(Number(draftCoins[k]));
				if (!Number.isFinite(parsed) || parsed < 0) {
					onToast(`Invalid coin value at Level ${lv}.`, "error");
					setSavingLevels(false);
					return;
				}
				nextCoins[k] = parsed;
			}
			await saveLevelSystemSettings({
				maxLevel: 50,
				vipLevelStep: Math.max(1, Math.min(10, Math.floor(draftVipStep || 4))),
				levelCoins: nextCoins
			});
			onToast("Level 0–50 coin thresholds & VIP steps published live!", "success");
		} catch (err) {
			onToast(err?.message || "Failed to save Level System settings", "error");
		} finally {
			setSavingLevels(false);
		}
	};
	const handleResetOfficialChart = () => {
		const defaults = DEFAULT_LEVEL_SYSTEM_SETTINGS.levelCoins;
		setDraftVipStep(DEFAULT_LEVEL_SYSTEM_SETTINGS.vipLevelStep);
		const next = {};
		for (let lv = 0; lv <= 50; lv++) next[String(lv)] = String(defaults[String(lv)] ?? 0);
		setDraftCoins(next);
		onToast("Loaded Official 0–50 Chart into editor. Tap \"Save All Live\" to apply.", "info");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 flex-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 bg-[#131822] p-1 rounded-xl border border-white/[0.08]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSubTab("levels"),
						className: `h-9 px-3.5 rounded-lg text-xs font-semibold ${subTab === "levels" ? "bg-amber-500 text-slate-950" : "text-slate-300"}`,
						children: [
							"Levels (0–",
							50,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSubTab("badges"),
						className: `h-9 px-3.5 rounded-lg text-xs font-semibold ${subTab === "badges" ? "bg-amber-500 text-slate-950" : "text-slate-300"}`,
						children: [
							"Badges (",
							badges.length,
							")"
						]
					})]
				}), subTab === "badges" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setEditBadge({
						id: `badge_${Date.now().toString(36)}`,
						name: "",
						icon: "🏅",
						badgeType: "wealth",
						minLevel: 1,
						color: "#F59E0B",
						isActive: true
					}),
					className: "h-10 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), "Add Badge"]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleResetOfficialChart,
						disabled: savingLevels,
						className: "h-10 px-3 rounded-xl bg-white/[0.06] border border-white/[0.08] text-slate-200 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition",
						title: "Load official 0–50 coin chart values",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), "Official Chart"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void handleSaveLevelSystem(),
						disabled: savingLevels || dirtyCount === 0,
						className: "h-10 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold flex items-center gap-1.5 disabled:opacity-45 active:scale-95 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), savingLevels ? "Saving..." : dirtyCount > 0 ? `Save Live (${dirtyCount})` : "Saved"]
					})]
				})]
			}),
			subTab === "levels" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
									className: "text-sm font-bold text-white flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4 text-amber-400" }),
										"Live Level 0–",
										50,
										" Coin & VIP Control"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-400 mt-0.5 leading-relaxed",
									children: [
										"Edit the coin gifting threshold for any level (1–",
										50,
										") or change VIP unlock spacing. Saving applies live for all users immediately."
									]
								})] }), levelSystemSettings?.updatedAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "shrink-0 text-[10px] text-slate-400 bg-white/[0.05] px-2 py-1 rounded-lg",
									children: ["Updated ", new Date(levelSystemSettings.updatedAt).toLocaleDateString()]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#0B0E14] border border-white/[0.07] rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-semibold text-white",
									children: [
										"VIP Unlock Cadence (",
										12,
										" VIPs)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-amber-300/90 mt-0.5",
									children: [
										"VIP 1 at Lv.",
										draftVipStep,
										" → VIP ",
										12,
										" at Lv.",
										Math.min(50, draftVipStep * 12),
										" (every ",
										draftVipStep,
										" levels)"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-slate-400",
											children: "Every"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: 1,
											max: 10,
											value: draftVipStep,
											onChange: (e) => {
												const n = Math.max(1, Math.min(10, Math.floor(Number(e.target.value) || 1)));
												setDraftVipStep(n);
											},
											className: "w-16 h-9 px-2.5 text-center rounded-lg bg-[#131822] border border-amber-400/35 text-sm font-bold text-amber-300 tabular-nums"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-slate-400",
											children: "levels"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setTierFilter("ALL"),
									className: `shrink-0 h-8 px-3 rounded-lg text-[11px] font-semibold border transition ${tierFilter === "ALL" ? "bg-amber-500 text-slate-950 border-amber-400" : "bg-[#0B0E14] text-slate-300 border-white/[0.08]"}`,
									children: [
										"All (0–",
										50,
										")"
									]
								}), LEVEL_TIER_GROUPS.map((tg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setTierFilter(tg.name),
									className: `shrink-0 h-8 px-3 rounded-lg text-[11px] font-semibold border transition ${tierFilter === tg.name ? "bg-amber-500 text-slate-950 border-amber-400" : "bg-[#0B0E14] text-slate-300 border-white/[0.08]"}`,
									children: [
										tg.name,
										" (",
										tg.minLevel === tg.maxLevel ? tg.minLevel : `${tg.minLevel}–${tg.maxLevel}`,
										")"
									]
								}, tg.name))]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1.5",
						children: filteredLevelNumbers.map((lv) => {
							const key = String(lv);
							const tier = getTierGroupForLevel(lv);
							const rawVal = draftCoins[key] ?? "0";
							const numericVal = Math.max(0, Math.floor(Number(rawVal) || 0));
							const isDirty = lv > 0 && numericVal !== savedCoinsRef[key];
							const unlockedVip = lv > 0 && lv % draftVipStep === 0 && lv / draftVipStep <= 12 ? lv / draftVipStep : void 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-xl px-3 py-2.5 flex items-center justify-between gap-2.5 border transition ${isDirty ? "bg-amber-500/[0.08] border-amber-400/45" : "bg-[#131822] border-white/[0.07]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
											level: lv,
											size: "sm"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 flex-wrap",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs font-bold text-white tabular-nums",
													children: ["Lv.", lv]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-semibold px-1.5 py-0.5 rounded-md border",
													style: {
														color: tier.color,
														borderColor: `${tier.color}44`,
														backgroundColor: `${tier.color}16`
													},
													children: tier.name
												}),
												unlockedVip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-400/35",
													children: ["VIP ", unlockedVip]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-slate-400 mt-0.5 tabular-nums",
											children: lv === 0 ? "Starting level (fixed at 0)" : `${formatCoinsCompact(numericVal)} coins gifting`
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1.5 shrink-0",
									children: lv === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-28 sm:w-36 h-9 px-3 rounded-lg bg-[#0B0E14]/60 border border-white/[0.06] flex items-center justify-end text-xs font-semibold text-slate-500 tabular-nums",
										children: "0"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 0,
										step: 1,
										value: rawVal,
										onChange: (e) => {
											const v = e.target.value;
											setDraftCoins((prev) => ({
												...prev,
												[key]: v
											}));
										},
										"aria-label": `Level ${lv} Coins Gifting`,
										className: `w-28 sm:w-36 h-9 px-2.5 text-right rounded-lg bg-[#0B0E14] border text-xs font-bold tabular-nums focus:outline-none focus:ring-1 focus:ring-amber-400 ${isDirty ? "border-amber-400/70 text-amber-200" : "border-white/[0.1] text-white"}`
									})
								})]
							}, lv);
						})
					}),
					dirtyCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sticky bottom-3 z-20 bg-[#131822]/95 backdrop-blur-md border border-amber-400/40 rounded-2xl p-3 flex items-center justify-between gap-3 shadow-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-amber-300",
								children: [
									dirtyCount,
									" unsaved level change",
									dirtyCount === 1 ? "" : "s"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-slate-400 truncate",
								children: "Publishes live to all users & gift progression immediately"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void handleSaveLevelSystem(),
							disabled: savingLevels,
							className: "shrink-0 h-10 px-4 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold flex items-center gap-1.5 disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), savingLevels ? "Saving..." : "Save All Live"]
						})]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
								min: 0,
								max: 50,
								value: editBadge.minLevel,
								onChange: (e) => setEditBadge({
									...editBadge,
									minLevel: Math.max(0, Math.min(50, Number(e.target.value) || 0))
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
							children: item.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedMediaImg, {
								src: item.thumbnailUrl,
								alt: item.name,
								className: "w-full h-full object-contain p-1",
								fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "w-5 h-5 text-amber-400" })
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
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedMediaImg, {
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
				className: "rounded-2xl bg-[#0D1320] border border-emerald-500/25 p-3.5 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-emerald-300 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "App Update & Play Store Push" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-slate-400 mt-0.5",
							children: "Users below the required version immediately see the blocking Update window on any screen."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "px-2 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/25 text-[10px] font-bold text-emerald-300 shrink-0 tabular-nums",
							children: [
								"Live: v",
								APP_VERSION,
								" (Build ",
								23,
								")"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
						label: "Mandatory Update Window Active",
						description: "Immediately blocks older app versions until updated on Play Store or refreshed on Web",
						checked: draft.forceUpdateEnabled !== false,
						onChange: (v) => setDraft({
							...draft,
							forceUpdateEnabled: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] text-slate-400 mb-1",
							children: "Required Min Version"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: draft.minSupportedVersion,
							onChange: (e) => setDraft({
								...draft,
								minSupportedVersion: e.target.value,
								latestVersion: e.target.value
							}),
							placeholder: "e.g. 1.5.3",
							className: "w-full h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] text-slate-400 mb-1",
							children: "Min Android Build Code"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 1,
							value: draft.minAndroidBuildCode ?? 23,
							onChange: (e) => setDraft({
								...draft,
								minAndroidBuildCode: Math.max(1, Number(e.target.value) || 23)
							}),
							className: "w-full h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-[11px] text-slate-400 mb-1",
						children: "Google Play Store URL"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: draft.playStoreUrl || "https://play.google.com/store/apps/details?id=com.alphamate.liveparty",
						onChange: (e) => setDraft({
							...draft,
							playStoreUrl: e.target.value
						}),
						placeholder: DEFAULT_PLAY_STORE_URL,
						className: "w-full h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-[11px] text-slate-400 mb-1",
						children: "Update Window Title"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: draft.updateTitle || "New Update Available",
						onChange: (e) => setDraft({
							...draft,
							updateTitle: e.target.value
						}),
						className: "w-full h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-[11px] text-slate-400 mb-1",
						children: "Update Message"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 2,
						value: draft.updateMessage || "",
						onChange: (e) => setDraft({
							...draft,
							updateMessage: e.target.value
						}),
						placeholder: "A new version of Alpha Mate is now available on Google Play Store...",
						className: "w-full p-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRow, {
						label: "Auto-Enforce Android Update from Deployed Server Version",
						description: "Turn on only if you deploy server code AFTER Google Play approves the new build",
						checked: Boolean(draft.autoEnforceAndroidServerVersion),
						onChange: (v) => setDraft({
							...draft,
							autoEnforceAndroidServerVersion: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: saving,
						onClick: async () => {
							setSaving(true);
							try {
								const targetVer = String(draft.minSupportedVersion || "1.5.8").trim() || "1.5.8";
								const targetBuild = Math.max(1, Number(draft.minAndroidBuildCode || 23));
								const pushedConfig = {
									...draft,
									minSupportedVersion: targetVer,
									latestVersion: targetVer,
									minAndroidBuildCode: targetBuild,
									forceUpdateEnabled: true,
									playStoreUrl: (draft.playStoreUrl || "https://play.google.com/store/apps/details?id=com.alphamate.liveparty").trim(),
									updatePushedAt: (/* @__PURE__ */ new Date()).toISOString()
								};
								setDraft(pushedConfig);
								await saveAppConfig(pushedConfig);
								onToast(`Update v${targetVer} (Build ${targetBuild}) pushed live to all users!`, "success");
							} catch (err) {
								onToast(err?.message || "Push failed", "error");
							} finally {
								setSaving(false);
							}
						},
						className: "w-full h-11 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saving ? "Pushing Update..." : "Push Mandatory Update to All Users Now" })]
					})
				]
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
					children: "Support Email"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: draft.supportEmail,
					onChange: (e) => setDraft({
						...draft,
						supportEmail: e.target.value
					}),
					className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white"
				})] })]
			}),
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
// src/components/superadmin/RtcUsageMinutesModule.tsx
var RtcUsageMinutesModule = ({ verifiedEmail, onToast }) => {
	const todayKey = (0, import_react.useMemo)(() => getLocalDateKey(), []);
	const defaultCycleStart = (0, import_react.useMemo)(() => getAccountingCycleStartDateKey(), []);
	const [snapshot, setSnapshot] = (0, import_react.useState)(null);
	const [statement, setStatement] = (0, import_react.useState)(null);
	const [fromDate, setFromDate] = (0, import_react.useState)(defaultCycleStart);
	const [toDate, setToDate] = (0, import_react.useState)(todayKey);
	const [activePreset, setActivePreset] = (0, import_react.useState)("since_19th");
	const [trackingStartInput, setTrackingStartInput] = (0, import_react.useState)(defaultCycleStart);
	const [savingStartDate, setSavingStartDate] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [searching, setSearching] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const loadInitialDashboard = (0, import_react.useCallback)(async () => {
		setLoading(true);
		setErrorMsg(null);
		try {
			const snap = await fetchRtcUsageDashboardSnapshot();
			setSnapshot(snap);
			setTrackingStartInput(snap.cycleStartKey);
			setFromDate(snap.cycleStartKey);
			setToDate(snap.todayKey);
			setActivePreset("since_19th");
			setStatement(snap.sinceCycleStart);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Failed to load RTC usage minutes.";
			setErrorMsg(msg);
		} finally {
			setLoading(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		loadInitialDashboard();
	}, [loadInitialDashboard]);
	const runRangeSearch = (0, import_react.useCallback)(async (start, end, preset) => {
		if (!start || !end) {
			onToast("Please select both From Date and To Date.", "error");
			return;
		}
		setSearching(true);
		setErrorMsg(null);
		setActivePreset(preset);
		setFromDate(start);
		setToDate(end);
		try {
			const res = await fetchRtcUsageRange(start, end);
			setStatement(res);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Could not fetch statement range.";
			setErrorMsg(msg);
			onToast(msg, "error");
		} finally {
			setSearching(false);
		}
	}, [onToast]);
	const handleApplyPreset = (preset) => {
		const nowKey = getLocalDateKey();
		if (preset === "today") runRangeSearch(nowKey, nowKey, "today");
		else if (preset === "since_19th") {
			const cycleStart = snapshot?.cycleStartKey || getAccountingCycleStartDateKey();
			runRangeSearch(cycleStart, nowKey, "since_19th");
		} else if (preset === "this_month") runRangeSearch(getMonthStartDateKey(), nowKey, "this_month");
		else if (preset === "last_30_days") runRangeSearch(getDaysAgoDateKey(29), nowKey, "last_30_days");
	};
	const handleSaveTrackingStart = async () => {
		if (!trackingStartInput) return;
		setSavingStartDate(true);
		try {
			await saveRtcTrackingStartDateKey(trackingStartInput, verifiedEmail);
			onToast(`Accounting cycle start date saved (${trackingStartInput} 12:00 AM).`, "success");
			await loadInitialDashboard();
		} catch (err) {
			onToast(err instanceof Error ? err.message : "Failed to save start date.", "error");
		} finally {
			setSavingStartDate(false);
		}
	};
	const handleExportCsv = () => {
		if (!statement) return;
		try {
			const csv = buildRtcUsageStatementCsv(statement);
			const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.setAttribute("download", `rtc-usage-statement_${statement.fromDateKey}_to_${statement.toDateKey}.csv`);
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
			onToast("RTC usage CSV statement downloaded.", "success");
		} catch {
			onToast("Unable to export CSV statement.", "error");
		}
	};
	const agoraPct = (0, import_react.useMemo)(() => {
		if (!statement || statement.totalMinutes <= 0) return 0;
		return Math.min(100, Math.round(statement.totalAgoraMinutes / statement.totalMinutes * 100));
	}, [statement]);
	const cloudflarePct = (0, import_react.useMemo)(() => {
		if (!statement || statement.totalMinutes <= 0) return 0;
		return Math.min(Math.max(0, 100 - agoraPct), Math.round(statement.totalCloudflareMinutes / statement.totalMinutes * 100));
	}, [statement, agoraPct]);
	const builtinPct = (0, import_react.useMemo)(() => {
		if (!statement || statement.totalMinutes <= 0) return 0;
		return Math.max(0, 100 - agoraPct - cloudflarePct);
	}, [
		statement,
		agoraPct,
		cloudflarePct
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-gradient-to-br from-[#131325] via-[#10101D] to-[#17112A] border border-white/10 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5 text-cyan-300" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-extrabold text-white tracking-tight",
								children: "RTC Minutes & Usage Accounting"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-white/60",
								children: "Unified Party Audio & Live Video participant-minute billing across Agora RTC, Cloudflare SFU & Built-in WebRTC"
							})] })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void loadInitialDashboard(),
							disabled: loading || searching,
							className: "px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white/85 flex items-center gap-1.5 transition disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${loading || searching ? "animate-spin" : ""}` }), "Refresh"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleExportCsv,
							disabled: !statement,
							className: "px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-xs font-bold text-emerald-200 flex items-center gap-1.5 transition disabled:opacity-40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), "Export CSV"]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs text-white/75",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-4 h-4 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Cycle Accounting Baseline (12:00 AM Midnight):",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								className: "text-amber-300 font-mono",
								children: [snapshot?.cycleStartKey || defaultCycleStart, " 00:00"]
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							value: trackingStartInput,
							max: todayKey,
							onChange: (e) => setTrackingStartInput(e.target.value),
							className: "px-2.5 py-1.5 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-cyan-400"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleSaveTrackingStart,
							disabled: savingStartDate || !trackingStartInput,
							className: "px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/30 text-xs font-bold text-cyan-200 transition disabled:opacity-40",
							children: savingStartDate ? "Saving..." : "Set Start Date"
						})]
					})]
				})]
			}),
			errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-red-500/15 border border-red-400/30 p-3.5 flex items-center gap-2.5 text-xs text-red-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-red-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-3 gap-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#111122] border border-cyan-500/25 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold uppercase tracking-wider text-cyan-300",
									children: "Today's Usage"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-mono text-white/45",
									children: snapshot?.todayKey || todayKey
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-2xl font-black text-white",
								children: loading ? "..." : formatMinutesLabel(snapshot?.today.totalMinutes || 0)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid grid-cols-2 gap-2 text-[11px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white/[0.04] border border-white/5 px-2.5 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 text-violet-300 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3 h-3" }), " Party Audio"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-white font-bold mt-0.5",
										children: loading ? "..." : `${(snapshot?.today.partyAudioMinutes || 0).toFixed(1)} min`
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white/[0.04] border border-white/5 px-2.5 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 text-pink-300 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3 h-3" }), " Live Video"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-white font-bold mt-0.5",
										children: loading ? "..." : `${(snapshot?.today.liveVideoMinutes || 0).toFixed(1)} min`
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#111122] border border-amber-500/25 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold uppercase tracking-wider text-amber-300",
									children: "Since 19th Cycle"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-mono text-white/45",
									children: [snapshot?.cycleStartKey || defaultCycleStart, " → Now"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-2xl font-black text-white",
								children: loading ? "..." : formatMinutesLabel(snapshot?.sinceCycleStart.totalMinutes || 0)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid grid-cols-2 gap-2 text-[11px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white/[0.04] border border-white/5 px-2.5 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 text-violet-300 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3 h-3" }), " Party Audio"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-white font-bold mt-0.5",
										children: loading ? "..." : `${(snapshot?.sinceCycleStart.partyAudioMinutes || 0).toFixed(1)} min`
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white/[0.04] border border-white/5 px-2.5 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 text-pink-300 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3 h-3" }), " Live Video"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-white font-bold mt-0.5",
										children: loading ? "..." : `${(snapshot?.sinceCycleStart.liveVideoMinutes || 0).toFixed(1)} min`
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-[#111122] border border-emerald-500/25 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold uppercase tracking-wider text-emerald-300",
									children: "This Month Total"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-mono text-white/45",
									children: (snapshot?.monthStartKey || getMonthStartDateKey()).slice(0, 7)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-2xl font-black text-white",
								children: loading ? "..." : formatMinutesLabel(snapshot?.thisMonth.totalMinutes || 0)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid grid-cols-2 gap-2 text-[11px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white/[0.04] border border-white/5 px-2.5 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 text-cyan-300 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { className: "w-3 h-3" }), " Agora RTC"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-white font-bold mt-0.5",
										children: loading ? "..." : `${(snapshot?.thisMonth.totalAgoraMinutes || 0).toFixed(1)} min`
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white/[0.04] border border-white/5 px-2.5 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 text-orange-300 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: "w-3 h-3" }), " Cloudflare"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-white font-bold mt-0.5",
										children: loading ? "..." : `${(snapshot?.thisMonth.totalCloudflareMinutes || 0).toFixed(1)} min`
									})]
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-[#10101D] border border-white/10 p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-extrabold text-white flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-cyan-300" }), "Date-Range Usage Statement Search"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-white/55 mt-0.5",
							children: "Search any custom start & end date to inspect Party Audio, Live Video, Agora, and Cloudflare SFU minutes"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								{
									id: "today",
									label: "Today"
								},
								{
									id: "since_19th",
									label: "Since 19th"
								},
								{
									id: "this_month",
									label: "This Month"
								},
								{
									id: "last_30_days",
									label: "Last 30 Days"
								}
							].map((btn) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => handleApplyPreset(btn.id),
								className: `px-3 py-1.5 rounded-xl text-[11px] font-bold border transition ${activePreset === btn.id ? "bg-cyan-500/25 border-cyan-400/50 text-cyan-100" : "bg-white/5 border-white/10 text-white/65 hover:text-white hover:bg-white/10"}`,
								children: btn.label
							}, btn.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3 items-end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-white/65 mb-1",
								children: "From Date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: fromDate,
								max: todayKey,
								onChange: (e) => {
									setFromDate(e.target.value);
									setActivePreset("custom");
								},
								className: "w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-cyan-400"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-bold text-white/65 mb-1",
								children: "To Date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: toDate,
								max: todayKey,
								onChange: (e) => {
									setToDate(e.target.value);
									setActivePreset("custom");
								},
								className: "w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-cyan-400"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void runRangeSearch(fromDate, toDate, "custom"),
								disabled: searching || !fromDate || !toDate,
								className: "w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:brightness-110 text-xs font-extrabold text-white flex items-center justify-center gap-2 transition disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5" }), searching ? "Loading Statement..." : "Search Statement"]
							})
						]
					}),
					statement && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white/[0.04] border border-white/10 p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] font-bold uppercase text-white/55",
											children: "Grand Total"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-base font-black text-white mt-1",
											children: [statement.totalMinutes.toLocaleString(void 0, { maximumFractionDigits: 2 }), " min"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] text-white/45 mt-0.5",
											children: [
												statement.daysWithActivity,
												" active day",
												statement.daysWithActivity === 1 ? "" : "s"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-violet-500/10 border border-violet-400/25 p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] font-bold uppercase text-violet-300 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3 h-3" }), " Party Audio"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-base font-black text-white mt-1",
											children: [statement.partyAudioMinutes.toLocaleString(void 0, { maximumFractionDigits: 2 }), " min"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] text-violet-200/70 mt-0.5",
											children: [
												"A ",
												statement.partyAgoraMinutes.toFixed(1),
												" • CF ",
												statement.partyCloudflareMinutes.toFixed(1),
												" • WebRTC",
												" ",
												statement.partyBuiltinWebrtcMinutes.toFixed(1)
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-pink-500/10 border border-pink-400/25 p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] font-bold uppercase text-pink-300 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3 h-3" }), " Live Video"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-base font-black text-white mt-1",
											children: [statement.liveVideoMinutes.toLocaleString(void 0, { maximumFractionDigits: 2 }), " min"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] text-pink-200/70 mt-0.5",
											children: [
												"A ",
												statement.liveAgoraMinutes.toFixed(1),
												" • CF ",
												statement.liveCloudflareMinutes.toFixed(1),
												" • WebRTC",
												" ",
												statement.liveBuiltinWebrtcMinutes.toFixed(1)
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-cyan-500/10 border border-cyan-400/25 p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] font-bold uppercase text-cyan-300 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { className: "w-3 h-3" }), " Agora Total"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-base font-black text-white mt-1",
											children: [statement.totalAgoraMinutes.toLocaleString(void 0, { maximumFractionDigits: 2 }), " min"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] text-cyan-200/70 mt-0.5",
											children: [agoraPct, "% of total"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-orange-500/10 border border-orange-400/25 p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] font-bold uppercase text-orange-300 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: "w-3 h-3" }), " Cloudflare SFU"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-base font-black text-white mt-1",
											children: [statement.totalCloudflareMinutes.toLocaleString(void 0, { maximumFractionDigits: 2 }), " min"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] text-orange-200/70 mt-0.5",
											children: [cloudflarePct, "% of total"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-emerald-500/10 border border-emerald-400/25 p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] font-bold uppercase text-emerald-300 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-3 h-3" }), " Built-in WebRTC"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-base font-black text-white mt-1",
											children: [statement.totalBuiltinWebrtcMinutes.toLocaleString(void 0, { maximumFractionDigits: 2 }), " min"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] text-emerald-200/70 mt-0.5",
											children: [builtinPct, "% (Zero Cost)"]
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-black/30 border border-white/10 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 text-[11px] mb-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-cyan-300",
										children: [
											"Agora RTC: ",
											statement.totalAgoraMinutes.toFixed(1),
											" min (",
											agoraPct,
											"%)"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-orange-300",
										children: [
											"Cloudflare SFU: ",
											statement.totalCloudflareMinutes.toFixed(1),
											" min (",
											cloudflarePct,
											"%)"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-emerald-300",
										children: [
											"Built-in WebRTC: ",
											statement.totalBuiltinWebrtcMinutes.toFixed(1),
											" min (",
											builtinPct,
											"%)"
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full h-2.5 rounded-full bg-white/10 overflow-hidden flex",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300",
										style: { width: `${agoraPct}%` }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-gradient-to-r from-orange-400 to-amber-500 transition-all duration-300",
										style: { width: `${cloudflarePct}%` }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-300",
										style: { width: `${builtinPct}%` }
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-white/10 overflow-hidden bg-black/25",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 border-b border-white/10 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-extrabold text-white flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-4 h-4 text-emerald-300" }),
									"Daily Statement (",
									statement?.fromDateKey || fromDate,
									" to ",
									statement?.toDateKey || toDate,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] text-white/50",
								children: [
									statement?.rows.length || 0,
									" recorded day",
									(statement?.rows.length || 0) === 1 ? "" : "s"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left border-collapse",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-white/10 bg-white/[0.03] text-[10px] font-bold uppercase tracking-wider text-white/55",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Party Audio"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Live Video"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Agora RTC"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Cloudflare SFU"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Built-in WebRTC"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-right",
											children: "Total Minutes"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-white/5 text-xs",
									children: !statement || statement.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										colSpan: 7,
										className: "py-8 px-4 text-center text-white/45",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 mx-auto mb-1.5 text-white/30" }), "No RTC minutes recorded in this date range yet. Active Party Room & Live Stream minutes automatically accumulate every 60 seconds across Agora, Cloudflare SFU & Built-in WebRTC."]
									}) }) : statement.rows.map((row) => {
										const rowAgora = row.partyAgoraMinutes + row.liveAgoraMinutes;
										const rowCf = row.partyCloudflareMinutes + row.liveCloudflareMinutes;
										const rowBuiltin = row.partyBuiltinWebrtcMinutes + row.liveBuiltinWebrtcMinutes;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-white/[0.03] transition",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 font-mono font-bold text-white whitespace-nowrap",
													children: [row.dateKey, row.dateKey === todayKey && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "ml-1.5 px-1.5 py-0.5 rounded bg-cyan-500/20 text-[9px] text-cyan-300 font-sans",
														children: "TODAY"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-bold text-violet-200",
														children: [row.partyAudioMinutes.toFixed(2), " min"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-[10px] text-white/45",
														children: [
															"A: ",
															row.partyAgoraMinutes.toFixed(1),
															" | CF: ",
															row.partyCloudflareMinutes.toFixed(1),
															" | W:",
															" ",
															row.partyBuiltinWebrtcMinutes.toFixed(1)
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-bold text-pink-200",
														children: [row.liveVideoMinutes.toFixed(2), " min"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-[10px] text-white/45",
														children: [
															"A: ",
															row.liveAgoraMinutes.toFixed(1),
															" | CF: ",
															row.liveCloudflareMinutes.toFixed(1),
															" | W:",
															" ",
															row.liveBuiltinWebrtcMinutes.toFixed(1)
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 font-semibold text-cyan-300 whitespace-nowrap",
													children: [rowAgora.toFixed(2), " min"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 font-semibold text-orange-300 whitespace-nowrap",
													children: [rowCf.toFixed(2), " min"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 font-semibold text-emerald-300 whitespace-nowrap",
													children: [rowBuiltin.toFixed(2), " min"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 text-right font-black text-white whitespace-nowrap",
													children: [row.totalMinutes.toFixed(2), " min"]
												})
											]
										}, row.dateKey);
									})
								})]
							})
						})]
					})
				]
			})
		]
	});
};
// src/services/factoryResetService.ts
/**
* STRICT SINGLE-OPERATOR MASTER ACCESS ALLOWLIST FOR "SET TO ZERO" FACTORY RESET.
* ONLY `saifkhokhar657@gmail.com` (verified Firebase Auth account) is permitted to view
* or execute the app-wide Set to Zero reset.
* Enforced simultaneously in:
*   1. Frontend UI navigation & module visibility (SuperAdminScreen.tsx + FactoryResetModule.tsx)
*   2. Client-side execution preflight check (verifyFactoryResetMasterOperator())
*   3. Firestore Security Rules (isFactoryResetMasterAdmin() in /firestore.rules)
*/
var FACTORY_RESET_MASTER_EMAIL = "saifkhokhar657@gmail.com";
function isFactoryResetMasterEmail(email) {
	return String(email || "").trim().toLowerCase() === FACTORY_RESET_MASTER_EMAIL;
}
function assertMasterOperator() {
	const user = auth.currentUser;
	if (!user || !user.email) throw new Error("Authentication required. Please sign in with the authorized master account.");
	const normalized = user.email.trim().toLowerCase();
	if (normalized !== "saifkhokhar657@gmail.com") throw new Error("Access denied. Set to Zero is strictly restricted to the authorized master admin.");
	if (!user.emailVerified) throw new Error("Verified email required to execute Set to Zero.");
	return {
		uid: user.uid,
		email: normalized
	};
}
function getMonthKeyForOffset(monthOffset) {
	const now = /* @__PURE__ */ new Date();
	const target = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + monthOffset, 1));
	return `${target.getUTCFullYear()}-${String(target.getUTCMonth() + 1).padStart(2, "0")}`;
}
/**
* Resets ALL users' wallets (gifting coins, earnings diamonds, held diamonds, store coins/items),
* levels/XP, VIP, Super VIP, badges, badgeStats, active leaderboards, and (optionally) Coin Store
* agency balances to ZERO while strictly preserving every user's profile identity (name, username,
* uniqueId, email, avatar, bio, gender, DOB, follow graph, and authentication account).
*/
async function executeAppSetToZero(options = {}, onProgress) {
	const operator = assertMasterOperator();
	const resetAgencyCoinStores = options.resetAgencyCoinStores !== false;
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nowMs = Date.now();
	const reason = String(options.reason || "Full Economy & Progression Reset to Zero").trim().slice(0, 300);
	let usersReset = 0;
	let badgeStatsReset = 0;
	let leaderboardsCleared = 0;
	let agenciesReset = 0;
	onProgress?.({
		phase: "verifying",
		message: "Verifying master administrator authorization...",
		usersReset: 0,
		badgeStatsReset: 0,
		leaderboardsCleared: 0,
		agenciesReset: 0,
		percent: 5
	});
	const userIds = [];
	let lastUserDoc = null;
	const PAGE_SIZE = 200;
	while (true) {
		const usersQuery = lastUserDoc ? query(collection(db, "users"), orderBy("__name__"), startAfter(lastUserDoc), limit(PAGE_SIZE)) : query(collection(db, "users"), orderBy("__name__"), limit(PAGE_SIZE));
		const snap = await getDocs(usersQuery);
		if (snap.empty) break;
		const batch = writeBatch(db);
		for (const userDoc of snap.docs) {
			userIds.push(userDoc.id);
			batch.set(userDoc.ref, {
				coins: 0,
				diamonds: 0,
				heldDiamonds: 0,
				storeCoins: 0,
				earningsBalance: 0,
				level: 0,
				xp: 0,
				totalXp: 0,
				totalCoinsSpent: 0,
				nextLevelXp: 1e3,
				wealthLevel: 0,
				charmLevel: 0,
				vipTier: 0,
				vipLevel: 0,
				svipTier: 0,
				svipLevel: 0,
				isVip: false,
				isSvip: false,
				vipExpiresAt: null,
				svipExpiresAt: null,
				vipFrame: "",
				entranceAnimation: "",
				chatBubble: "",
				activeFrame: "",
				activeHonorTitle: "",
				ownedItems: [],
				ownedItemIds: [],
				equippedBadgeIds: [],
				badges: [],
				updatedAt: nowIso,
				lastFactoryResetAt: nowIso
			}, { merge: true });
		}
		await batch.commit();
		usersReset += snap.docs.length;
		lastUserDoc = snap.docs[snap.docs.length - 1];
		onProgress?.({
			phase: "users",
			message: `Resetting user wallets, levels, VIP/SVIP & store items (${usersReset} accounts)...`,
			usersReset,
			badgeStatsReset,
			leaderboardsCleared,
			agenciesReset,
			percent: Math.min(48, 10 + Math.round(usersReset / Math.max(usersReset + 50, 100) * 38))
		});
		if (snap.docs.length < PAGE_SIZE) break;
	}
	const BADGE_BATCH_SIZE = 200;
	for (let i = 0; i < userIds.length; i += BADGE_BATCH_SIZE) {
		const chunk = userIds.slice(i, i + BADGE_BATCH_SIZE);
		const batch = writeBatch(db);
		for (const uid of chunk) {
			const badgeStatsRef = doc(db, "users", uid, "badgeStats", "summary");
			batch.set(badgeStatsRef, {
				uid,
				totalGiftCoinsSent: 0,
				totalGiftsSentCount: 0,
				totalGiftCoinsReceived: 0,
				totalDiamondsEarned: 0,
				totalActiveMinutes: 0,
				partyRoomMinutes: 0,
				liveStreamMinutes: 0,
				longestPartySessionMinutes: 0,
				bestLeaderboardRank: 0,
				checkInDaysCount: 0,
				maxDailyStreak: 0,
				postsCreatedCount: 0,
				equippedBadgeIds: [],
				earnedBadges: {},
				updatedAt: nowIso,
				updatedAtMs: nowMs
			}, { merge: false });
		}
		await batch.commit();
		badgeStatsReset += chunk.length;
		onProgress?.({
			phase: "badges",
			message: `Resetting user badge progress & unlocked badges (${badgeStatsReset}/${userIds.length})...`,
			usersReset,
			badgeStatsReset,
			leaderboardsCleared,
			agenciesReset,
			percent: Math.min(72, 50 + Math.round(badgeStatsReset / Math.max(1, userIds.length) * 22))
		});
	}
	const localNow = /* @__PURE__ */ new Date();
	const localMonthKey = `${localNow.getFullYear()}-${String(localNow.getMonth() + 1).padStart(2, "0")}`;
	const baseMonthKeys = [
		getMonthKeyForOffset(0),
		getMonthKeyForOffset(-1),
		getMonthKeyForOffset(-2),
		localMonthKey
	];
	const monthKeysToClear = Array.from(/* @__PURE__ */ new Set([...baseMonthKeys, ...baseMonthKeys.map((k) => toLeaderboardStorageMonthKey(k))]));
	for (const monthKey of monthKeysToClear) {
		let lastLbDoc = null;
		while (true) {
			const lbCol = collection(db, "leaderboardMonths", monthKey, "entries");
			const lbQuery = lastLbDoc ? query(lbCol, orderBy("__name__"), startAfter(lastLbDoc), limit(250)) : query(lbCol, orderBy("__name__"), limit(250));
			const snap = await getDocs(lbQuery);
			if (snap.empty) break;
			const batch = writeBatch(db);
			for (const entryDoc of snap.docs) batch.delete(entryDoc.ref);
			await batch.commit();
			leaderboardsCleared += snap.docs.length;
			lastLbDoc = snap.docs[snap.docs.length - 1];
			onProgress?.({
				phase: "leaderboards",
				message: `Clearing global rankings (${leaderboardsCleared} entries cleared)...`,
				usersReset,
				badgeStatsReset,
				leaderboardsCleared,
				agenciesReset,
				percent: 82
			});
			if (snap.docs.length < 250) break;
		}
	}
	try {
		const [partySnap, liveSnap] = await Promise.all([getDocs(query(collection(db, "partyRooms"), limit(150))), getDocs(query(collection(db, "liveStreams"), limit(150)))]);
		if (!partySnap.empty) {
			const partyBatch = writeBatch(db);
			for (const pDoc of partySnap.docs) {
				const d = pDoc.data();
				const zeroedSeats = Array.isArray(d.seats) ? d.seats.map((s) => ({
					...s,
					receivedCoins: 0
				})) : void 0;
				partyBatch.set(pDoc.ref, {
					totalGiftCoins: 0,
					participantGiftCoins: {},
					...zeroedSeats ? { seats: zeroedSeats } : {},
					updatedAt: nowIso
				}, { merge: true });
			}
			await partyBatch.commit();
		}
		if (!liveSnap.empty) {
			const liveBatch = writeBatch(db);
			for (const lDoc of liveSnap.docs) liveBatch.set(lDoc.ref, {
				totalGiftCoins: 0,
				updatedAt: nowIso
			}, { merge: true });
			await liveBatch.commit();
		}
	} catch (err) {
		console.warn("Active room/stream gift total reset warning:", err);
	}
	if (resetAgencyCoinStores) {
		let lastAgencyDoc = null;
		while (true) {
			const agencyQuery = lastAgencyDoc ? query(collection(db, "agencies"), orderBy("__name__"), startAfter(lastAgencyDoc), limit(200)) : query(collection(db, "agencies"), orderBy("__name__"), limit(200));
			const snap = await getDocs(agencyQuery);
			if (snap.empty) break;
			const batch = writeBatch(db);
			for (const agencyDoc of snap.docs) batch.set(agencyDoc.ref, {
				agencyBalance: 0,
				coinBalance: 0,
				coins: 0,
				coinStock: 0,
				stock: 0,
				updatedAt: nowIso
			}, { merge: true });
			await batch.commit();
			agenciesReset += snap.docs.length;
			lastAgencyDoc = snap.docs[snap.docs.length - 1];
			onProgress?.({
				phase: "agencies",
				message: `Resetting coin store / agency stock balances (${agenciesReset} stores)...`,
				usersReset,
				badgeStatsReset,
				leaderboardsCleared,
				agenciesReset,
				percent: 92
			});
			if (snap.docs.length < 200) break;
		}
	}
	const logId = `reset_${nowMs}_${Math.random().toString(36).slice(2, 8)}`;
	onProgress?.({
		phase: "audit_log",
		message: "Recording factory reset audit trail...",
		usersReset,
		badgeStatsReset,
		leaderboardsCleared,
		agenciesReset,
		percent: 96
	});
	await setDoc(doc(db, "factoryResetLogs", logId), {
		id: logId,
		operatorUid: operator.uid,
		operatorEmail: operator.email,
		reason,
		usersReset,
		badgeStatsReset,
		leaderboardsCleared,
		agenciesReset,
		status: "completed",
		createdAt: nowIso,
		createdAtMs: nowMs
	});
	try {
		if (typeof localStorage !== "undefined") {
			const keysToRemove = [];
			for (let i = 0; i < localStorage.length; i += 1) {
				const k = localStorage.key(i);
				if (k && (k.startsWith("alphamate_leaderboard_") || k.startsWith("alphamate_badge_"))) keysToRemove.push(k);
			}
			keysToRemove.forEach((k) => localStorage.removeItem(k));
		}
	} catch {}
	onProgress?.({
		phase: "completed",
		message: `Set to Zero completed successfully across ${usersReset} user accounts.`,
		usersReset,
		badgeStatsReset,
		leaderboardsCleared,
		agenciesReset,
		percent: 100
	});
	return {
		success: true,
		logId,
		executedAt: nowIso,
		operatorEmail: operator.email,
		usersReset,
		badgeStatsReset,
		leaderboardsCleared,
		agenciesReset,
		preservedFields: [
			"Display Name",
			"Username & Unique ID",
			"Bio & Profile Details",
			"Avatar & Cover Image",
			"Email & Login Credentials",
			"Follow Graph & Account Status"
		]
	};
}
async function fetchFactoryResetLogs(maxLogs = 15) {
	assertMasterOperator();
	const q = query(collection(db, "factoryResetLogs"), orderBy("createdAtMs", "desc"), limit(Math.max(1, Math.min(50, maxLogs))));
	return (await getDocs(q)).docs.map((d) => {
		const data = d.data();
		return {
			id: String(data.id || d.id),
			operatorUid: String(data.operatorUid || ""),
			operatorEmail: String(data.operatorEmail || ""),
			reason: String(data.reason || ""),
			usersReset: Math.max(0, Number(data.usersReset || 0)),
			badgeStatsReset: Math.max(0, Number(data.badgeStatsReset || 0)),
			leaderboardsCleared: Math.max(0, Number(data.leaderboardsCleared || 0)),
			agenciesReset: Math.max(0, Number(data.agenciesReset || 0)),
			status: data.status === "partial_error" ? "partial_error" : "completed",
			createdAt: String(data.createdAt || ""),
			createdAtMs: Math.max(0, Number(data.createdAtMs || 0))
		};
	});
}
// src/components/superadmin/FactoryResetModule.tsx
var FactoryResetModule = ({ verifiedEmail, onToast }) => {
	const activeAuthEmail = auth.currentUser?.email || verifiedEmail;
	const isAuthorizedMaster = isFactoryResetMasterEmail(verifiedEmail) && isFactoryResetMasterEmail(activeAuthEmail) && Boolean(auth.currentUser?.emailVerified);
	const [resetAgencyCoinStores, setResetAgencyCoinStores] = (0, import_react.useState)(true);
	const [reason, setReason] = (0, import_react.useState)("Official App Economy & Progression Reset to Zero");
	const [showConfirmModal, setShowConfirmModal] = (0, import_react.useState)(false);
	const [confirmInput, setConfirmInput] = (0, import_react.useState)("");
	const [ackChecked, setAckChecked] = (0, import_react.useState)(false);
	const [running, setRunning] = (0, import_react.useState)(false);
	const [progress, setProgress] = (0, import_react.useState)(null);
	const [lastResult, setLastResult] = (0, import_react.useState)(null);
	const [logs, setLogs] = (0, import_react.useState)([]);
	const [loadingLogs, setLoadingLogs] = (0, import_react.useState)(false);
	const loadLogs = (0, import_react.useCallback)(async () => {
		if (!isAuthorizedMaster) return;
		setLoadingLogs(true);
		try {
			const items = await fetchFactoryResetLogs(12);
			setLogs(items);
		} catch {} finally {
			setLoadingLogs(false);
		}
	}, [isAuthorizedMaster]);
	(0, import_react.useEffect)(() => {
		loadLogs();
	}, [loadLogs]);
	if (!isAuthorizedMaster) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl bg-[#140C12] border border-red-500/35 p-6 text-center space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-12 h-12 mx-auto rounded-2xl bg-red-500/15 border border-red-400/35 flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-6 h-6 text-red-400" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-base font-extrabold text-white",
				children: "Restricted Master Control"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-white/65 max-w-md mx-auto",
				children: [
					"The ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "text-red-300",
						children: "Set to Zero"
					}),
					" factory reset console is strictly restricted to the verified master administrator account."
				]
			})
		]
	});
	const canConfirmExecute = !running && ackChecked && confirmInput.trim() === "SET TO ZERO";
	const handleExecuteReset = async () => {
		if (!canConfirmExecute) return;
		setRunning(true);
		setLastResult(null);
		try {
			const result = await executeAppSetToZero({
				resetAgencyCoinStores,
				reason
			}, (p) => setProgress(p));
			setLastResult(result);
			setShowConfirmModal(false);
			setConfirmInput("");
			setAckChecked(false);
			onToast(`Set to Zero completed: ${result.usersReset} users reset cleanly to 0.`, "success");
			await loadLogs();
		} catch (err) {
			onToast(err instanceof Error ? err.message : "Set to Zero failed.", "error");
		} finally {
			setRunning(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-3xl bg-gradient-to-br from-[#230E16] via-[#170C14] to-[#110D1B] border border-red-500/35 p-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-2xl bg-red-500/20 border border-red-400/40 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-6 h-6 text-red-300" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-black text-white",
								children: "Set to Zero — Factory Reset"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-lg bg-red-500/20 border border-red-400/35 text-[10px] font-bold text-red-200 uppercase",
								children: "Master Admin Only"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-white/65 mt-1",
							children: [
								"Authorized exclusively for verified master account:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-amber-300 font-mono",
									children: FACTORY_RESET_MASTER_EMAIL
								})
							]
						})] })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-red-950/25 border border-red-500/30 p-4 space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-xs font-extrabold uppercase tracking-wider text-red-300 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), "What Will Be Reset To ZERO (0)"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-1.5 text-xs text-white/80",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• Every user's Gifting Wallet Coins → ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "0" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• Every user's Earnings Wallet Diamonds & Held Diamonds → ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "0" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• Store Coins, Owned Store Items & Equipped Frames/Rides → ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cleared / 0" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• User Levels, XP & Total Coins Spent → ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "0" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• VIP & Super VIP (SVIP) Tiers & Expiry → ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "0 / Inactive" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• All User Badges & Badge Stats Progress → ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cleared / 0" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• Overall Global Ranking System (Hourly, Daily, Weekly & Monthly — Hosts & Gifters, Party & Live) → ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cleared / 0" })] }),
							resetAgencyCoinStores && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• Coin Store / Official Agency Coin Stock Balances → ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "0" })] })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-emerald-950/20 border border-emerald-500/30 p-4 space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-xs font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), "100% Preserved (Never Deleted)"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-1.5 text-xs text-white/80",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• User Display Names & Usernames" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"• Unique User IDs (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-emerald-200",
									children: "AM_..."
								}),
								") & Firebase Auth UIDs"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Bio, Profile Photos, Cover Images, Gender & DOB" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Registered Emails & Login Credentials" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Follower / Following Relationships" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• App Configuration, Gift Catalog & RTC Usage History" })
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-[#10101D] border border-white/10 p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-start gap-2.5 cursor-pointer select-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: resetAgencyCoinStores,
								onChange: (e) => setResetAgencyCoinStores(e.target.checked),
								disabled: running,
								className: "mt-0.5 rounded border-white/25 bg-black/40 text-red-500 focus:ring-red-500"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-white/80",
								children: [
									"Also reset all ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Coin Seller / Store Agency Stock Balances" }),
									" to 0",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[11px] text-white/45",
										children: "Ensures zero remaining coins in agency coin stores as well as personal user wallets."
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-bold text-white/65 mb-1",
							children: "Audit Reason (Logged in Factory Reset History)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: reason,
							maxLength: 250,
							disabled: running,
							onChange: (e) => setReason(e.target.value),
							placeholder: "Reason for resetting app economy & progression to zero",
							className: "w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-red-400"
						})] })]
					}),
					running && progress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4 space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-amber-200",
									children: progress.message
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono font-bold text-amber-300",
									children: [progress.percent, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-2 rounded-full bg-black/40 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400 transition-all duration-300",
									style: { width: `${progress.percent}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-white/70 pt-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Users: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-white",
										children: progress.usersReset
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Badge Stats: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-white",
										children: progress.badgeStatsReset
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Leaderboards: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-white",
										children: progress.leaderboardsCleared
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Coin Stores: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-white",
										children: progress.agenciesReset
									})] })
								]
							})
						]
					}),
					lastResult && !running && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-emerald-500/15 border border-emerald-400/35 p-4 flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-emerald-300 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-emerald-100 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-extrabold",
								children: "Set to Zero Completed Successfully"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-emerald-200/80",
								children: [
									"Reset ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: lastResult.usersReset }),
									" users,",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: lastResult.badgeStatsReset }),
									" badge records,",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: lastResult.leaderboardsCleared }),
									" leaderboard entries, and",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: lastResult.agenciesReset }),
									" coin stores to 0. All user profiles, names, unique IDs, and bios were safely preserved."
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-1 flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: running,
							onClick: () => {
								setConfirmInput("");
								setAckChecked(false);
								setShowConfirmModal(true);
							},
							className: "px-5 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-rose-700 hover:brightness-110 border border-red-400/40 text-xs font-black text-white flex items-center gap-2 shadow-lg shadow-red-900/30 transition disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4" }), running ? "Resetting App Data to Zero..." : "Open Set-to-Zero Confirmation"]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-[#10101D] border border-white/10 p-5 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-xs font-extrabold uppercase tracking-wider text-white/80 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-4 h-4 text-amber-300" }), "Factory Reset Audit Log"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] text-white/45",
						children: [
							logs.length,
							" record",
							logs.length === 1 ? "" : "s"
						]
					})]
				}), loadingLogs ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-white/50 py-3",
					children: "Loading reset history..."
				}) : logs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-white/45 py-3",
					children: "No Set-to-Zero factory resets have been executed yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: logs.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white/[0.03] border border-white/10 p-3 flex flex-wrap items-center justify-between gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-bold text-white",
							children: entry.reason || "Set to Zero Reset"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] text-white/50 mt-0.5",
							children: [
								"By ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-300 font-mono",
									children: entry.operatorEmail
								}),
								" •",
								" ",
								entry.createdAt ? new Date(entry.createdAt).toLocaleString() : ""
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-[11px] font-semibold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2 py-0.5 rounded-lg bg-red-500/15 text-red-200",
									children: [entry.usersReset, " Users"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2 py-0.5 rounded-lg bg-violet-500/15 text-violet-200",
									children: [entry.badgeStatsReset, " Badges"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-200",
									children: [entry.leaderboardsCleared, " LB"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-200",
									children: [entry.agenciesReset, " Stores"]
								})
							]
						})]
					}, entry.id))
				})]
			}),
			showConfirmModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-3xl bg-[#150E19] border border-red-500/45 p-5 space-y-4 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-2xl bg-red-500/20 border border-red-400/40 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-red-400" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-black text-white",
									children: "Confirm App-Wide Set to Zero"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-red-200/80",
									children: "This action cannot be undone"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: running,
								onClick: () => setShowConfirmModal(false),
								className: "p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-red-500/10 border border-red-400/25 p-3 text-xs text-red-100 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"All users' ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "wallets, earnings diamonds, store coins/items, levels, VIP, Super VIP, badges, and leaderboards" }),
								" will be reset to ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "0" }),
								"."
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-emerald-200",
								children: "Usernames, Unique IDs, names, avatars, bios, and accounts will remain untouched."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-start gap-2 cursor-pointer text-xs text-white/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: ackChecked,
								disabled: running,
								onChange: (e) => setAckChecked(e.target.checked),
								className: "mt-0.5 rounded border-white/30 bg-black/40 text-red-500"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"I confirm that I am authorized as ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "saifkhokhar657@gmail.com" }),
								" and want to reset all app coins, levels, VIP/SVIP, and badges to zero."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-[11px] font-bold text-white/70 mb-1",
							children: [
								"Type ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-red-300",
									children: "SET TO ZERO"
								}),
								" to confirm:"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: confirmInput,
							disabled: running,
							onChange: (e) => setConfirmInput(e.target.value),
							placeholder: "SET TO ZERO",
							className: "w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-red-400/35 text-xs font-mono text-white focus:outline-none focus:border-red-400"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: running,
								onClick: () => setShowConfirmModal(false),
								className: "px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white/75",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: !canConfirmExecute,
								onClick: () => void handleExecuteReset(),
								className: "px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-black text-white transition disabled:opacity-35",
								children: running ? "Resetting..." : "Execute Set to Zero"
							})]
						})
					]
				})
			})
		]
	});
};
// src/components/superadmin/KycManagementModule.tsx
function formatDateTime$1(iso, ms) {
	const value = iso ? new Date(iso) : ms ? new Date(ms) : null;
	if (!value || Number.isNaN(value.getTime())) return "—";
	return value.toLocaleString(void 0, {
		year: "numeric",
		month: "short",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function isWithinDateRange$1(ms, fromDate, toDate) {
	if (!fromDate && !toDate) return true;
	if (!ms) return false;
	if (fromDate) {
		if (ms < (/* @__PURE__ */ new Date(`${fromDate}T00:00:00`)).getTime()) return false;
	}
	if (toDate) {
		if (ms > (/* @__PURE__ */ new Date(`${toDate}T23:59:59.999`)).getTime()) return false;
	}
	return true;
}
var KycManagementModule = ({ kycRequests, onToast }) => {
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [fromDate, setFromDate] = (0, import_react.useState)("");
	const [toDate, setToDate] = (0, import_react.useState)("");
	const [selectedUid, setSelectedUid] = (0, import_react.useState)(null);
	const selectedKyc = (0, import_react.useMemo)(() => kycRequests.find((r) => r.userId === selectedUid) || null, [kycRequests, selectedUid]);
	const [frontDoc, setFrontDoc] = (0, import_react.useState)({
		url: null,
		loading: false,
		error: null
	});
	const [backDoc, setBackDoc] = (0, import_react.useState)({
		url: null,
		loading: false,
		error: null
	});
	const [selfieDoc, setSelfieDoc] = (0, import_react.useState)({
		url: null,
		loading: false,
		error: null
	});
	const [docReloadNonce, setDocReloadNonce] = (0, import_react.useState)(0);
	const [zoomedImage, setZoomedImage] = (0, import_react.useState)(null);
	const [reviewHistory, setReviewHistory] = (0, import_react.useState)([]);
	const [reasonText, setReasonText] = (0, import_react.useState)("");
	const [adminNotes, setAdminNotes] = (0, import_react.useState)("");
	const [pendingConfirmAction, setPendingConfirmAction] = (0, import_react.useState)(null);
	const [actionBusy, setActionBusy] = (0, import_react.useState)(false);
	const stats = (0, import_react.useMemo)(() => {
		let pending = 0;
		let approved = 0;
		let rejected = 0;
		let resubmission = 0;
		for (const r of kycRequests) if (r.status === "pending") pending += 1;
		else if (r.status === "approved") approved += 1;
		else if (r.status === "rejected") rejected += 1;
		else if (r.status === "resubmission_required") resubmission += 1;
		return {
			total: kycRequests.length,
			pending,
			approved,
			rejected,
			resubmission
		};
	}, [kycRequests]);
	const filteredRequests = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return kycRequests.filter((r) => {
			if (statusFilter !== "all" && r.status !== statusFilter) return false;
			if (!isWithinDateRange$1(r.submittedAtMs || r.updatedAtMs, fromDate, toDate)) return false;
			if (q) {
				if (!`${r.displayName || ""} ${r.username || ""} ${r.uniqueId || ""} ${r.userId || ""} ${r.fullLegalName || ""} ${r.maskedCnic || ""} ${r.cnicNumber || ""} ${r.email || ""} ${r.requestId || ""}`.toLowerCase().includes(q)) return false;
			}
			return true;
		});
	}, [
		kycRequests,
		searchQuery,
		statusFilter,
		fromDate,
		toDate
	]);
	(0, import_react.useEffect)(() => {
		if (!selectedKyc?.userId) {
			setReviewHistory([]);
			return;
		}
		const unsub = subscribeToKycReviewsForUser(selectedKyc.userId, setReviewHistory);
		return () => unsub();
	}, [selectedKyc?.userId]);
	(0, import_react.useEffect)(() => {
		if (!selectedKyc) {
			setFrontDoc({
				url: null,
				loading: false,
				error: null
			});
			setBackDoc({
				url: null,
				loading: false,
				error: null
			});
			setSelfieDoc({
				url: null,
				loading: false,
				error: null
			});
			return;
		}
		let cancelled = false;
		const createdBlobUrls = [];
		const loadOne = async (docKey, docType, setter) => {
			if (!docKey) {
				setter({
					url: null,
					loading: false,
					error: "Document missing"
				});
				return;
			}
			setter({
				url: null,
				loading: true,
				error: null
			});
			try {
				const imageUrl = await fetchPrivateKycDocumentObjectUrl(docKey, {
					userId: selectedKyc.userId,
					requestId: selectedKyc.requestId,
					docType
				});
				if (cancelled) {
					if (imageUrl.startsWith("blob:")) URL.revokeObjectURL(imageUrl);
					return;
				}
				if (imageUrl.startsWith("blob:")) createdBlobUrls.push(imageUrl);
				setter({
					url: imageUrl,
					loading: false,
					error: null
				});
			} catch (err) {
				if (!cancelled) setter({
					url: null,
					loading: false,
					error: err?.message || "Unable to load private document"
				});
			}
		};
		loadOne(selectedKyc.frontDocKey, "cnic_front", setFrontDoc);
		loadOne(selectedKyc.backDocKey, "cnic_back", setBackDoc);
		loadOne(selectedKyc.selfieDocKey, "selfie", setSelfieDoc);
		return () => {
			cancelled = true;
			createdBlobUrls.forEach((u) => {
				try {
					URL.revokeObjectURL(u);
				} catch {}
			});
		};
	}, [
		selectedKyc?.userId,
		selectedKyc?.requestId,
		selectedKyc?.frontDocKey,
		selectedKyc?.backDocKey,
		selectedKyc?.selfieDocKey,
		docReloadNonce
	]);
	const openReviewModal = (record) => {
		setSelectedUid(record.userId);
		setReasonText(record.rejectionReason || "");
		setAdminNotes(record.adminNotes || "");
		setPendingConfirmAction(null);
		setZoomedImage(null);
	};
	const closeReviewModal = () => {
		setSelectedUid(null);
		setPendingConfirmAction(null);
		setZoomedImage(null);
	};
	const requestActionConfirmation = (action) => {
		const trimmedReason = reasonText.trim();
		if ((action === "reject" || action === "resubmission_required" || action === "revoke") && trimmedReason.length < 4) {
			onToast("Please enter a clear reason (at least 4 characters) before continuing.", "error");
			return;
		}
		setPendingConfirmAction(action);
	};
	const executeConfirmedAction = async () => {
		if (!selectedKyc || !pendingConfirmAction) return;
		setActionBusy(true);
		try {
			await reviewKycRequestAsSuperAdmin({
				targetUid: selectedKyc.userId,
				action: pendingConfirmAction,
				reason: reasonText.trim(),
				adminNotes: adminNotes.trim()
			});
			onToast({
				approve: "KYC Approved · Official Verified Badge activated & withdrawals unlocked.",
				reject: "KYC Rejected · User notified with reason.",
				resubmission_required: "Resubmission Requested · User notified to upload clearer documents.",
				revoke: "KYC Revoked · Verified Badge removed & withdrawals disabled."
			}[pendingConfirmAction], "success");
			setPendingConfirmAction(null);
		} catch (err) {
			onToast(err?.message || "Unable to process KYC review action.", "error");
		} finally {
			setActionBusy(false);
		}
	};
	const actionMeta = {
		approve: {
			title: "Approve KYC Verification?",
			desc: "This immediately activates the Official Verified Badge on the user profile and unlocks withdrawal access.",
			buttonLabel: "Confirm Approve",
			tone: "bg-emerald-600 text-white"
		},
		reject: {
			title: "Reject KYC Verification?",
			desc: "The user will receive your rejection reason and can resubmit new documents.",
			buttonLabel: "Confirm Reject",
			tone: "bg-rose-600 text-white"
		},
		resubmission_required: {
			title: "Request Document Resubmission?",
			desc: "The user will be notified with your instructions and prompted to upload clear documents again.",
			buttonLabel: "Confirm Resubmission Request",
			tone: "bg-orange-500 text-slate-950"
		},
		revoke: {
			title: "Revoke Approved KYC?",
			desc: "This immediately removes the Official Verified Badge and blocks new withdrawals until the user completes KYC again.",
			buttonLabel: "Confirm Revoke",
			tone: "bg-red-600 text-white"
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 sm:grid-cols-5 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-400",
							children: "Total KYC"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xl font-bold text-white tabular-nums mt-0.5",
							children: stats.total
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-amber-500/25 rounded-2xl p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-amber-300",
							children: "Pending"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xl font-bold text-amber-400 tabular-nums mt-0.5",
							children: stats.pending
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-emerald-500/25 rounded-2xl p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-emerald-300",
							children: "Approved"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xl font-bold text-emerald-400 tabular-nums mt-0.5",
							children: stats.approved
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-rose-500/25 rounded-2xl p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-rose-300",
							children: "Rejected"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xl font-bold text-rose-400 tabular-nums mt-0.5",
							children: stats.rejected
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-orange-500/25 rounded-2xl p-3 col-span-2 sm:col-span-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-orange-300",
							children: "Resubmit Req."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xl font-bold text-orange-400 tabular-nums mt-0.5",
							children: stats.resubmission
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							placeholder: "Search username, user ID, legal name, CNIC...",
							className: "w-full h-11 pl-9 pr-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: statusFilter,
								onChange: (e) => setStatusFilter(e.target.value),
								className: "h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: "all",
										children: [
											"All Statuses (",
											stats.total,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: "pending",
										children: [
											"Pending (",
											stats.pending,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: "approved",
										children: [
											"Approved (",
											stats.approved,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: "resubmission_required",
										children: [
											"Resubmission Required (",
											stats.resubmission,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: "rejected",
										children: [
											"Rejected (",
											stats.rejected,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "not_verified",
										children: "Revoked / Not Verified"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									value: fromDate,
									onChange: (e) => setFromDate(e.target.value),
									"aria-label": "From date",
									className: "w-full h-10 pl-8 pr-2 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									value: toDate,
									onChange: (e) => setToDate(e.target.value),
									"aria-label": "To date",
									className: "w-full h-10 pl-8 pr-2 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
								})]
							})
						]
					}),
					(searchQuery || statusFilter !== "all" || fromDate || toDate) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] text-slate-400 tabular-nums",
							children: [
								"Showing ",
								filteredRequests.length,
								" of ",
								kycRequests.length,
								" records"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setSearchQuery("");
								setStatusFilter("all");
								setFromDate("");
								setToDate("");
							},
							className: "text-[11px] font-semibold text-amber-400 hover:underline",
							children: "Reset Filters"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5",
				children: [filteredRequests.map((req) => {
					const meta = getKycStatusMeta(req.status);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-11 h-11 rounded-xl bg-[#0B0E14] border border-white/10 overflow-hidden shrink-0 flex items-center justify-center",
										children: req.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: req.avatar,
											alt: req.displayName,
											className: "w-full h-full object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-5 h-5 text-slate-400" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold text-white truncate",
											children: req.fullLegalName || req.displayName || "Unnamed User"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-400 truncate",
											children: [
												"@",
												req.username || "user",
												" · ID: ",
												req.uniqueId || req.userId.slice(0, 8)
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-2.5 py-1 rounded-lg text-[10px] font-bold border shrink-0 ${meta.bgClass} ${meta.borderClass} ${meta.colorClass}`,
									children: meta.label
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2 text-xs bg-[#0B0E14] border border-white/[0.06] rounded-xl p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-slate-500 block",
									children: "Masked CNIC"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-slate-200 tabular-nums",
									children: req.maskedCnic || maskCnic(req.cnicNumber)
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-slate-500 block",
									children: "Submitted"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-200 tabular-nums",
									children: formatDateTime$1(req.submittedAt, req.submittedAtMs)
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] text-slate-400 truncate",
									children: [req.submissionCount && req.submissionCount > 1 ? `Attempt #${req.submissionCount}` : "First submission", req.reviewedByEmail ? ` · Reviewed by ${req.reviewedByEmail}` : ""]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openReviewModal(req),
									className: "h-10 px-4 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Review KYC"]
								})]
							})
						]
					}, req.userId);
				}), filteredRequests.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-8 h-8 text-slate-500 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-slate-300",
							children: "No KYC requests found"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Submitted user identity verifications will appear here in real time."
						})
					]
				})]
			}),
			selectedKyc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[140] bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-2xl max-h-[92vh] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-2xl flex flex-col overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shrink-0 px-4 py-3.5 border-b border-white/[0.08] flex items-center justify-between gap-3 bg-[#0B0E14]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-sm font-semibold text-white truncate",
									children: ["KYC Verification Review · ", selectedKyc.fullLegalName]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-400 truncate mt-0.5",
								children: [
									"@",
									selectedKyc.username || "user",
									" · UID: ",
									selectedKyc.userId
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: closeReviewModal,
							"aria-label": "Close review modal",
							className: "w-9 h-9 rounded-xl bg-white/[0.06] text-slate-300 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 overflow-y-auto p-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-slate-300",
											children: "Applicant Details"
										}), (() => {
											const m = getKycStatusMeta(selectedKyc.status);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-2.5 py-0.5 rounded-lg text-[10px] font-bold border ${m.bgClass} ${m.borderClass} ${m.colorClass}`,
												children: m.label
											});
										})()]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-3 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-slate-500 block",
												children: "Full Legal Name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-white font-medium",
												children: selectedKyc.fullLegalName || "—"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-slate-500 block",
												children: "CNIC Number"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-amber-300 font-semibold tabular-nums",
												children: selectedKyc.cnicNumber || selectedKyc.maskedCnic || "—"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-slate-500 block",
												children: "Account Email"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-200 break-all",
												children: selectedKyc.email || "—"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-slate-500 block",
												children: "Phone / City"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-200",
												children: [selectedKyc.phoneNumber, selectedKyc.city].filter(Boolean).join(" · ") || "—"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-slate-500 block",
												children: "Date of Birth"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-200 tabular-nums",
												children: selectedKyc.dateOfBirth || "—"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-slate-500 block",
												children: "Submitted At"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-200 tabular-nums",
												children: formatDateTime$1(selectedKyc.submittedAt, selectedKyc.submittedAtMs)
											})] })
										]
									}),
									selectedKyc.address && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs pt-2 border-t border-white/[0.06]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-slate-500 block",
											children: "Address"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-200",
											children: selectedKyc.address
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-semibold text-slate-300",
										children: "Private Identity Documents (Encrypted Session Fetch)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setDocReloadNonce((n) => n + 1),
										className: "text-[11px] text-amber-400 flex items-center gap-1 font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3 h-3" }), " Reload"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
									children: [
										{
											label: "CNIC Front",
											state: frontDoc
										},
										{
											label: "CNIC Back",
											state: backDoc
										},
										{
											label: "Live Selfie",
											state: selfieDoc
										}
									].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-[#0B0E14] border border-white/[0.08] rounded-xl overflow-hidden flex flex-col",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-2.5 py-2 border-b border-white/[0.06] flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-semibold text-slate-200",
												children: item.label
											}), item.state.url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setZoomedImage({
													label: item.label,
													url: item.state.url
												}),
												className: "text-[10px] text-amber-400 flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-3 h-3" }), " Zoom"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-40 flex items-center justify-center bg-black/50 p-2",
											children: item.state.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-slate-400 animate-pulse",
												children: "Loading secure image..."
											}) : item.state.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-center space-y-1 px-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileWarning, { className: "w-5 h-5 text-rose-400 mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-rose-300",
													children: item.state.error
												})]
											}) : item.state.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: item.state.url,
												alt: item.label,
												onClick: () => setZoomedImage({
													label: item.label,
													url: item.state.url
												}),
												className: "max-h-full max-w-full object-contain rounded cursor-zoom-in"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-slate-500",
												children: "Not uploaded"
											})
										})]
									}, item.label))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-semibold text-white",
										children: "Super Admin Verification Decision"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] text-slate-400 block",
											children: "User-Facing Reason (Required for Reject / Resubmission / Revoke)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 2,
											value: reasonText,
											onChange: (e) => setReasonText(e.target.value),
											placeholder: "e.g., CNIC front photo is blurry or corners are cropped. Please upload a clear photo.",
											className: "w-full px-3 py-2 rounded-xl bg-[#131822] border border-white/[0.1] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] text-slate-400 block",
											children: "Internal Admin Notes (Optional)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: adminNotes,
											onChange: (e) => setAdminNotes(e.target.value),
											placeholder: "Internal audit remark...",
											className: "w-full h-10 px-3 rounded-xl bg-[#131822] border border-white/[0.1] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1",
										children: [
											selectedKyc.status !== "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: actionBusy,
												onClick: () => requestActionConfirmation("approve"),
												className: "h-11 px-3 rounded-xl bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), "Approve"]
											}),
											selectedKyc.status !== "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: actionBusy,
												onClick: () => requestActionConfirmation("resubmission_required"),
												className: "h-11 px-3 rounded-xl bg-orange-500 text-slate-950 text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" }), "Resubmit"]
											}),
											selectedKyc.status !== "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: actionBusy,
												onClick: () => requestActionConfirmation("reject"),
												className: "h-11 px-3 rounded-xl bg-rose-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-4 h-4" }), "Reject"]
											}),
											selectedKyc.status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: actionBusy,
												onClick: () => requestActionConfirmation("revoke"),
												className: "h-11 px-3 rounded-xl bg-red-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 col-span-2 disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-4 h-4" }), "Revoke Verification"]
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-3.5 h-3.5 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-semibold text-slate-300",
										children: "KYC Review Audit Trail"
									})]
								}), reviewHistory.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-500",
									children: "No review events recorded yet."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: reviewHistory.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-xl bg-[#131822] border border-white/[0.06] text-[11px] space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-white uppercase",
													children: item.action.replace(/_/g, " ")
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-slate-400 tabular-nums",
													children: formatDateTime$1(item.createdAt, item.createdAtMs)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-slate-300",
												children: item.reason || "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10px] text-slate-500",
												children: [
													"Actor: ",
													item.actorEmail || item.actorUid,
													" (",
													item.actorRole,
													")"
												]
											})
										]
									}, item.id))
								})]
							})
						]
					})]
				})
			}),
			pendingConfirmAction && selectedKyc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[160] bg-black/80 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm bg-[#131822] border border-white/15 rounded-2xl p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-amber-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-semibold text-white",
									children: actionMeta[pendingConfirmAction].title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-300 leading-relaxed",
									children: actionMeta[pendingConfirmAction].desc
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-400 pt-1",
									children: [
										"User: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-white",
											children: selectedKyc.fullLegalName
										}),
										" (",
										selectedKyc.maskedCnic || maskCnic(selectedKyc.cnicNumber),
										")"
									]
								}),
								reasonText.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-lg p-2 mt-1",
									children: ["Reason: ", reasonText.trim()]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: actionBusy,
							onClick: () => setPendingConfirmAction(null),
							className: "h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: actionBusy,
							onClick: executeConfirmedAction,
							className: `h-11 px-4 rounded-xl text-xs font-semibold disabled:opacity-50 ${actionMeta[pendingConfirmAction].tone}`,
							children: actionBusy ? "Saving..." : actionMeta[pendingConfirmAction].buttonLabel
						})]
					})]
				})
			}),
			zoomedImage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onClick: () => setZoomedImage(null),
				className: "fixed inset-0 z-[170] bg-black/95 flex flex-col items-center justify-center p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-3xl flex items-center justify-between mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold text-white",
						children: zoomedImage.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setZoomedImage(null),
						className: "w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: zoomedImage.url,
					alt: zoomedImage.label,
					onClick: (e) => e.stopPropagation(),
					className: "max-h-[82vh] max-w-full object-contain rounded-xl border border-white/15"
				})]
			})
		]
	});
};
// src/components/superadmin/WithdrawalManagementModule.tsx
function formatDateTime(iso, ms) {
	const value = iso ? new Date(iso) : ms ? new Date(ms) : null;
	if (!value || Number.isNaN(value.getTime())) return "—";
	return value.toLocaleString(void 0, {
		year: "numeric",
		month: "short",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function isWithinDateRange(ms, fromDate, toDate) {
	if (!fromDate && !toDate) return true;
	if (!ms) return false;
	if (fromDate) {
		if (ms < (/* @__PURE__ */ new Date(`${fromDate}T00:00:00`)).getTime()) return false;
	}
	if (toDate) {
		if (ms > (/* @__PURE__ */ new Date(`${toDate}T23:59:59.999`)).getTime()) return false;
	}
	return true;
}
var WithdrawalManagementModule = ({ withdrawals, payments, auditLogs, onToast }) => {
	const [subTab, setSubTab] = (0, import_react.useState)("requests");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [methodFilter, setMethodFilter] = (0, import_react.useState)("all");
	const [fromDate, setFromDate] = (0, import_react.useState)("");
	const [toDate, setToDate] = (0, import_react.useState)("");
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const selectedReq = (0, import_react.useMemo)(() => withdrawals.find((w) => w.id === selectedId) || null, [withdrawals, selectedId]);
	const [paymentRefInput, setPaymentRefInput] = (0, import_react.useState)("");
	const [reasonInput, setReasonInput] = (0, import_react.useState)("");
	const [adminNotesInput, setAdminNotesInput] = (0, import_react.useState)("");
	const [pendingAction, setPendingAction] = (0, import_react.useState)(null);
	const [actionBusy, setActionBusy] = (0, import_react.useState)(false);
	const [copiedKey, setCopiedKey] = (0, import_react.useState)(null);
	const analytics = (0, import_react.useMemo)(() => {
		let pendingCount = 0;
		let approvedCount = 0;
		let processingCount = 0;
		let paidCount = 0;
		let rejectedCount = 0;
		let failedCount = 0;
		let cancelledCount = 0;
		let totalRequestedPkr = 0;
		let totalRequestedDiamonds = 0;
		let totalPendingPkr = 0;
		let totalPendingDiamonds = 0;
		let totalPaidPkr = 0;
		let totalPaidDiamonds = 0;
		let totalRemainingReservedPkr = 0;
		let totalRemainingReservedDiamonds = 0;
		for (const w of withdrawals) {
			const pkr = Number(w.amountPkr || 0);
			const dia = Number(w.amountDiamonds || 0);
			if (w.status !== "cancelled") {
				totalRequestedPkr += pkr;
				totalRequestedDiamonds += dia;
			}
			switch (w.status) {
				case "pending":
					pendingCount += 1;
					totalPendingPkr += pkr;
					totalPendingDiamonds += dia;
					totalRemainingReservedPkr += pkr;
					totalRemainingReservedDiamonds += dia;
					break;
				case "approved":
					approvedCount += 1;
					totalRemainingReservedPkr += pkr;
					totalRemainingReservedDiamonds += dia;
					break;
				case "processing":
					processingCount += 1;
					totalRemainingReservedPkr += pkr;
					totalRemainingReservedDiamonds += dia;
					break;
				case "paid":
					paidCount += 1;
					totalPaidPkr += pkr;
					totalPaidDiamonds += dia;
					break;
				case "rejected":
					rejectedCount += 1;
					break;
				case "failed":
					failedCount += 1;
					break;
				case "cancelled": cancelledCount += 1;
			}
		}
		return {
			totalCount: withdrawals.length,
			pendingCount,
			approvedCount,
			processingCount,
			paidCount,
			rejectedCount,
			failedCount,
			cancelledCount,
			totalRequestedPkr,
			totalRequestedDiamonds,
			totalPendingPkr,
			totalPendingDiamonds,
			totalPaidPkr,
			totalPaidDiamonds,
			totalRemainingReservedPkr,
			totalRemainingReservedDiamonds
		};
	}, [withdrawals]);
	const filteredWithdrawals = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return withdrawals.filter((w) => {
			if (statusFilter !== "all" && w.status !== statusFilter) return false;
			if (methodFilter !== "all" && w.paymentMethod !== methodFilter) return false;
			if (!isWithinDateRange(w.createdAtMs, fromDate, toDate)) return false;
			if (q) {
				if (!`${w.id} ${w.displayName || ""} ${w.username || ""} ${w.uniqueId || ""} ${w.userId} ${w.accountTitle || ""} ${w.maskedAccountNumber || ""} ${w.accountNumber || ""} ${w.paymentReference || ""}`.toLowerCase().includes(q)) return false;
			}
			return true;
		});
	}, [
		withdrawals,
		searchQuery,
		statusFilter,
		methodFilter,
		fromDate,
		toDate
	]);
	const userSummaries = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const w of withdrawals) {
			const existing = map.get(w.userId) || {
				userId: w.userId,
				displayName: w.displayName || "User",
				username: w.username || "",
				uniqueId: w.uniqueId || "",
				requestCount: 0,
				paidCount: 0,
				paidPkr: 0,
				reservedPkr: 0,
				rejectedCount: 0,
				lastRequestMs: 0
			};
			existing.requestCount += 1;
			existing.lastRequestMs = Math.max(existing.lastRequestMs, w.createdAtMs || 0);
			if (w.status === "paid") {
				existing.paidCount += 1;
				existing.paidPkr += Number(w.amountPkr || 0);
			} else if (w.status === "pending" || w.status === "approved" || w.status === "processing") existing.reservedPkr += Number(w.amountPkr || 0);
			else if (w.status === "rejected" || w.status === "failed") existing.rejectedCount += 1;
			map.set(w.userId, existing);
		}
		const q = searchQuery.trim().toLowerCase();
		return Array.from(map.values()).filter((u) => {
			if (!q) return true;
			return `${u.displayName} ${u.username} ${u.uniqueId} ${u.userId}`.toLowerCase().includes(q);
		}).sort((a, b) => b.paidPkr + b.reservedPkr - (a.paidPkr + a.reservedPkr));
	}, [withdrawals, searchQuery]);
	const selectedRequestLogs = (0, import_react.useMemo)(() => {
		if (!selectedReq) return [];
		return auditLogs.filter((l) => l.requestId === selectedReq.id);
	}, [auditLogs, selectedReq]);
	const openModal = (req) => {
		setSelectedId(req.id);
		setPaymentRefInput(req.paymentReference || "");
		setReasonInput(req.rejectionReason || req.failureReason || "");
		setAdminNotesInput(req.adminNotes || "");
		setPendingAction(null);
	};
	const closeModal = () => {
		setSelectedId(null);
		setPendingAction(null);
	};
	const copyValue = (key, value) => {
		navigator.clipboard?.writeText(value).catch(() => {});
		setCopiedKey(key);
		window.setTimeout(() => setCopiedKey((prev) => prev === key ? null : prev), 1800);
	};
	const requestActionConfirm = (action) => {
		if (action === "paid" && paymentRefInput.trim().length < 3) {
			onToast("Please enter the Payment Reference / Transaction ID before marking as PAID.", "error");
			return;
		}
		if ((action === "reject" || action === "failed") && reasonInput.trim().length < 4) {
			onToast("Please enter a clear reason (at least 4 characters) for rejecting or failing this payout.", "error");
			return;
		}
		setPendingAction(action);
	};
	const executeConfirmedAction = async () => {
		if (!selectedReq || !pendingAction) return;
		setActionBusy(true);
		try {
			await processWithdrawalActionAsSuperAdmin({
				requestId: selectedReq.id,
				action: pendingAction,
				reason: reasonInput.trim(),
				paymentReference: paymentRefInput.trim(),
				adminNotes: adminNotesInput.trim()
			});
			onToast({
				approve: "Withdrawal approved & user notified.",
				processing: "Withdrawal marked as Processing & user notified.",
				paid: "Withdrawal marked as PAID, payout recorded & user notified.",
				reject: "Withdrawal rejected & reserved balance atomically refunded to user wallet.",
				failed: "Withdrawal marked FAILED & reserved balance atomically refunded to user wallet."
			}[pendingAction], "success");
			setPendingAction(null);
		} catch (err) {
			onToast(err?.message || "Unable to update withdrawal status.", "error");
		} finally {
			setActionBusy(false);
		}
	};
	const isFinalized = selectedReq ? [
		"paid",
		"rejected",
		"failed",
		"cancelled"
	].includes(selectedReq.status) : true;
	const confirmCopy = {
		approve: {
			title: "Approve Withdrawal Request?",
			desc: "Marks this request as APPROVED and notifies the user. Reserved funds remain held until payout completes.",
			cta: "Confirm Approve",
			tone: "bg-sky-600 text-white"
		},
		processing: {
			title: "Mark Withdrawal as Processing?",
			desc: "Notifies the user that their payout transfer is currently being processed.",
			cta: "Mark Processing",
			tone: "bg-violet-600 text-white"
		},
		paid: {
			title: "Confirm Payout Completed (PAID)?",
			desc: "Permanently settles the reserved balance, records an immutable payout receipt, and sends the payment reference to the user.",
			cta: "Confirm PAID",
			tone: "bg-emerald-600 text-white"
		},
		reject: {
			title: "Reject Withdrawal & Refund Wallet?",
			desc: "Atomically returns the reserved Diamonds back to the user’s available earnings balance and sends your rejection reason.",
			cta: "Confirm Reject & Refund",
			tone: "bg-rose-600 text-white"
		},
		failed: {
			title: "Mark Payout Failed & Refund Wallet?",
			desc: "Atomically restores the reserved Diamonds back to the user’s available wallet and logs the payout failure.",
			cta: "Confirm Failed & Refund",
			tone: "bg-red-600 text-white"
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-400",
								children: "Total Withdrawal Volume"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg font-bold text-white tabular-nums mt-1",
								children: formatPkr(analytics.totalRequestedPkr)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-400 tabular-nums mt-0.5",
								children: [
									analytics.totalRequestedDiamonds.toLocaleString(),
									" 💎 · ",
									analytics.totalCount,
									" requests"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-emerald-500/25 rounded-2xl p-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-emerald-300",
								children: "Total Successfully Paid"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg font-bold text-emerald-400 tabular-nums mt-1",
								children: formatPkr(analytics.totalPaidPkr)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-400 tabular-nums mt-0.5",
								children: [
									analytics.totalPaidDiamonds.toLocaleString(),
									" 💎 · ",
									analytics.paidCount,
									" paid"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-amber-500/25 rounded-2xl p-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-amber-300",
								children: "Pending Review Amount"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg font-bold text-amber-400 tabular-nums mt-1",
								children: formatPkr(analytics.totalPendingPkr)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-400 tabular-nums mt-0.5",
								children: [
									analytics.totalPendingDiamonds.toLocaleString(),
									" 💎 · ",
									analytics.pendingCount,
									" pending"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-violet-500/25 rounded-2xl p-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-violet-300",
								children: "Total Reserved (Unsettled)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg font-bold text-violet-300 tabular-nums mt-1",
								children: formatPkr(analytics.totalRemainingReservedPkr)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-400 tabular-nums mt-0.5",
								children: [
									analytics.totalRemainingReservedDiamonds.toLocaleString(),
									" 💎 ·",
									" ",
									analytics.pendingCount + analytics.approvedCount + analytics.processingCount,
									" open"
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-center",
				children: [
					{
						label: "Pending",
						count: analytics.pendingCount,
						cls: "text-amber-400"
					},
					{
						label: "Approved",
						count: analytics.approvedCount,
						cls: "text-sky-400"
					},
					{
						label: "Processing",
						count: analytics.processingCount,
						cls: "text-violet-300"
					},
					{
						label: "Paid",
						count: analytics.paidCount,
						cls: "text-emerald-400"
					},
					{
						label: "Rejected",
						count: analytics.rejectedCount,
						cls: "text-rose-400"
					},
					{
						label: "Failed",
						count: analytics.failedCount,
						cls: "text-red-400"
					}
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.07] rounded-xl py-2 px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `text-sm font-bold tabular-nums ${item.cls}`,
						children: item.count
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] text-slate-400",
						children: item.label
					})]
				}, item.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-1.5 bg-[#131822] p-1 rounded-2xl border border-white/[0.08]",
				children: [
					{
						id: "requests",
						label: "Requests",
						icon: Banknote
					},
					{
						id: "users",
						label: "User History",
						icon: Users
					},
					{
						id: "audit",
						label: "Payout Audit",
						icon: History
					}
				].map((t) => {
					const Icon = t.icon;
					const active = subTab === t.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSubTab(t.id),
						className: `h-10 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition ${active ? "bg-amber-500 text-slate-950" : "text-slate-300 hover:bg-white/[0.04]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5" }), t.label]
					}, t.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: searchQuery,
						onChange: (e) => setSearchQuery(e.target.value),
						placeholder: "Search username, user ID, request ID, account, ref...",
						className: "w-full h-11 pl-9 pr-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
					})]
				}), subTab === "requests" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: statusFilter,
							onChange: (e) => setStatusFilter(e.target.value),
							className: "h-10 px-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "All Statuses"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "pending",
									children: "Pending"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "approved",
									children: "Approved"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "processing",
									children: "Processing"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "paid",
									children: "Paid"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "rejected",
									children: "Rejected"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "failed",
									children: "Failed"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "cancelled",
									children: "Cancelled"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: methodFilter,
							onChange: (e) => setMethodFilter(e.target.value),
							className: "h-10 px-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "All Methods"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "jazzcash",
									children: "JazzCash"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "easypaisa",
									children: "EasyPaisa"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "bank_transfer",
									children: "Bank Transfer"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: fromDate,
								onChange: (e) => setFromDate(e.target.value),
								"aria-label": "From date",
								className: "w-full h-10 pl-8 pr-2 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								value: toDate,
								onChange: (e) => setToDate(e.target.value),
								"aria-label": "To date",
								className: "w-full h-10 pl-8 pr-2 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
							})]
						})
					]
				})]
			}),
			subTab === "requests" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5",
				children: [filteredWithdrawals.map((req) => {
					const meta = getWithdrawalStatusMeta(req.status);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold text-white truncate",
											children: req.displayName || req.username || "User"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-0.5 text-[10px] text-emerald-400 font-semibold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3 h-3" }), " KYC"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-400 truncate",
										children: [
											"@",
											req.username || "user",
											" · ID: ",
											req.uniqueId || req.userId.slice(0, 8),
											" ·",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono",
												children: req.id
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-2.5 py-1 rounded-lg text-[10px] font-bold border shrink-0 ${meta.bgClass} ${meta.borderClass} ${meta.colorClass}`,
									children: meta.label
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2 text-xs bg-[#0B0E14] border border-white/[0.06] rounded-xl p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-slate-500 block",
										children: "Payout Amount"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-amber-300 font-bold tabular-nums",
										children: formatPkr(req.amountPkr)
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] text-slate-400 tabular-nums",
										children: [
											"(",
											req.amountDiamonds.toLocaleString(),
											" 💎)"
										]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-slate-500 block",
										children: "Method & Account"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-200 font-medium",
										children: WITHDRAWAL_METHOD_LABELS[req.paymentMethod] || req.paymentMethod
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-mono text-slate-400",
										children: req.maskedAccountNumber
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] text-slate-400 tabular-nums",
									children: [formatDateTime(req.createdAt, req.createdAtMs), req.paymentReference ? ` · Ref: ${req.paymentReference}` : ""]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openModal(req),
									className: "h-10 px-4 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), "Manage"]
								})]
							})
						]
					}, req.id);
				}), filteredWithdrawals.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-8 h-8 text-slate-500 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-slate-300",
							children: "No withdrawal requests match"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "KYC-verified user withdrawal requests will appear here live."
						})
					]
				})]
			}),
			subTab === "users" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5",
				children: [userSummaries.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-white truncate",
								children: u.displayName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-400 truncate",
								children: [
									"@",
									u.username || "user",
									" · ID: ",
									u.uniqueId || u.userId.slice(0, 8)
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setSearchQuery(u.userId);
								setSubTab("requests");
							},
							className: "h-9 px-3 rounded-xl bg-white/[0.07] text-xs font-medium text-amber-300 shrink-0",
							children: [
								"View (",
								u.requestCount,
								")"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2 bg-[#0B0E14] rounded-xl p-2.5 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-slate-500 block",
								children: "Paid Out"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-emerald-400 tabular-nums",
								children: formatPkr(u.paidPkr)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-slate-500 block",
								children: "Reserved"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-amber-400 tabular-nums",
								children: formatPkr(u.reservedPkr)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-slate-500 block",
								children: "Paid / Rej"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-slate-200 tabular-nums",
								children: [
									u.paidCount,
									" / ",
									u.rejectedCount
								]
							})] })
						]
					})]
				}, u.userId)), userSummaries.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center text-xs text-slate-400",
					children: "No per-user withdrawal history available yet."
				})]
			}),
			subTab === "audit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [payments.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
						className: "text-xs font-semibold text-emerald-400 uppercase tracking-wider px-1",
						children: [
							"Completed Payout Receipts (",
							payments.length,
							")"
						]
					}), payments.slice(0, 40).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-emerald-500/20 rounded-2xl p-3 text-xs space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-white",
								children: [
									p.displayName,
									" · ",
									formatPkr(p.amountPkr)
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-[10px] text-emerald-400",
								children: ["Ref: ", p.paymentReference]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-slate-400",
							children: [
								WITHDRAWAL_METHOD_LABELS[p.paymentMethod] || p.paymentMethod,
								" (",
								p.maskedAccountNumber,
								") · Paid by ",
								p.paidByEmail,
								" · ",
								formatDateTime(p.paidAt, p.paidAtMs)
							]
						})]
					}, p.id))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "text-xs font-semibold text-slate-400 uppercase tracking-wider px-1",
							children: [
								"Withdrawal Audit Trail (",
								auditLogs.length,
								")"
							]
						}),
						auditLogs.slice(0, 60).map((log) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#131822] border border-white/[0.07] rounded-2xl p-3 text-[11px] space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-white uppercase",
										children: [
											log.action,
											" · ",
											formatPkr(log.amountPkr)
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-400 tabular-nums",
										children: formatDateTime(log.createdAt, log.createdAtMs)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-slate-300",
									children: [
										"Req: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono",
											children: log.requestId
										}),
										" · ",
										log.previousStatus,
										" →",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-amber-300",
											children: log.newStatus
										})
									]
								}),
								log.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-400",
									children: log.reason
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-slate-500",
									children: [
										"Actor: ",
										log.actorEmail || log.actorUid,
										" (",
										log.actorRole,
										")",
										log.paymentReference ? ` · Ref: ${log.paymentReference}` : ""
									]
								})
							]
						}, log.id)),
						auditLogs.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center text-xs text-slate-400",
							children: "No audit events recorded yet."
						})
					]
				})]
			}),
			selectedReq && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[140] bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-2xl max-h-[92vh] bg-[#131822] border border-white/10 rounded-t-3xl sm:rounded-2xl flex flex-col overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shrink-0 px-4 py-3.5 border-b border-white/[0.08] flex items-center justify-between gap-3 bg-[#0B0E14]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-sm font-semibold text-white truncate",
									children: ["Withdrawal ", selectedReq.id]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-400 truncate mt-0.5",
								children: [
									selectedReq.displayName,
									" (@",
									selectedReq.username || "user",
									") · UID: ",
									selectedReq.userId
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: closeModal,
							"aria-label": "Close modal",
							className: "w-9 h-9 rounded-xl bg-white/[0.06] text-slate-300 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 overflow-y-auto p-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-slate-400",
												children: "Net Payout Amount"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-2xl font-bold text-amber-300 tabular-nums",
												children: formatPkr(selectedReq.amountPkr)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-slate-400 tabular-nums",
												children: [
													selectedReq.amountDiamonds.toLocaleString(),
													" Diamonds @ Rs.",
													" ",
													Number(selectedReq.ratePkrPerDiamond || 2.5).toFixed(2),
													" / 💎"
												]
											})
										] }), (() => {
											const m = getWithdrawalStatusMeta(selectedReq.status);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-3 py-1 rounded-xl text-xs font-bold border ${m.bgClass} ${m.borderClass} ${m.colorClass}`,
												children: m.label
											});
										})()]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/[0.07] text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] text-slate-500 block",
													children: "Payment Method"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-white font-semibold",
													children: WITHDRAWAL_METHOD_LABELS[selectedReq.paymentMethod] || selectedReq.paymentMethod
												}),
												selectedReq.bankName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-[11px] text-slate-300 mt-0.5",
													children: selectedReq.bankName
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-slate-500 block",
												children: "Beneficiary Account Title"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-white font-semibold",
												children: selectedReq.accountTitle
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "sm:col-span-2 bg-[#131822] border border-white/[0.08] rounded-xl p-2.5 flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] text-slate-400 block",
														children: "Destination Account Number / IBAN (Super Admin Payout View)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-sm font-bold text-emerald-300 break-all",
														children: selectedReq.accountNumber
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => copyValue("acct", selectedReq.accountNumber),
													className: "h-9 px-3 rounded-lg bg-white/[0.07] text-slate-200 text-xs font-medium flex items-center gap-1 shrink-0",
													children: copiedKey === "acct" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400" }), " Copied"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), " Copy"] })
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2 text-[11px] text-slate-400 pt-2 border-t border-white/[0.06]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["KYC Status at Request: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-emerald-400",
											children: "APPROVED"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right tabular-nums",
											children: ["Requested: ", formatDateTime(selectedReq.createdAt, selectedReq.createdAtMs)]
										})]
									})
								]
							}),
							!isFinalized ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-semibold text-white",
										children: "Super Admin Payout Controls"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] text-slate-400 block",
											children: "Payment Reference / Transaction ID (Required to Mark PAID)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: paymentRefInput,
											onChange: (e) => setPaymentRefInput(e.target.value),
											placeholder: "e.g., TID-928374651 or Bank RRN",
											className: "w-full h-10 px-3 rounded-xl bg-[#131822] border border-white/[0.1] text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400/60"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] text-slate-400 block",
											children: "Rejection / Failure Reason (Required for Reject or Mark Failed)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 2,
											value: reasonInput,
											onChange: (e) => setReasonInput(e.target.value),
											placeholder: "e.g., Account title does not match verified CNIC name.",
											className: "w-full px-3 py-2 rounded-xl bg-[#131822] border border-white/[0.1] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-400/60"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] text-slate-400 block",
											children: "Internal Admin Notes (Optional)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: adminNotesInput,
											onChange: (e) => setAdminNotesInput(e.target.value),
											placeholder: "Internal reconciliation note...",
											className: "w-full h-10 px-3 rounded-xl bg-[#131822] border border-white/[0.1] text-xs text-white placeholder:text-slate-500"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1",
										children: [
											selectedReq.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: actionBusy,
												onClick: () => requestActionConfirm("approve"),
												className: "h-11 px-3 rounded-xl bg-sky-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), "Approve"]
											}),
											(selectedReq.status === "pending" || selectedReq.status === "approved") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: actionBusy,
												onClick: () => requestActionConfirm("processing"),
												className: "h-11 px-3 rounded-xl bg-violet-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" }), "Processing"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: actionBusy,
												onClick: () => requestActionConfirm("paid"),
												className: "h-11 px-3 rounded-xl bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { className: "w-4 h-4" }), "Mark Paid"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: actionBusy,
												onClick: () => requestActionConfirm("reject"),
												className: "h-11 px-3 rounded-xl bg-rose-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-4 h-4" }), "Reject & Refund"]
											}),
											(selectedReq.status === "approved" || selectedReq.status === "processing") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: actionBusy,
												onClick: () => requestActionConfirm("failed"),
												className: "h-11 px-3 rounded-xl bg-red-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4" }), "Mark Failed"]
											})
										]
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 text-xs space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-semibold text-white",
										children: [
											"Request Finalized (",
											selectedReq.status.toUpperCase(),
											")"
										]
									}),
									selectedReq.paymentReference && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-emerald-400 font-mono",
										children: ["Payment Reference: ", selectedReq.paymentReference]
									}),
									(selectedReq.rejectionReason || selectedReq.failureReason) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-rose-300",
										children: ["Reason: ", selectedReq.rejectionReason || selectedReq.failureReason]
									}),
									selectedReq.reviewedByEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-400",
										children: [
											"Processed by ",
											selectedReq.reviewedByEmail,
											" on",
											" ",
											formatDateTime(selectedReq.reviewedAt, selectedReq.reviewedAtMs)
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-[#0B0E14] border border-white/[0.08] rounded-2xl p-3.5 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-3.5 h-3.5 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-semibold text-slate-300",
										children: "Request Audit History"
									})]
								}), selectedRequestLogs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-500",
									children: "No audit entries for this request yet."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1.5",
									children: selectedRequestLogs.map((log) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-xl bg-[#131822] border border-white/[0.06] text-[11px] space-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-white uppercase",
													children: log.action
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-slate-400 tabular-nums",
													children: formatDateTime(log.createdAt, log.createdAtMs)
												})]
											}),
											log.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-slate-300",
												children: log.reason
											}),
											log.paymentReference && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-emerald-400 font-mono",
												children: ["Ref: ", log.paymentReference]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10px] text-slate-500",
												children: [
													log.actorEmail || log.actorUid,
													" (",
													log.actorRole,
													")"
												]
											})
										]
									}, log.id))
								})]
							})
						]
					})]
				})
			}),
			pendingAction && selectedReq && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[160] bg-black/80 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm bg-[#131822] border border-white/15 rounded-2xl p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-amber-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-semibold text-white",
									children: confirmCopy[pendingAction].title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-300 leading-relaxed",
									children: confirmCopy[pendingAction].desc
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 p-2.5 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-[11px] space-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-white font-semibold",
											children: [
												formatPkr(selectedReq.amountPkr),
												" (",
												selectedReq.amountDiamonds.toLocaleString(),
												" 💎)"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-slate-400",
											children: [
												selectedReq.accountTitle,
												" ·",
												" ",
												WITHDRAWAL_METHOD_LABELS[selectedReq.paymentMethod] || selectedReq.paymentMethod,
												" (",
												selectedReq.maskedAccountNumber,
												")"
											]
										}),
										pendingAction === "paid" && paymentRefInput.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-emerald-400 font-mono",
											children: ["Ref: ", paymentRefInput.trim()]
										}),
										(pendingAction === "reject" || pendingAction === "failed") && reasonInput.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-rose-300",
											children: ["Reason: ", reasonInput.trim()]
										})
									]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: actionBusy,
							onClick: () => setPendingAction(null),
							className: "h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: actionBusy,
							onClick: executeConfirmedAction,
							className: `h-11 px-4 rounded-xl text-xs font-semibold disabled:opacity-50 ${confirmCopy[pendingAction].tone}`,
							children: actionBusy ? "Processing..." : confirmCopy[pendingAction].cta
						})]
					})]
				})
			})
		]
	});
};
// src/components/superadmin/CoinOrdersManagementModule.tsx
var CoinOrdersManagementModule = ({ orders, appConfig, adminEmail, onToast }) => {
	const [waNumber, setWaNumber] = (0, import_react.useState)(appConfig.rechargeWhatsAppNumber || "+923317543999");
	const [waLabel, setWaLabel] = (0, import_react.useState)(appConfig.rechargeWhatsAppLabel || "Alpha Mate Official Coin Desk");
	const [waNote, setWaNote] = (0, import_react.useState)(appConfig.rechargeWhatsAppNote || "Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins.");
	const [savingConfig, setSavingConfig] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setWaNumber(appConfig.rechargeWhatsAppNumber || "+923317543999");
		setWaLabel(appConfig.rechargeWhatsAppLabel || "Alpha Mate Official Coin Desk");
		setWaNote(appConfig.rechargeWhatsAppNote || "Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins.");
	}, [
		appConfig.rechargeWhatsAppNumber,
		appConfig.rechargeWhatsAppLabel,
		appConfig.rechargeWhatsAppNote
	]);
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("pending");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [busyOrderId, setBusyOrderId] = (0, import_react.useState)(null);
	const [rejectingOrderId, setRejectingOrderId] = (0, import_react.useState)(null);
	const [rejectReason, setRejectReason] = (0, import_react.useState)("");
	const pendingCount = (0, import_react.useMemo)(() => orders.filter((o) => o.status === "pending").length, [orders]);
	const approvedCount = (0, import_react.useMemo)(() => orders.filter((o) => o.status === "approved").length, [orders]);
	const totalApprovedCoins = (0, import_react.useMemo)(() => orders.filter((o) => o.status === "approved").reduce((sum, o) => sum + Number(o.coins || 0) + Number(o.bonusCoins || 0), 0), [orders]);
	const filteredOrders = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return orders.filter((order) => {
			if (statusFilter !== "all" && order.status !== statusFilter) return false;
			if (q) {
				if (!`${order.id} ${order.userDisplayName} ${order.userUniqueId} ${order.userId} ${order.totalPkr}`.toLowerCase().includes(q)) return false;
			}
			return true;
		});
	}, [
		orders,
		statusFilter,
		searchQuery
	]);
	const parsedWaInfo = (0, import_react.useMemo)(() => normalizeWhatsAppNumber(waNumber), [waNumber]);
	const handleSaveWhatsAppSettings = async (e) => {
		e.preventDefault();
		const trimmed = waNumber.trim();
		if (trimmed && !normalizeWhatsAppNumber(trimmed).isValid) {
			onToast("Please enter a valid WhatsApp number with country code (e.g. +923001234567).", "error");
			return;
		}
		setSavingConfig(true);
		try {
			await saveAppConfig({
				...appConfig,
				rechargeWhatsAppNumber: trimmed,
				rechargeWhatsAppLabel: waLabel.trim() || "Alpha Mate Official Coin Desk",
				rechargeWhatsAppNote: waNote.trim() || "Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins."
			});
			onToast("Official Recharge WhatsApp contact saved live for all users.", "success");
		} catch (err) {
			onToast(err?.message || "Failed to save WhatsApp settings.", "error");
		} finally {
			setSavingConfig(false);
		}
	};
	const handleApproveOrder = async (order) => {
		setBusyOrderId(order.id);
		try {
			const res = await approveCoinPurchaseOrderFirestore(order.id, adminEmail);
			onToast(`Approved #${order.id.slice(-6).toUpperCase()} — ${res.creditedCoins.toLocaleString()} Coins credited to ${order.userDisplayName}.`, "success");
		} catch (err) {
			onToast(err?.message || "Could not approve coin order.", "error");
		} finally {
			setBusyOrderId(null);
		}
	};
	const handleConfirmReject = async (order) => {
		setBusyOrderId(order.id);
		try {
			await rejectCoinPurchaseOrderFirestore(order.id, rejectReason.trim() || "Payment screenshot not verified.", adminEmail);
			onToast(`Rejected coin order #${order.id.slice(-6).toUpperCase()}.`, "info");
			setRejectingOrderId(null);
			setRejectReason("");
		} catch (err) {
			onToast(err?.message || "Could not reject coin order.", "error");
		} finally {
			setBusyOrderId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSaveWhatsAppSettings,
				className: "bg-[#131822] border border-emerald-500/25 rounded-2xl p-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-start justify-between gap-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold text-white",
								children: "Official Coin Purchase WhatsApp Number"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-400",
								children: "When users tap Buy Now in Wallet, they message this WhatsApp number to pay & send their slip."
							})] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-medium text-slate-300 mb-1",
								children: "WhatsApp Number (with country code)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "tel",
								value: waNumber,
								onChange: (e) => setWaNumber(e.target.value),
								placeholder: "+923001234567",
								className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60"
							}),
							waNumber.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-[10px] mt-1 ${parsedWaInfo.isValid ? "text-emerald-400" : "text-rose-400"}`,
								children: parsedWaInfo.isValid ? `Active WhatsApp link: wa.me/${parsedWaInfo.e164Digits}` : "Include country code (e.g. +923001234567)"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-medium text-slate-300 mb-1",
							children: "Contact Display Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: waLabel,
							onChange: (e) => setWaLabel(e.target.value),
							placeholder: "Alpha Mate Official Coin Desk",
							className: "w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-[11px] font-medium text-slate-300 mb-1",
						children: "Payment Instructions Shown to Buyers"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 2,
						value: waNote,
						onChange: (e) => setWaNote(e.target.value),
						placeholder: "Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins.",
						className: "w-full p-3 rounded-xl bg-[#0B0E14] border border-white/[0.1] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60 resize-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 pt-1",
						children: [parsedWaInfo.isValid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								const testUrl = buildWhatsAppUrl(waNumber, "Test message from Alpha Mate Super Admin Coin Desk.");
								if (testUrl) openExternalWhatsApp(testUrl);
							},
							className: "h-10 px-3 rounded-xl bg-white/[0.06] text-slate-200 text-xs font-medium flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" }), " Test Link"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-amber-300",
							children: "Not set yet — enter your WhatsApp number above."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: savingConfig,
							className: "h-10 px-4 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), savingConfig ? "Saving..." : "Save WhatsApp Number"]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-amber-500/20 rounded-xl p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-400",
							children: "Pending Orders"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xl font-bold text-amber-400 tabular-nums mt-0.5",
							children: pendingCount
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-emerald-500/20 rounded-xl p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-400",
							children: "Approved"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xl font-bold text-emerald-400 tabular-nums mt-0.5",
							children: approvedCount
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-white/[0.08] rounded-xl p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-400",
							children: "Coins Credited"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg font-bold text-white tabular-nums mt-0.5 truncate",
							children: totalApprovedCoins.toLocaleString()
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3 space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-4 gap-1.5",
					children: [
						"pending",
						"approved",
						"rejected",
						"all"
					].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setStatusFilter(tab),
						className: `h-9 rounded-xl text-xs font-semibold capitalize transition ${statusFilter === tab ? "bg-amber-500 text-slate-950" : "bg-[#0B0E14] text-slate-300 border border-white/[0.06]"}`,
						children: [tab, tab === "pending" && pendingCount > 0 ? ` (${pendingCount})` : ""]
					}, tab))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: searchQuery,
						onChange: (e) => setSearchQuery(e.target.value),
						placeholder: "Search by User ID, Name, or Order ID...",
						className: "w-full h-10 pl-9 pr-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2.5",
				children: filteredOrders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center text-xs text-slate-400",
					children: [
						"No ",
						statusFilter === "all" ? "" : statusFilter,
						" coin purchase orders found."
					]
				}) : filteredOrders.map((order) => {
					const totalCredit = Math.max(0, Number(order.coins || 0)) + Math.max(0, Number(order.bonusCoins || 0));
					const isBusy = busyOrderId === order.id;
					const isRejectOpen = rejectingOrderId === order.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-sm font-bold text-white flex items-center gap-1 tabular-nums",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 text-amber-400" }),
												Number(order.coins || 0).toLocaleString(),
												" Coins",
												Number(order.bonusCoins || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs font-semibold text-emerald-400",
													children: [
														"+",
														Number(order.bonusCoins).toLocaleString(),
														" bonus"
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase ${order.status === "approved" ? "bg-emerald-500/15 text-emerald-300" : order.status === "rejected" ? "bg-rose-500/15 text-rose-300" : "bg-amber-500/15 text-amber-300"}`,
											children: order.status
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-emerald-300 font-semibold tabular-nums mt-0.5",
										children: [
											"Amount: ",
											formatPkr(Number(order.totalPkr || 0)),
											" · Order #",
											order.id.slice(-6).toUpperCase()
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-slate-400 whitespace-nowrap flex items-center gap-1 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3" }), order.createdAt ? new Date(order.createdAt).toLocaleString() : "—"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2 text-[11px] bg-[#0B0E14] rounded-xl p-2.5 border border-white/[0.05]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500 block",
											children: "User"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-white font-medium flex items-center gap-1 truncate",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-3 h-3 text-slate-400 shrink-0" }), order.userDisplayName]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500 block",
											children: "User ID"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-amber-300 font-semibold tabular-nums truncate block",
											children: order.userUniqueId
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500 block",
											children: "Method"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-emerald-300 font-medium capitalize",
											children: order.paymentMethod === "whatsapp_manual" ? "WhatsApp Manual" : order.paymentMethod.replace("_", " ")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500 block",
											children: "Total Credit"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-white font-semibold tabular-nums",
											children: [totalCredit.toLocaleString(), " Coins"]
										})]
									})
								]
							}),
							order.status === "rejected" && order.rejectedReason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-rose-300 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3 py-2",
								children: ["Rejected reason: ", order.rejectedReason]
							}),
							order.status === "approved" && order.approvedBy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-emerald-300/90",
								children: [
									"Approved by ",
									order.approvedBy,
									" ",
									order.approvedAt ? `· ${new Date(order.approvedAt).toLocaleString()}` : ""
								]
							}),
							order.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2 pt-1",
								children: isRejectOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 bg-[#0B0E14] p-2.5 rounded-xl border border-rose-500/25",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: rejectReason,
										onChange: (e) => setRejectReason(e.target.value),
										placeholder: "Reason for rejection (e.g. Payment slip not received)...",
										className: "w-full h-9 px-3 rounded-lg bg-[#131822] border border-white/[0.1] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-400/50"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-end gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setRejectingOrderId(null);
												setRejectReason("");
											},
											className: "h-9 px-3 rounded-lg bg-white/[0.06] text-slate-300 text-xs font-medium",
											children: "Cancel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => handleConfirmReject(order),
											className: "h-9 px-3.5 rounded-lg bg-rose-600 text-white text-xs font-semibold disabled:opacity-50",
											children: isBusy ? "Rejecting..." : "Confirm Reject"
										})]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => handleApproveOrder(order),
										className: "h-10 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), isBusy ? "Crediting..." : `Approve & Credit ${totalCredit.toLocaleString()}`]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => {
											setRejectingOrderId(order.id);
											setRejectReason("");
										},
										className: "h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-4 h-4" }), "Reject"]
									})]
								})
							})
						]
					}, order.id);
				})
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
		id: "kyc_management",
		label: "KYC Management",
		shortLabel: "KYC",
		desc: "Review CNIC, approve badges & audit KYC",
		icon: UserCheck
	},
	{
		id: "withdrawal_management",
		label: "Withdrawal Management",
		shortLabel: "Withdrawals",
		desc: "Approve, pay, reject & track PKR payouts",
		icon: Banknote
	},
	{
		id: "coin_orders",
		label: "Coin Top-Up Orders",
		shortLabel: "Coin Orders",
		desc: "Set WhatsApp number & approve coin orders",
		icon: Coins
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
		shortLabel: "Levels",
		desc: "Edit Levels 0–50 coins, VIP step & badges",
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
		desc: "Agora, SFU & Built-in WebRTC switching",
		icon: Cpu
	},
	{
		id: "usage_minutes",
		label: "RTC Minutes & Usage",
		shortLabel: "Minutes",
		desc: "Daily, monthly & date-range RTC minutes",
		icon: Clock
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
	},
	{
		id: "factory_reset",
		label: "Set to Zero (Reset)",
		shortLabel: "Set to Zero",
		desc: "Reset wallets, levels, VIP/SVIP & badges to 0",
		icon: RotateCcw,
		masterOnly: true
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
	const [levelSystemSettings, setLevelSystemSettings] = (0, import_react.useState)(DEFAULT_LEVEL_SYSTEM_SETTINGS);
	const [kycRequests, setKycRequests] = (0, import_react.useState)([]);
	const [withdrawalRequests, setWithdrawalRequests] = (0, import_react.useState)([]);
	const [withdrawalPayments, setWithdrawalPayments] = (0, import_react.useState)([]);
	const [withdrawalAuditLogs, setWithdrawalAuditLogs] = (0, import_react.useState)([]);
	const [coinOrders, setCoinOrders] = (0, import_react.useState)([]);
	const [giftSearch, setGiftSearch] = (0, import_react.useState)("");
	const [giftCategoryFilter, setGiftCategoryFilter] = (0, import_react.useState)("all");
	const [giftStatusFilter, setGiftStatusFilter] = (0, import_react.useState)("all");
	const [editingGift, setEditingGift] = (0, import_react.useState)(void 0);
	const [deletingGift, setDeletingGift] = (0, import_react.useState)(null);
	const [deletingBusy, setDeletingBusy] = (0, import_react.useState)(false);
	const [showClearAllGiftsConfirm, setShowClearAllGiftsConfirm] = (0, import_react.useState)(false);
	const [clearingAllGifts, setClearingAllGifts] = (0, import_react.useState)(false);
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
			subscribeToSuperAdminSingleton("app_controls", "features", DEFAULT_FEATURE_FLAGS, setFeatureFlags),
			subscribeToSuperAdminSingleton("app_settings", "level_system", DEFAULT_LEVEL_SYSTEM_SETTINGS, (cfg) => {
				setLevelSystemSettings(cfg);
				applyRuntimeLevelSystemConfig(cfg);
			}),
			subscribeToAllKycRequests(setKycRequests),
			subscribeToAllWithdrawals(setWithdrawalRequests),
			subscribeToWithdrawalPayments(setWithdrawalPayments),
			subscribeToWithdrawalAuditLogs(setWithdrawalAuditLogs),
			subscribeToAllCoinPurchaseOrders(setCoinOrders)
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
	const pendingKycCount = (0, import_react.useMemo)(() => kycRequests.filter((r) => r.status === "pending").length, [kycRequests]);
	const pendingWithdrawalsCount = (0, import_react.useMemo)(() => withdrawalRequests.filter((w) => w.status === "pending").length, [withdrawalRequests]);
	const pendingCoinOrdersCount = (0, import_react.useMemo)(() => coinOrders.filter((o) => o.status === "pending").length, [coinOrders]);
	const totalPaidWithdrawalsPkr = (0, import_react.useMemo)(() => withdrawalRequests.filter((w) => w.status === "paid").reduce((sum, w) => sum + Number(w.amountPkr || 0), 0), [withdrawalRequests]);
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
					children: MODULES.filter((m) => !m.masterOnly || isFactoryResetMasterEmail(verifiedEmail)).map((m) => {
						const Icon = m.icon;
						const active = activeModule === m.id;
						const isDanger = m.masterOnly === true;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveModule(m.id),
							className: `h-9 px-3 rounded-xl text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition ${active ? isDanger ? "bg-red-600 text-white font-semibold" : "bg-amber-500 text-slate-950 font-semibold" : isDanger ? "bg-red-950/50 text-red-200 border border-red-500/35" : "bg-[#131822] text-slate-300 border border-white/[0.07]"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5" }),
								m.shortLabel,
								m.id === "kyc_management" && pendingKycCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${active ? "bg-slate-950/25 text-slate-950" : "bg-amber-500/20 text-amber-300"}`,
									children: pendingKycCount
								}),
								m.id === "withdrawal_management" && pendingWithdrawalsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${active ? "bg-slate-950/25 text-slate-950" : "bg-emerald-500/20 text-emerald-300"}`,
									children: pendingWithdrawalsCount
								}),
								m.id === "coin_orders" && pendingCoinOrdersCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${active ? "bg-slate-950/25 text-slate-950" : "bg-amber-500/20 text-amber-300"}`,
									children: pendingCoinOrdersCount
								})
							]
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
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setActiveModule("kyc_management"),
											className: "bg-[#131822] border border-amber-500/25 rounded-2xl p-3.5 text-left active:scale-[0.98] transition",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-slate-400",
													children: "KYC Verification"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-2xl font-bold text-amber-400 tabular-nums mt-1",
													children: pendingKycCount
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-slate-400 mt-1 tabular-nums",
													children: [
														"pending · ",
														kycRequests.length,
														" total"
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setActiveModule("withdrawal_management"),
											className: "bg-[#131822] border border-emerald-500/25 rounded-2xl p-3.5 text-left active:scale-[0.98] transition",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-slate-400",
													children: "Withdrawals"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-2xl font-bold text-emerald-400 tabular-nums mt-1",
													children: pendingWithdrawalsCount
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-slate-400 mt-1 tabular-nums",
													children: [
														"pending · Rs. ",
														Math.round(totalPaidWithdrawalsPkr).toLocaleString(),
														" paid"
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setActiveModule("coin_orders"),
											className: "col-span-2 bg-[#131822] border border-amber-500/25 rounded-2xl p-3.5 text-left active:scale-[0.98] transition flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-slate-400",
													children: "WhatsApp Coin Top-Up Orders"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-2xl font-bold text-amber-400 tabular-nums mt-0.5",
													children: [pendingCoinOrdersCount, " pending"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-slate-400 mt-0.5 truncate",
													children: appConfig.rechargeWhatsAppNumber ? `WhatsApp: ${appConfig.rechargeWhatsAppNumber}` : "Tap to set your Official Recharge WhatsApp Number"
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-5 h-5" })
											})]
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
										children: MODULES.filter((m) => m.id !== "overview" && (!m.masterOnly || isFactoryResetMasterEmail(verifiedEmail))).map((m) => {
											const Icon = m.icon;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setActiveModule(m.id),
												className: `rounded-2xl p-3.5 text-left space-y-2 active:scale-[0.98] transition ${m.masterOnly ? "bg-red-950/35 border border-red-500/35 hover:border-red-400/60" : "bg-[#131822] border border-white/[0.08] hover:border-amber-500/30"}`,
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
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: giftSearch,
											onChange: (e) => setGiftSearch(e.target.value),
											placeholder: "Search gift name, ID, category...",
											className: "w-full h-11 pl-9 pr-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
									}),
									allGifts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between pt-1 border-t border-white/[0.06]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] text-slate-400",
											children: ["Total active & saved gifts: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-white",
												children: allGifts.length
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setShowClearAllGiftsConfirm(true),
											className: "h-9 px-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[11px] font-semibold flex items-center gap-1.5 active:scale-95 transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), "Reset All Gifts to 0"]
										})]
									})
								]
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
												children: gift.thumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedMediaImg, {
													src: gift.thumbnailUrl,
													alt: gift.name,
													loading: "lazy",
													className: "w-full h-full object-contain p-1",
													fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-2xl",
														children: gift.icon || "🎁"
													})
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
								}), filteredGifts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-6 h-6 text-amber-300" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold text-white",
												children: allGifts.length === 0 ? "Gift Catalog is Clean (0 Gifts)" : "No Matching Gifts"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-slate-400 max-w-xs mx-auto",
												children: allGifts.length === 0 ? "All gift categories and criteria are ready. Add your own gifts anytime and they will go live across rooms immediately." : "No gifts match your current search or filter."
											})]
										}),
										allGifts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setEditingGift(null),
											className: "h-11 px-4 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 active:scale-95 transition",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), "Add Your First Gift"]
										})
									]
								})]
							})]
						}),
						activeModule === "kyc_management" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KycManagementModule, {
							kycRequests,
							onToast: showToast
						}),
						activeModule === "withdrawal_management" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WithdrawalManagementModule, {
							withdrawals: withdrawalRequests,
							payments: withdrawalPayments,
							auditLogs: withdrawalAuditLogs,
							onToast: showToast
						}),
						activeModule === "coin_orders" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinOrdersManagementModule, {
							orders: coinOrders,
							appConfig,
							adminEmail: verifiedEmail,
							onToast: showToast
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
							levelSystemSettings,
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
						activeModule === "usage_minutes" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RtcUsageMinutesModule, {
							verifiedEmail,
							onToast: showToast
						}),
						activeModule === "app_config" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppConfigModule, {
							config: appConfig,
							onToast: showToast
						}),
						activeModule === "features" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureManagementModule, {
							flags: featureFlags,
							onToast: showToast
						}),
						activeModule === "factory_reset" && isFactoryResetMasterEmail(verifiedEmail) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FactoryResetModule, {
							verifiedEmail,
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
			showClearAllGiftsConfirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[150] bg-black/80 flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm bg-[#131822] border border-white/10 rounded-2xl p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-semibold text-white",
							children: "Reset All Gifts to 0?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-400 mt-1",
							children: [
								"This removes all ",
								allGifts.length,
								" gifts from the live catalog and clears cached gift animations. All gift categories, rules, and wallet history remain untouched."
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowClearAllGiftsConfirm(false),
							className: "h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: clearingAllGifts,
							onClick: async () => {
								setClearingAllGifts(true);
								try {
									const res = await clearAllSuperAdminGifts();
									showToast(`Cleared ${res.deletedCount} gift(s). Catalog is now at 0.`, "success");
									setShowClearAllGiftsConfirm(false);
								} catch (err) {
									showToast(err?.message || "Failed to clear gifts", "error");
								} finally {
									setClearingAllGifts(false);
								}
							},
							className: "h-11 px-4 rounded-xl bg-rose-600 text-white text-xs font-semibold disabled:opacity-50",
							children: clearingAllGifts ? "Clearing..." : "Reset to 0"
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
