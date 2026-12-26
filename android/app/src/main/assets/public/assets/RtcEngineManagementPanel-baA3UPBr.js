import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { K as ShieldCheck, Nn as Cpu, S as TriangleAlert, U as Shuffle, Vn as CircleX, Wn as CircleCheck, _r as ArrowRight, ct as RefreshCw, d as Video, en as History, i as Wifi, n as Zap, ut as Radio, wr as Activity } from "./vendor-icons-DBNWhXIh.js";
import { mt as rtcEngineManager, pt as getRtcEngineDisplayName } from "./index-CcWP2ids.js";
// src/components/admin/RtcEngineManagementPanel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function formatTimestamp(iso) {
	if (!iso) return "Never";
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return String(iso);
	return d.toLocaleString(void 0, {
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit"
	});
}
function statusColors(status) {
	if (status === "healthy") return {
		bg: "bg-emerald-500/15",
		text: "text-emerald-300",
		border: "border-emerald-500/35",
		label: "Healthy"
	};
	if (status === "degraded") return {
		bg: "bg-amber-500/15",
		text: "text-amber-300",
		border: "border-amber-500/35",
		label: "Degraded"
	};
	return {
		bg: "bg-rose-500/15",
		text: "text-rose-300",
		border: "border-rose-500/35",
		label: "Unconfigured"
	};
}
var RtcEngineManagementPanel = ({ onToast }) => {
	const [liveConfig, setLiveConfig] = (0, import_react.useState)(() => rtcEngineManager.getConfig());
	const [draftGlobalMode, setDraftGlobalMode] = (0, import_react.useState)(liveConfig.globalMode);
	const [draftPartyEngine, setDraftPartyEngine] = (0, import_react.useState)(liveConfig.partyEngine);
	const [draftLiveEngine, setDraftLiveEngine] = (0, import_react.useState)(liveConfig.liveEngine);
	const [draftAutoFailover, setDraftAutoFailover] = (0, import_react.useState)(liveConfig.autoFailoverEnabled);
	const [switchReason, setSwitchReason] = (0, import_react.useState)("");
	const [health, setHealth] = (0, import_react.useState)(null);
	const [loadingHealth, setLoadingHealth] = (0, import_react.useState)(false);
	const [healthError, setHealthError] = (0, import_react.useState)(null);
	const [applyingSwitch, setApplyingSwitch] = (0, import_react.useState)(false);
	const [switchFeedback, setSwitchFeedback] = (0, import_react.useState)(null);
	const [testingTarget, setTestingTarget] = (0, import_react.useState)(null);
	const [testResults, setTestResults] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		return rtcEngineManager.subscribe((cfg) => {
			setLiveConfig(cfg);
			setDraftGlobalMode(cfg.globalMode);
			setDraftPartyEngine(cfg.partyEngine);
			setDraftLiveEngine(cfg.liveEngine);
			setDraftAutoFailover(cfg.autoFailoverEnabled);
		});
	}, []);
	const loadHealth = (0, import_react.useCallback)(async (fresh = false) => {
		setLoadingHealth(true);
		setHealthError(null);
		try {
			const report = await rtcEngineManager.fetchRtcHealthReport(fresh);
			setHealth(report);
		} catch (err) {
			setHealthError(err?.message || "Unable to load live RTC health metrics.");
		} finally {
			setLoadingHealth(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		loadHealth(false);
		const timer = window.setInterval(() => {
			loadHealth(false);
		}, 15e3);
		return () => window.clearInterval(timer);
	}, [loadHealth]);
	const effectiveDraftParty = draftGlobalMode === "independent" ? draftPartyEngine : draftGlobalMode;
	const effectiveDraftLive = draftGlobalMode === "independent" ? draftLiveEngine : draftGlobalMode;
	const hasPendingChanges = (0, import_react.useMemo)(() => {
		return draftGlobalMode !== liveConfig.globalMode || effectiveDraftParty !== liveConfig.partyEngine || effectiveDraftLive !== liveConfig.liveEngine || draftAutoFailover !== liveConfig.autoFailoverEnabled;
	}, [
		draftGlobalMode,
		effectiveDraftParty,
		effectiveDraftLive,
		draftAutoFailover,
		liveConfig
	]);
	const handleGlobalModeSelect = (mode) => {
		setDraftGlobalMode(mode);
		if (mode === "agora") {
			setDraftPartyEngine("agora");
			setDraftLiveEngine("agora");
		} else if (mode === "cloudflare_sfu") {
			setDraftPartyEngine("cloudflare_sfu");
			setDraftLiveEngine("cloudflare_sfu");
		} else if (mode === "builtin_webrtc") {
			setDraftPartyEngine("builtin_webrtc");
			setDraftLiveEngine("builtin_webrtc");
		}
	};
	const handleApplySwitch = async () => {
		setApplyingSwitch(true);
		setSwitchFeedback(null);
		try {
			const reason = switchReason.trim() || `Switch RTC (${draftGlobalMode === "independent" ? `Party: ${getRtcEngineDisplayName(effectiveDraftParty)}, Live: ${getRtcEngineDisplayName(effectiveDraftLive)}` : `Global: ${getRtcEngineDisplayName(draftGlobalMode)}`})`;
			const result = await rtcEngineManager.switchRtcEngineConfig({
				globalMode: draftGlobalMode,
				partyEngine: effectiveDraftParty,
				liveEngine: effectiveDraftLive,
				autoFailoverEnabled: draftAutoFailover
			}, reason, false);
			if (result.validationResults) setTestResults((prev) => ({
				...prev,
				...result.validationResults
			}));
			if (!result.success) {
				const msg = result.error || "Target RTC engine failed pre-switch health validation. Previous configuration preserved.";
				setSwitchFeedback({
					type: result.rolledBack ? "rollback" : "error",
					message: msg,
					details: result.validationResults
				});
				onToast?.(msg, "error");
				return;
			}
			setSwitchReason("");
			const okMsg = `RTC Engine switched safely (v${result.config.version}) — Party: ${getRtcEngineDisplayName(result.config.partyEngine)} • Live: ${getRtcEngineDisplayName(result.config.liveEngine)}`;
			setSwitchFeedback({
				type: "success",
				message: okMsg,
				details: result.validationResults
			});
			onToast?.(okMsg, "success");
			await loadHealth(true);
		} catch (err) {
			const msg = err?.message || "Unexpected error while switching RTC engine.";
			setSwitchFeedback({
				type: "error",
				message: msg
			});
			onToast?.(msg, "error");
		} finally {
			setApplyingSwitch(false);
		}
	};
	const handleSelfTest = async (target) => {
		setTestingTarget(target);
		try {
			const results = await rtcEngineManager.runEngineSelfTest(target);
			setTestResults((prev) => ({
				...prev,
				...results
			}));
			const failed = Object.values(results).filter((r) => !r.ok);
			if (failed.length === 0) onToast?.(`RTC Self-Test passed (${Object.keys(results).map((k) => getRtcEngineDisplayName(k)).join(" & ")})`, "success");
			else onToast?.(`RTC Self-Test warning: ${failed.map((f) => `${getRtcEngineDisplayName(f.engine)}: ${f.error || "failed"}`).join("; ")}`, "error");
			await loadHealth(true);
		} catch (err) {
			onToast?.(err?.message || "RTC Engine self-test failed.", "error");
		} finally {
			setTestingTarget(null);
		}
	};
	const agoraStatus = statusColors(health?.engines.agora.status);
	const sfuStatus = statusColors(health?.engines.cloudflare_sfu.status);
	const builtinStatus = statusColors(health?.engines.builtin_webrtc?.status || "healthy");
	const turnStatus = statusColors(health?.engines.cloudflare_turn.status);
	const switchHistory = (0, import_react.useMemo)(() => {
		if (health?.switchHistory && health.switchHistory.length > 0) return health.switchHistory;
		return liveConfig.switchHistory || [];
	}, [health?.switchHistory, liveConfig.switchHistory]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-[#120A24] border border-[#A855F7]/30 p-5 shadow-xl space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-11 h-11 rounded-2xl bg-gradient-to-br from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-lg shadow-[#7928CA]/30 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "w-5 h-5 text-white" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-base sm:text-lg font-black text-white flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "RTC Engine Management" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-[#A855F7]/20 border border-[#A855F7]/40 text-[#E9D5FF]",
									children: ["v", liveConfig.version]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-400 mt-0.5",
								children: "Dynamically route Party Rooms & Live Streaming across 3 servers — Agora RTC, Cloudflare SFU, and Built-in WebRTC — in real time with zero downtime."
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void loadHealth(true),
							disabled: loadingHealth,
							className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white transition-all cursor-pointer disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${loadingHealth ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loadingHealth ? "Checking…" : "Refresh Health" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 px-4 py-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-emerald-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Zero-Disconnect Guarantee:" }), " Active Party Rooms & Live Streams stay pinned to their current engine. Switches validate engine health first and apply immediately to new sessions."] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] text-emerald-300/90 font-mono",
							children: ["Last switch: ", formatTimestamp(liveConfig.lastSwitchedAt)]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-black/35 border border-white/10 p-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
										children: "Global Mode"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-white mt-1 capitalize",
										children: liveConfig.globalMode === "independent" ? "Independent (Per Service)" : `${getRtcEngineDisplayName(liveConfig.globalMode)} (Global)`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-zinc-400 mt-1",
										children: [
											"Auto-Failover:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: liveConfig.autoFailoverEnabled ? "text-emerald-400 font-bold" : "text-zinc-500 font-bold",
												children: liveConfig.autoFailoverEnabled ? "Enabled" : "Disabled"
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-black/35 border border-white/10 p-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
											children: "Party Room Engine"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3.5 h-3.5 text-[#EC4899]" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-white mt-1",
										children: getRtcEngineDisplayName(liveConfig.partyEngine)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-zinc-400 mt-1",
										children: ["Backup: ", getRtcEngineDisplayName(liveConfig.backupPartyEngine)]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-black/35 border border-white/10 p-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
											children: "Live Streaming Engine"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3.5 h-3.5 text-[#A855F7]" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-white mt-1",
										children: getRtcEngineDisplayName(liveConfig.liveEngine)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-zinc-400 mt-1",
										children: ["Backup: ", getRtcEngineDisplayName(liveConfig.backupLiveEngine)]
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-3 gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-[#120A24] border border-white/10 p-5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-extrabold uppercase tracking-wider text-cyan-300",
										children: "Server 1"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-black text-white",
										children: "Agora RTC Engine"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-400",
										children: "High-Scale Party + Live Streaming"
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-2.5 py-1 rounded-lg text-[10px] font-extrabold border ${agoraStatus.bg} ${agoraStatus.text} ${agoraStatus.border}`,
									children: agoraStatus.label
								})]
							}),
							health?.engines.agora.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-amber-200 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3 py-2",
								children: health.engines.agora.reason
							}),
							testResults.agora && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `text-[11px] rounded-xl px-3 py-2 border ${testResults.agora.ok ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200" : "bg-rose-500/10 border-rose-500/30 text-rose-200"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-bold flex items-center gap-1.5",
									children: [testResults.agora.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: testResults.agora.ok ? `Token Verified (${testResults.agora.latencyMs}ms)` : testResults.agora.error || "Self-test failed" })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2 text-center pt-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-black/30 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-400",
											children: "Success"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-black text-white font-mono",
											children: health?.telemetry.byEngine.agora.successes ?? 0
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-black/30 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-400",
											children: "Avg RTT"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-black text-white font-mono",
											children: health?.telemetry.byEngine.agora.avgLatencyMs != null ? `${health.telemetry.byEngine.agora.avgLatencyMs}ms` : "--"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-black/30 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-400",
											children: "Loss"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-black text-white font-mono",
											children: health?.telemetry.byEngine.agora.avgPacketLossPct != null ? `${health.telemetry.byEngine.agora.avgPacketLossPct}%` : "--"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleSelfTest("agora"),
								disabled: testingTarget !== null,
								className: "w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: testingTarget === "agora" ? "Testing Agora…" : "Test Agora Engine" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-[#120A24] border border-white/10 p-5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-extrabold uppercase tracking-wider text-orange-300",
										children: "Server 2"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-black text-white",
										children: "Cloudflare SFU Engine"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-400",
										children: "Edge SFU Live + Party Rooms"
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-2.5 py-1 rounded-lg text-[10px] font-extrabold border ${sfuStatus.bg} ${sfuStatus.text} ${sfuStatus.border}`,
									children: sfuStatus.label
								})]
							}),
							health?.engines.cloudflare_sfu.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-amber-200 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3 py-2",
								children: health.engines.cloudflare_sfu.reason
							}),
							testResults.cloudflare_sfu && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `text-[11px] rounded-xl px-3 py-2 border ${testResults.cloudflare_sfu.ok ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200" : "bg-rose-500/10 border-rose-500/30 text-rose-200"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-bold flex items-center gap-1.5",
									children: [testResults.cloudflare_sfu.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: testResults.cloudflare_sfu.ok ? `Session Verified (${testResults.cloudflare_sfu.latencyMs}ms)` : testResults.cloudflare_sfu.error || "Self-test failed" })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2 text-center pt-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-black/30 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-400",
											children: "Success"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-black text-white font-mono",
											children: health?.telemetry.byEngine.cloudflare_sfu.successes ?? 0
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-black/30 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-400",
											children: "Avg RTT"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-black text-white font-mono",
											children: health?.telemetry.byEngine.cloudflare_sfu.avgLatencyMs != null ? `${health.telemetry.byEngine.cloudflare_sfu.avgLatencyMs}ms` : "--"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-black/30 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-400",
											children: "Loss"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-black text-white font-mono",
											children: health?.telemetry.byEngine.cloudflare_sfu.avgPacketLossPct != null ? `${health.telemetry.byEngine.cloudflare_sfu.avgPacketLossPct}%` : "--"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleSelfTest("cloudflare_sfu"),
								disabled: testingTarget !== null,
								className: "w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3.5 h-3.5 text-cyan-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: testingTarget === "cloudflare_sfu" ? "Testing Cloudflare SFU…" : "Test Cloudflare SFU" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-[#120A24] border border-emerald-500/30 p-5 space-y-3 shadow-lg shadow-emerald-500/5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-extrabold uppercase tracking-wider text-emerald-300",
										children: "Server 3 • Zero External Cost"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-black text-white",
										children: "Built-in WebRTC Engine"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-400",
										children: "Native Party + Live (Normal Load)"
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-2.5 py-1 rounded-lg text-[10px] font-extrabold border ${builtinStatus.bg} ${builtinStatus.text} ${builtinStatus.border}`,
									children: builtinStatus.label
								})]
							}),
							health?.engines.builtin_webrtc?.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-amber-200 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3 py-2",
								children: health.engines.builtin_webrtc.reason
							}),
							testResults.builtin_webrtc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `text-[11px] rounded-xl px-3 py-2 border ${testResults.builtin_webrtc.ok ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200" : "bg-rose-500/10 border-rose-500/30 text-rose-200"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-bold flex items-center gap-1.5",
									children: [testResults.builtin_webrtc.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: testResults.builtin_webrtc.ok ? `Signaling Ready (${testResults.builtin_webrtc.latencyMs}ms)` : testResults.builtin_webrtc.error || "Self-test failed" })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2 text-center pt-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-black/30 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-400",
											children: "Success"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-black text-white font-mono",
											children: health?.telemetry.byEngine.builtin_webrtc?.successes ?? 0
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-black/30 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-400",
											children: "Avg RTT"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-black text-white font-mono",
											children: health?.telemetry.byEngine.builtin_webrtc?.avgLatencyMs != null ? `${health.telemetry.byEngine.builtin_webrtc.avgLatencyMs}ms` : "--"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-black/30 p-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-400",
											children: "Loss"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-black text-white font-mono",
											children: health?.telemetry.byEngine.builtin_webrtc?.avgPacketLossPct != null ? `${health.telemetry.byEngine.builtin_webrtc.avgPacketLossPct}%` : "--"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleSelfTest("builtin_webrtc"),
								disabled: testingTarget !== null,
								className: "w-full py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-xs font-bold text-emerald-200 flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3.5 h-3.5 text-emerald-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: testingTarget === "builtin_webrtc" ? "Testing Built-in WebRTC…" : "Test Built-in WebRTC" })]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-[#120A24] border border-white/10 p-4 flex flex-wrap items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xs font-black text-white",
							children: "ICE / TURN NAT Traversal & Live Load"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `px-2 py-0.5 rounded-md text-[10px] font-extrabold border ${turnStatus.bg} ${turnStatus.text} ${turnStatus.border}`,
							children: ["TURN: ", turnStatus.label]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-zinc-400 mt-0.5",
						children: "Monitor live room load and run a 3-server health check anytime before shifting traffic."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-black/30 border border-white/10 px-3 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[9px] uppercase text-zinc-400",
									children: "Users"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-black text-white font-mono",
									children: health?.liveCounts.connectedUsers ?? 0
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-black/30 border border-white/10 px-3 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[9px] uppercase text-zinc-400",
									children: "Party"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-black text-[#EC4899] font-mono",
									children: health?.liveCounts.activePartyRooms ?? 0
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-black/30 border border-white/10 px-3 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[9px] uppercase text-zinc-400",
									children: "Live"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-black text-[#A855F7] font-mono",
									children: health?.liveCounts.activeLiveStreams ?? 0
								})]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => void handleSelfTest("all"),
					disabled: testingTarget !== null,
					className: "px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-lg shadow-[#7928CA]/25 hover:brightness-110 transition-all cursor-pointer disabled:opacity-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: testingTarget === "all" ? "Running 3-Server Diagnostic…" : "Run All 3 Servers Self-Test" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-[#120A24] border border-[#A855F7]/25 p-5 shadow-xl space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 border-b border-white/10 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "w-5 h-5 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black text-white",
							children: "Engine Routing & Failover Controls"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-400",
							children: "Select a global server or assign Party Rooms and Live Streaming independently across all 3 servers."
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400",
							children: "Global Active Server Mode"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",
							children: [
								{
									id: "independent",
									title: "Independent (Per Service)",
									desc: "Pick Party Room & Live Streaming servers separately"
								},
								{
									id: "builtin_webrtc",
									title: "Built-in WebRTC (Global)",
									desc: "Server 3 — Zero-cost native WebRTC for Party & Live"
								},
								{
									id: "cloudflare_sfu",
									title: "Cloudflare SFU (Global)",
									desc: "Server 2 — Cloudflare Edge SFU for Party & Live"
								},
								{
									id: "agora",
									title: "Agora RTC (Global)",
									desc: "Server 1 — Agora RTC for high-scale Party & Live"
								}
							].map((opt) => {
								const selected = draftGlobalMode === opt.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleGlobalModeSelect(opt.id),
									className: `text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${selected ? "bg-[#7928CA]/25 border-[#A855F7] text-white shadow-lg shadow-[#7928CA]/15" : "bg-black/30 border-white/10 text-zinc-300 hover:border-white/25"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-black",
										children: opt.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-zinc-400 mt-1",
										children: opt.desc
									})]
								}, opt.id);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-black/30 border border-white/10 p-4 space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs font-black text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-4 h-4 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Party Room Server" })]
								}), draftGlobalMode !== "independent" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold text-zinc-400",
									children: "Controlled by Global Mode"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									"agora",
									"cloudflare_sfu",
									"builtin_webrtc"
								].map((eng) => {
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: draftGlobalMode !== "independent",
										onClick: () => setDraftPartyEngine(eng),
										className: `py-2.5 px-2 rounded-xl text-[11px] font-bold border transition-all ${effectiveDraftParty === eng ? eng === "builtin_webrtc" ? "bg-gradient-to-r from-emerald-600 to-teal-500 border-transparent text-white shadow" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] border-transparent text-white shadow" : "bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10"} ${draftGlobalMode !== "independent" ? "opacity-70 cursor-not-allowed" : "cursor-pointer"}`,
										children: getRtcEngineDisplayName(eng)
									}, eng);
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-black/30 border border-white/10 p-4 space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs font-black text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Live Streaming Server" })]
								}), draftGlobalMode !== "independent" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold text-zinc-400",
									children: "Controlled by Global Mode"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									"agora",
									"cloudflare_sfu",
									"builtin_webrtc"
								].map((eng) => {
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: draftGlobalMode !== "independent",
										onClick: () => setDraftLiveEngine(eng),
										className: `py-2.5 px-2 rounded-xl text-[11px] font-bold border transition-all ${effectiveDraftLive === eng ? eng === "builtin_webrtc" ? "bg-gradient-to-r from-emerald-600 to-teal-500 border-transparent text-white shadow" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] border-transparent text-white shadow" : "bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10"} ${draftGlobalMode !== "independent" ? "opacity-70 cursor-not-allowed" : "cursor-pointer"}`,
										children: getRtcEngineDisplayName(eng)
									}, eng);
								})
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-4 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 rounded-2xl bg-black/30 border border-white/10 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-black text-white",
								children: "Automatic Engine Failover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400 mt-0.5",
								children: "If the primary engine fails token/session startup, automatically route new joins to the healthy backup engine."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "switch",
								"aria-checked": draftAutoFailover,
								onClick: () => setDraftAutoFailover((prev) => !prev),
								className: `w-12 h-6 rounded-full p-0.5 transition-colors shrink-0 cursor-pointer ${draftAutoFailover ? "bg-emerald-500" : "bg-zinc-700"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-5 h-5 rounded-full bg-white shadow transform transition-transform ${draftAutoFailover ? "translate-x-6" : "translate-x-0"}` })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold text-zinc-400",
								children: "Switch Audit Note (Optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: switchReason,
								onChange: (e) => setSwitchReason(e.target.value),
								maxLength: 140,
								placeholder: "e.g., Moving Party Rooms to Cloudflare SFU for cost optimization",
								className: "w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#A855F7]"
							})]
						})]
					}),
					switchFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-2xl p-3.5 border text-xs flex items-start gap-2.5 ${switchFeedback.type === "success" ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-200" : switchFeedback.type === "rollback" ? "bg-amber-500/15 border-amber-500/40 text-amber-200" : "bg-rose-500/15 border-rose-500/35 text-rose-200"}`,
						children: [switchFeedback.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold",
								children: switchFeedback.type === "rollback" ? "Automatic Safety Rollback Triggered" : switchFeedback.type === "success" ? "Engine Configuration Updated Live" : "Switch Request Rejected"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: switchFeedback.message })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-zinc-400",
							children: hasPendingChanges ? "Unsaved routing changes ready to validate & apply." : "Draft matches active live RTC routing."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void handleApplySwitch(),
							disabled: applyingSwitch || !hasPendingChanges,
							className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white font-black text-xs shadow-lg shadow-[#7928CA]/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: applyingSwitch ? "Validating & Applying…" : "Validate & Apply Engine Switch" })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-[#120A24] border border-white/10 p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 border-b border-white/10 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-black text-white",
								children: "Real-Time RTC Quality & Reliability Telemetry"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-zinc-400",
							children: health?.checkedAt ? `Updated ${formatTimestamp(health.checkedAt)}` : "Waiting for report…"
						})]
					}),
					healthError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-rose-500/15 border border-rose-500/35 px-4 py-3 text-xs text-rose-200 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: healthError })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-black/35 border border-white/10 p-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-bold uppercase text-zinc-400",
										children: "Connection Success"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xl font-black text-emerald-400 font-mono mt-1",
										children: [health?.telemetry.successRatePct ?? 100, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] text-zinc-400 mt-0.5",
										children: [
											health?.telemetry.connectSuccesses ?? 0,
											" ok / ",
											health?.telemetry.connectFailures ?? 0,
											" fail"
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-black/35 border border-white/10 p-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-bold uppercase text-zinc-400",
										children: "Avg Latency (RTT)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xl font-black text-white font-mono mt-1",
										children: health?.telemetry.avgLatencyMs != null ? `${health.telemetry.avgLatencyMs}ms` : "--"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] text-zinc-400 mt-0.5",
										children: ["Jitter: ", health?.telemetry.avgJitterMs != null ? `${health.telemetry.avgJitterMs}ms` : "--"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-black/35 border border-white/10 p-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-bold uppercase text-zinc-400",
										children: "Avg Packet Loss"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xl font-black text-white font-mono mt-1",
										children: health?.telemetry.avgPacketLossPct != null ? `${health.telemetry.avgPacketLossPct}%` : "--"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] text-zinc-400 mt-0.5",
										children: ["Audio Interrupts: ", health?.telemetry.audioInterrupts ?? 0]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-black/35 border border-white/10 p-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-bold uppercase text-zinc-400",
										children: "Reconnects & Failovers"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xl font-black text-amber-300 font-mono mt-1",
										children: [
											health?.telemetry.reconnectSuccesses ?? 0,
											" / ",
											health?.telemetry.failoverCount ?? 0
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] text-zinc-400 mt-0.5",
										children: "Reconnect OK / Auto-Failovers"
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl bg-[#120A24] border border-white/10 p-5 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 border-b border-white/10 pb-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-4 h-4 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black text-white",
							children: "Engine Switch History"
						})]
					}), switchHistory.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-zinc-500 py-6 text-center",
						children: "No engine switches recorded yet."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2 max-h-64 overflow-y-auto pr-1",
						children: switchHistory.slice(0, 15).map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-black/35 border border-white/10 p-3 text-xs space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-white truncate",
										children: entry.switchedBy
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400 font-mono shrink-0",
										children: formatTimestamp(entry.timestamp)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-300",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Party: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: getRtcEngineDisplayName(entry.from.partyEngine) })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3 h-3 text-[#EC4899]" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-emerald-300",
											children: getRtcEngineDisplayName(entry.to.partyEngine)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: "•"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Live: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: getRtcEngineDisplayName(entry.from.liveEngine) })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3 h-3 text-[#A855F7]" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-cyan-300",
											children: getRtcEngineDisplayName(entry.to.liveEngine)
										})
									]
								}),
								entry.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-zinc-400",
									children: entry.reason
								})
							]
						}, entry.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl bg-[#120A24] border border-white/10 p-5 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 border-b border-white/10 pb-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black text-white",
							children: "Recent RTC Error & Failover Logs"
						})]
					}), !health?.errorLogs || health.errorLogs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-emerald-400/80 py-6 text-center",
						children: "No recent RTC errors recorded."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2 max-h-64 overflow-y-auto pr-1",
						children: health.errorLogs.slice(0, 20).map((log) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-rose-950/20 border border-rose-500/20 p-3 text-xs space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-rose-300",
									children: [
										log.engine === "unknown" ? "Unknown Engine" : getRtcEngineDisplayName(log.engine),
										" • ",
										log.sessionType.toUpperCase(),
										" (",
										log.code,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400 font-mono shrink-0",
									children: formatTimestamp(log.timestamp)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-zinc-300 break-words",
								children: log.message
							})]
						}, log.id))
					})]
				})]
			})
		]
	});
};
export { RtcEngineManagementPanel as t };
