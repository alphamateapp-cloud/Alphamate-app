import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  History,
  Radio,
  RefreshCw,
  ShieldCheck,
  Shuffle,
  Video,
  Wifi,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  getRtcEngineDisplayName,
  rtcEngineManager,
} from '../../services/rtcEngineManager';
import type {
  RtcEngineConfig,
  RtcEngineId,
  RtcEngineTestResult,
  RtcGlobalMode,
  RtcHealthReport,
} from '../../types';

interface RtcEngineManagementPanelProps {
  onToast?: (message: string, type?: 'success' | 'error' | 'info') => void;
}

function formatTimestamp(iso: string | null | undefined): string {
  if (!iso) return 'Never';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function statusColors(status?: string): { bg: string; text: string; border: string; label: string } {
  if (status === 'healthy') {
    return {
      bg: 'bg-emerald-500/15',
      text: 'text-emerald-300',
      border: 'border-emerald-500/35',
      label: 'Healthy',
    };
  }
  if (status === 'degraded') {
    return {
      bg: 'bg-amber-500/15',
      text: 'text-amber-300',
      border: 'border-amber-500/35',
      label: 'Degraded',
    };
  }
  return {
    bg: 'bg-rose-500/15',
    text: 'text-rose-300',
    border: 'border-rose-500/35',
    label: 'Unconfigured',
  };
}

export const RtcEngineManagementPanel: React.FC<RtcEngineManagementPanelProps> = ({ onToast }) => {
  const [liveConfig, setLiveConfig] = useState<RtcEngineConfig>(() => rtcEngineManager.getConfig());
  const [draftGlobalMode, setDraftGlobalMode] = useState<RtcGlobalMode>(liveConfig.globalMode);
  const [draftPartyEngine, setDraftPartyEngine] = useState<RtcEngineId>(liveConfig.partyEngine);
  const [draftLiveEngine, setDraftLiveEngine] = useState<RtcEngineId>(liveConfig.liveEngine);
  const [draftAutoFailover, setDraftAutoFailover] = useState<boolean>(liveConfig.autoFailoverEnabled);
  const [switchReason, setSwitchReason] = useState<string>('');

  const [health, setHealth] = useState<RtcHealthReport | null>(null);
  const [loadingHealth, setLoadingHealth] = useState<boolean>(false);
  const [healthError, setHealthError] = useState<string | null>(null);

  const [applyingSwitch, setApplyingSwitch] = useState<boolean>(false);
  const [switchFeedback, setSwitchFeedback] = useState<{
    type: 'success' | 'rollback' | 'error';
    message: string;
    details?: Record<string, RtcEngineTestResult>;
  } | null>(null);

  const [testingTarget, setTestingTarget] = useState<'agora' | 'cloudflare_sfu' | 'builtin_webrtc' | 'all' | null>(null);
  const [testResults, setTestResults] = useState<Record<string, RtcEngineTestResult>>({});

  // Subscribe to real-time config updates (Firestore + WebSocket)
  useEffect(() => {
    const unsub = rtcEngineManager.subscribe((cfg) => {
      setLiveConfig(cfg);
      setDraftGlobalMode(cfg.globalMode);
      setDraftPartyEngine(cfg.partyEngine);
      setDraftLiveEngine(cfg.liveEngine);
      setDraftAutoFailover(cfg.autoFailoverEnabled);
    });
    return unsub;
  }, []);

  const loadHealth = useCallback(async (fresh = false) => {
    setLoadingHealth(true);
    setHealthError(null);
    try {
      const report = await rtcEngineManager.fetchRtcHealthReport(fresh);
      setHealth(report);
    } catch (err: any) {
      setHealthError(err?.message || 'Unable to load live RTC health metrics.');
    } finally {
      setLoadingHealth(false);
    }
  }, []);

  useEffect(() => {
    void loadHealth(false);
    const timer = window.setInterval(() => {
      void loadHealth(false);
    }, 15_000);
    return () => window.clearInterval(timer);
  }, [loadHealth]);

  const effectiveDraftParty: RtcEngineId =
    draftGlobalMode === 'independent' ? draftPartyEngine : draftGlobalMode;
  const effectiveDraftLive: RtcEngineId =
    draftGlobalMode === 'independent' ? draftLiveEngine : draftGlobalMode;

  const hasPendingChanges = useMemo(() => {
    return (
      draftGlobalMode !== liveConfig.globalMode ||
      effectiveDraftParty !== liveConfig.partyEngine ||
      effectiveDraftLive !== liveConfig.liveEngine ||
      draftAutoFailover !== liveConfig.autoFailoverEnabled
    );
  }, [draftGlobalMode, effectiveDraftParty, effectiveDraftLive, draftAutoFailover, liveConfig]);

  const handleGlobalModeSelect = (mode: RtcGlobalMode) => {
    setDraftGlobalMode(mode);
    if (mode === 'agora') {
      setDraftPartyEngine('agora');
      setDraftLiveEngine('agora');
    } else if (mode === 'cloudflare_sfu') {
      setDraftPartyEngine('cloudflare_sfu');
      setDraftLiveEngine('cloudflare_sfu');
    } else if (mode === 'builtin_webrtc') {
      setDraftPartyEngine('builtin_webrtc');
      setDraftLiveEngine('builtin_webrtc');
    }
  };

  const handleApplySwitch = async () => {
    setApplyingSwitch(true);
    setSwitchFeedback(null);
    try {
      const reason =
        switchReason.trim() ||
        `Switch RTC (${draftGlobalMode === 'independent' ? `Party: ${getRtcEngineDisplayName(effectiveDraftParty)}, Live: ${getRtcEngineDisplayName(effectiveDraftLive)}` : `Global: ${getRtcEngineDisplayName(draftGlobalMode)}`})`;

      const result = await rtcEngineManager.switchRtcEngineConfig(
        {
          globalMode: draftGlobalMode,
          partyEngine: effectiveDraftParty,
          liveEngine: effectiveDraftLive,
          autoFailoverEnabled: draftAutoFailover,
        },
        reason,
        false
      );

      if (result.validationResults) {
        setTestResults((prev) => ({ ...prev, ...result.validationResults }));
      }

      if (!result.success) {
        const msg =
          result.error ||
          'Target RTC engine failed pre-switch health validation. Previous configuration preserved.';
        setSwitchFeedback({
          type: result.rolledBack ? 'rollback' : 'error',
          message: msg,
          details: result.validationResults,
        });
        onToast?.(msg, 'error');
        return;
      }

      setSwitchReason('');
      const okMsg = `RTC Engine switched safely (v${result.config.version}) — Party: ${getRtcEngineDisplayName(result.config.partyEngine)} • Live: ${getRtcEngineDisplayName(result.config.liveEngine)}`;
      setSwitchFeedback({
        type: 'success',
        message: okMsg,
        details: result.validationResults,
      });
      onToast?.(okMsg, 'success');
      await loadHealth(true);
    } catch (err: any) {
      const msg = err?.message || 'Unexpected error while switching RTC engine.';
      setSwitchFeedback({ type: 'error', message: msg });
      onToast?.(msg, 'error');
    } finally {
      setApplyingSwitch(false);
    }
  };

  const handleSelfTest = async (target: 'agora' | 'cloudflare_sfu' | 'builtin_webrtc' | 'all') => {
    setTestingTarget(target);
    try {
      const results = await rtcEngineManager.runEngineSelfTest(target);
      setTestResults((prev) => ({ ...prev, ...results }));
      const failed = Object.values(results).filter((r) => !r.ok);
      if (failed.length === 0) {
        onToast?.(
          `RTC Self-Test passed (${Object.keys(results).map((k) => getRtcEngineDisplayName(k as RtcEngineId)).join(' & ')})`,
          'success'
        );
      } else {
        onToast?.(
          `RTC Self-Test warning: ${failed.map((f) => `${getRtcEngineDisplayName(f.engine)}: ${f.error || 'failed'}`).join('; ')}`,
          'error'
        );
      }
      await loadHealth(true);
    } catch (err: any) {
      onToast?.(err?.message || 'RTC Engine self-test failed.', 'error');
    } finally {
      setTestingTarget(null);
    }
  };

  const agoraStatus = statusColors(health?.engines.agora.status);
  const sfuStatus = statusColors(health?.engines.cloudflare_sfu.status);
  const builtinStatus = statusColors(health?.engines.builtin_webrtc?.status || 'healthy');
  const turnStatus = statusColors(health?.engines.cloudflare_turn.status);

  const switchHistory = useMemo(() => {
    if (health?.switchHistory && health.switchHistory.length > 0) return health.switchHistory;
    return liveConfig.switchHistory || [];
  }, [health?.switchHistory, liveConfig.switchHistory]);

  return (
    <div className="space-y-5">
      {/* Header & Live Active Summary */}
      <div className="rounded-3xl bg-[#120A24] border border-[#A855F7]/30 p-5 shadow-xl space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-lg shadow-[#7928CA]/30 shrink-0">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span>RTC Engine Management</span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-[#A855F7]/20 border border-[#A855F7]/40 text-[#E9D5FF]">
                  v{liveConfig.version}
                </span>
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Dynamically route Party Rooms &amp; Live Streaming across 3 servers — Agora RTC, Cloudflare SFU, and Built-in WebRTC — in real time with zero downtime.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void loadHealth(true)}
            disabled={loadingHealth}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white transition-all cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingHealth ? 'animate-spin' : ''}`} />
            <span>{loadingHealth ? 'Checking…' : 'Refresh Health'}</span>
          </button>
        </div>

        {/* Zero-Disconnect Session Pinning Guarantee */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 px-4 py-3 text-xs">
          <div className="flex items-center gap-2 text-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              <strong>Zero-Disconnect Guarantee:</strong> Active Party Rooms &amp; Live Streams stay pinned to their current engine. Switches validate engine health first and apply immediately to new sessions.
            </span>
          </div>
          <div className="text-[11px] text-emerald-300/90 font-mono">
            Last switch: {formatTimestamp(liveConfig.lastSwitchedAt)}
          </div>
        </div>

        {/* Active Routing Summary Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-2xl bg-black/35 border border-white/10 p-3.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Global Mode</div>
            <div className="text-sm font-black text-white mt-1 capitalize">
              {liveConfig.globalMode === 'independent'
                ? 'Independent (Per Service)'
                : `${getRtcEngineDisplayName(liveConfig.globalMode)} (Global)`}
            </div>
            <div className="text-[11px] text-zinc-400 mt-1">
              Auto-Failover:{' '}
              <span className={liveConfig.autoFailoverEnabled ? 'text-emerald-400 font-bold' : 'text-zinc-500 font-bold'}>
                {liveConfig.autoFailoverEnabled ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-black/35 border border-white/10 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Party Room Engine</span>
              <Radio className="w-3.5 h-3.5 text-[#EC4899]" />
            </div>
            <div className="text-sm font-black text-white mt-1">
              {getRtcEngineDisplayName(liveConfig.partyEngine)}
            </div>
            <div className="text-[11px] text-zinc-400 mt-1">
              Backup: {getRtcEngineDisplayName(liveConfig.backupPartyEngine)}
            </div>
          </div>

          <div className="rounded-2xl bg-black/35 border border-white/10 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Live Streaming Engine</span>
              <Video className="w-3.5 h-3.5 text-[#A855F7]" />
            </div>
            <div className="text-sm font-black text-white mt-1">
              {getRtcEngineDisplayName(liveConfig.liveEngine)}
            </div>
            <div className="text-[11px] text-zinc-400 mt-1">
              Backup: {getRtcEngineDisplayName(liveConfig.backupLiveEngine)}
            </div>
          </div>
        </div>
      </div>

      {/* 3 RTC Server Health & Live Self-Test Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Server 1: Agora RTC Card */}
        <div className="rounded-3xl bg-[#120A24] border border-white/10 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-300">Server 1</div>
              <h3 className="text-sm font-black text-white">Agora RTC Engine</h3>
              <p className="text-[11px] text-zinc-400">High-Scale Party + Live Streaming</p>
            </div>
            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold border ${agoraStatus.bg} ${agoraStatus.text} ${agoraStatus.border}`}>
              {agoraStatus.label}
            </span>
          </div>

          {health?.engines.agora.reason && (
            <div className="text-[11px] text-amber-200 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3 py-2">
              {health.engines.agora.reason}
            </div>
          )}

          {testResults.agora && (
            <div className={`text-[11px] rounded-xl px-3 py-2 border ${testResults.agora.ok ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-rose-500/10 border-rose-500/30 text-rose-200'}`}>
              <div className="font-bold flex items-center gap-1.5">
                {testResults.agora.ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                <span>
                  {testResults.agora.ok
                    ? `Token Verified (${testResults.agora.latencyMs}ms)`
                    : testResults.agora.error || 'Self-test failed'}
                </span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-2 text-center pt-1">
            <div className="rounded-xl bg-black/30 p-2">
              <div className="text-[10px] text-zinc-400">Success</div>
              <div className="text-xs font-black text-white font-mono">
                {health?.telemetry.byEngine.agora.successes ?? 0}
              </div>
            </div>
            <div className="rounded-xl bg-black/30 p-2">
              <div className="text-[10px] text-zinc-400">Avg RTT</div>
              <div className="text-xs font-black text-white font-mono">
                {health?.telemetry.byEngine.agora.avgLatencyMs != null
                  ? `${health.telemetry.byEngine.agora.avgLatencyMs}ms`
                  : '--'}
              </div>
            </div>
            <div className="rounded-xl bg-black/30 p-2">
              <div className="text-[10px] text-zinc-400">Loss</div>
              <div className="text-xs font-black text-white font-mono">
                {health?.telemetry.byEngine.agora.avgPacketLossPct != null
                  ? `${health.telemetry.byEngine.agora.avgPacketLossPct}%`
                  : '--'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void handleSelfTest('agora')}
            disabled={testingTarget !== null}
            className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
          >
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span>{testingTarget === 'agora' ? 'Testing Agora…' : 'Test Agora Engine'}</span>
          </button>
        </div>

        {/* Server 2: Cloudflare SFU Card */}
        <div className="rounded-3xl bg-[#120A24] border border-white/10 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-orange-300">Server 2</div>
              <h3 className="text-sm font-black text-white">Cloudflare SFU Engine</h3>
              <p className="text-[11px] text-zinc-400">Edge SFU Live + Party Rooms</p>
            </div>
            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold border ${sfuStatus.bg} ${sfuStatus.text} ${sfuStatus.border}`}>
              {sfuStatus.label}
            </span>
          </div>

          {health?.engines.cloudflare_sfu.reason && (
            <div className="text-[11px] text-amber-200 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3 py-2">
              {health.engines.cloudflare_sfu.reason}
            </div>
          )}

          {testResults.cloudflare_sfu && (
            <div className={`text-[11px] rounded-xl px-3 py-2 border ${testResults.cloudflare_sfu.ok ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-rose-500/10 border-rose-500/30 text-rose-200'}`}>
              <div className="font-bold flex items-center gap-1.5">
                {testResults.cloudflare_sfu.ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                <span>
                  {testResults.cloudflare_sfu.ok
                    ? `Session Verified (${testResults.cloudflare_sfu.latencyMs}ms)`
                    : testResults.cloudflare_sfu.error || 'Self-test failed'}
                </span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-2 text-center pt-1">
            <div className="rounded-xl bg-black/30 p-2">
              <div className="text-[10px] text-zinc-400">Success</div>
              <div className="text-xs font-black text-white font-mono">
                {health?.telemetry.byEngine.cloudflare_sfu.successes ?? 0}
              </div>
            </div>
            <div className="rounded-xl bg-black/30 p-2">
              <div className="text-[10px] text-zinc-400">Avg RTT</div>
              <div className="text-xs font-black text-white font-mono">
                {health?.telemetry.byEngine.cloudflare_sfu.avgLatencyMs != null
                  ? `${health.telemetry.byEngine.cloudflare_sfu.avgLatencyMs}ms`
                  : '--'}
              </div>
            </div>
            <div className="rounded-xl bg-black/30 p-2">
              <div className="text-[10px] text-zinc-400">Loss</div>
              <div className="text-xs font-black text-white font-mono">
                {health?.telemetry.byEngine.cloudflare_sfu.avgPacketLossPct != null
                  ? `${health.telemetry.byEngine.cloudflare_sfu.avgPacketLossPct}%`
                  : '--'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void handleSelfTest('cloudflare_sfu')}
            disabled={testingTarget !== null}
            className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
          >
            <Zap className="w-3.5 h-3.5 text-cyan-300" />
            <span>{testingTarget === 'cloudflare_sfu' ? 'Testing Cloudflare SFU…' : 'Test Cloudflare SFU'}</span>
          </button>
        </div>

        {/* Server 3: Built-in WebRTC Card */}
        <div className="rounded-3xl bg-[#120A24] border border-emerald-500/30 p-5 space-y-3 shadow-lg shadow-emerald-500/5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">Server 3 • Zero External Cost</div>
              <h3 className="text-sm font-black text-white">Built-in WebRTC Engine</h3>
              <p className="text-[11px] text-zinc-400">Native Party + Live (Normal Load)</p>
            </div>
            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold border ${builtinStatus.bg} ${builtinStatus.text} ${builtinStatus.border}`}>
              {builtinStatus.label}
            </span>
          </div>

          {health?.engines.builtin_webrtc?.reason && (
            <div className="text-[11px] text-amber-200 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3 py-2">
              {health.engines.builtin_webrtc.reason}
            </div>
          )}

          {testResults.builtin_webrtc && (
            <div className={`text-[11px] rounded-xl px-3 py-2 border ${testResults.builtin_webrtc.ok ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-rose-500/10 border-rose-500/30 text-rose-200'}`}>
              <div className="font-bold flex items-center gap-1.5">
                {testResults.builtin_webrtc.ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                <span>
                  {testResults.builtin_webrtc.ok
                    ? `Signaling Ready (${testResults.builtin_webrtc.latencyMs}ms)`
                    : testResults.builtin_webrtc.error || 'Self-test failed'}
                </span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-2 text-center pt-1">
            <div className="rounded-xl bg-black/30 p-2">
              <div className="text-[10px] text-zinc-400">Success</div>
              <div className="text-xs font-black text-white font-mono">
                {health?.telemetry.byEngine.builtin_webrtc?.successes ?? 0}
              </div>
            </div>
            <div className="rounded-xl bg-black/30 p-2">
              <div className="text-[10px] text-zinc-400">Avg RTT</div>
              <div className="text-xs font-black text-white font-mono">
                {health?.telemetry.byEngine.builtin_webrtc?.avgLatencyMs != null
                  ? `${health.telemetry.byEngine.builtin_webrtc.avgLatencyMs}ms`
                  : '--'}
              </div>
            </div>
            <div className="rounded-xl bg-black/30 p-2">
              <div className="text-[10px] text-zinc-400">Loss</div>
              <div className="text-xs font-black text-white font-mono">
                {health?.telemetry.byEngine.builtin_webrtc?.avgPacketLossPct != null
                  ? `${health.telemetry.byEngine.builtin_webrtc.avgPacketLossPct}%`
                  : '--'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void handleSelfTest('builtin_webrtc')}
            disabled={testingTarget !== null}
            className="w-full py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-xs font-bold text-emerald-200 flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
          >
            <Zap className="w-3.5 h-3.5 text-emerald-300" />
            <span>{testingTarget === 'builtin_webrtc' ? 'Testing Built-in WebRTC…' : 'Test Built-in WebRTC'}</span>
          </button>
        </div>
      </div>

      {/* ICE / TURN Relay & Live Load Summary Bar */}
      <div className="rounded-3xl bg-[#120A24] border border-white/10 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-black text-white">ICE / TURN NAT Traversal &amp; Live Load</h3>
              <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold border ${turnStatus.bg} ${turnStatus.text} ${turnStatus.border}`}>
                TURN: {turnStatus.label}
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Monitor live room load and run a 3-server health check anytime before shifting traffic.
            </p>
          </div>
          <div className="flex items-center gap-2 text-center">
            <div className="rounded-xl bg-black/30 border border-white/10 px-3 py-1.5">
              <div className="text-[9px] uppercase text-zinc-400">Users</div>
              <div className="text-xs font-black text-white font-mono">
                {health?.liveCounts.connectedUsers ?? 0}
              </div>
            </div>
            <div className="rounded-xl bg-black/30 border border-white/10 px-3 py-1.5">
              <div className="text-[9px] uppercase text-zinc-400">Party</div>
              <div className="text-xs font-black text-[#EC4899] font-mono">
                {health?.liveCounts.activePartyRooms ?? 0}
              </div>
            </div>
            <div className="rounded-xl bg-black/30 border border-white/10 px-3 py-1.5">
              <div className="text-[9px] uppercase text-zinc-400">Live</div>
              <div className="text-xs font-black text-[#A855F7] font-mono">
                {health?.liveCounts.activeLiveStreams ?? 0}
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handleSelfTest('all')}
          disabled={testingTarget !== null}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-lg shadow-[#7928CA]/25 hover:brightness-110 transition-all cursor-pointer disabled:opacity-50"
        >
          <Activity className="w-3.5 h-3.5" />
          <span>{testingTarget === 'all' ? 'Running 3-Server Diagnostic…' : 'Run All 3 Servers Self-Test'}</span>
        </button>
      </div>

      {/* Central Engine Switch Controls */}
      <div className="rounded-3xl bg-[#120A24] border border-[#A855F7]/25 p-5 shadow-xl space-y-5">
        <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
          <Shuffle className="w-5 h-5 text-[#A855F7]" />
          <div>
            <h3 className="text-sm font-black text-white">Engine Routing &amp; Failover Controls</h3>
            <p className="text-[11px] text-zinc-400">
              Select a global server or assign Party Rooms and Live Streaming independently across all 3 servers.
            </p>
          </div>
        </div>

        {/* 1. Global Mode Selector */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            Global Active Server Mode
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {(
              [
                {
                  id: 'independent' as RtcGlobalMode,
                  title: 'Independent (Per Service)',
                  desc: 'Pick Party Room & Live Streaming servers separately',
                },
                {
                  id: 'builtin_webrtc' as RtcGlobalMode,
                  title: 'Built-in WebRTC (Global)',
                  desc: 'Server 3 — Zero-cost native WebRTC for Party & Live',
                },
                {
                  id: 'cloudflare_sfu' as RtcGlobalMode,
                  title: 'Cloudflare SFU (Global)',
                  desc: 'Server 2 — Cloudflare Edge SFU for Party & Live',
                },
                {
                  id: 'agora' as RtcGlobalMode,
                  title: 'Agora RTC (Global)',
                  desc: 'Server 1 — Agora RTC for high-scale Party & Live',
                },
              ]
            ).map((opt) => {
              const selected = draftGlobalMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleGlobalModeSelect(opt.id)}
                  className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#7928CA]/25 border-[#A855F7] text-white shadow-lg shadow-[#7928CA]/15'
                      : 'bg-black/30 border-white/10 text-zinc-300 hover:border-white/25'
                  }`}
                >
                  <div className="text-xs font-black">{opt.title}</div>
                  <div className="text-[11px] text-zinc-400 mt-1">{opt.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Per-Service Selectors (3 Servers each) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Party Room Engine */}
          <div className="rounded-2xl bg-black/30 border border-white/10 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-black text-white">
                <Radio className="w-4 h-4 text-[#EC4899]" />
                <span>Party Room Server</span>
              </div>
              {draftGlobalMode !== 'independent' && (
                <span className="text-[10px] font-bold text-zinc-400">Controlled by Global Mode</span>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['agora', 'cloudflare_sfu', 'builtin_webrtc'] as RtcEngineId[]).map((eng) => {
                const active = effectiveDraftParty === eng;
                return (
                  <button
                    key={eng}
                    type="button"
                    disabled={draftGlobalMode !== 'independent'}
                    onClick={() => setDraftPartyEngine(eng)}
                    className={`py-2.5 px-2 rounded-xl text-[11px] font-bold border transition-all ${
                      active
                        ? eng === 'builtin_webrtc'
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-500 border-transparent text-white shadow'
                          : 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] border-transparent text-white shadow'
                        : 'bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10'
                    } ${draftGlobalMode !== 'independent' ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    {getRtcEngineDisplayName(eng)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Streaming Engine */}
          <div className="rounded-2xl bg-black/30 border border-white/10 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-black text-white">
                <Video className="w-4 h-4 text-[#A855F7]" />
                <span>Live Streaming Server</span>
              </div>
              {draftGlobalMode !== 'independent' && (
                <span className="text-[10px] font-bold text-zinc-400">Controlled by Global Mode</span>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['agora', 'cloudflare_sfu', 'builtin_webrtc'] as RtcEngineId[]).map((eng) => {
                const active = effectiveDraftLive === eng;
                return (
                  <button
                    key={eng}
                    type="button"
                    disabled={draftGlobalMode !== 'independent'}
                    onClick={() => setDraftLiveEngine(eng)}
                    className={`py-2.5 px-2 rounded-xl text-[11px] font-bold border transition-all ${
                      active
                        ? eng === 'builtin_webrtc'
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-500 border-transparent text-white shadow'
                          : 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] border-transparent text-white shadow'
                        : 'bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10'
                    } ${draftGlobalMode !== 'independent' ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    {getRtcEngineDisplayName(eng)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Auto-Failover & Switch Reason */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-black/30 border border-white/10 p-4">
            <div>
              <div className="text-xs font-black text-white">Automatic Engine Failover</div>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                If the primary engine fails token/session startup, automatically route new joins to the healthy backup engine.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={draftAutoFailover}
              onClick={() => setDraftAutoFailover((prev) => !prev)}
              className={`w-12 h-6 rounded-full p-0.5 transition-colors shrink-0 cursor-pointer ${
                draftAutoFailover ? 'bg-emerald-500' : 'bg-zinc-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow transform transition-transform ${
                  draftAutoFailover ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-zinc-400">Switch Audit Note (Optional)</label>
            <input
              type="text"
              value={switchReason}
              onChange={(e) => setSwitchReason(e.target.value)}
              maxLength={140}
              placeholder="e.g., Moving Party Rooms to Cloudflare SFU for cost optimization"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#A855F7]"
            />
          </div>
        </div>

        {/* Switch Feedback / Rollback Banner */}
        {switchFeedback && (
          <div
            className={`rounded-2xl p-3.5 border text-xs flex items-start gap-2.5 ${
              switchFeedback.type === 'success'
                ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-200'
                : switchFeedback.type === 'rollback'
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                  : 'bg-rose-500/15 border-rose-500/35 text-rose-200'
            }`}
          >
            {switchFeedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <div className="font-bold">
                {switchFeedback.type === 'rollback'
                  ? 'Automatic Safety Rollback Triggered'
                  : switchFeedback.type === 'success'
                    ? 'Engine Configuration Updated Live'
                    : 'Switch Request Rejected'}
              </div>
              <div>{switchFeedback.message}</div>
            </div>
          </div>
        )}

        {/* Apply Switch Action */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="text-[11px] text-zinc-400">
            {hasPendingChanges
              ? 'Unsaved routing changes ready to validate & apply.'
              : 'Draft matches active live RTC routing.'}
          </div>
          <button
            type="button"
            onClick={() => void handleApplySwitch()}
            disabled={applyingSwitch || !hasPendingChanges}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white font-black text-xs shadow-lg shadow-[#7928CA]/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{applyingSwitch ? 'Validating & Applying…' : 'Validate & Apply Engine Switch'}</span>
          </button>
        </div>
      </div>

      {/* Real-Time Quality Telemetry Dashboard */}
      <div className="rounded-3xl bg-[#120A24] border border-white/10 p-5 space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Wifi className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-black text-white">Real-Time RTC Quality &amp; Reliability Telemetry</h3>
          </div>
          <span className="text-[11px] text-zinc-400">
            {health?.checkedAt ? `Updated ${formatTimestamp(health.checkedAt)}` : 'Waiting for report…'}
          </span>
        </div>

        {healthError && (
          <div className="rounded-2xl bg-rose-500/15 border border-rose-500/35 px-4 py-3 text-xs text-rose-200 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{healthError}</span>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl bg-black/35 border border-white/10 p-3.5">
            <div className="text-[10px] font-bold uppercase text-zinc-400">Connection Success</div>
            <div className="text-xl font-black text-emerald-400 font-mono mt-1">
              {health?.telemetry.successRatePct ?? 100}%
            </div>
            <div className="text-[10px] text-zinc-400 mt-0.5">
              {health?.telemetry.connectSuccesses ?? 0} ok / {health?.telemetry.connectFailures ?? 0} fail
            </div>
          </div>

          <div className="rounded-2xl bg-black/35 border border-white/10 p-3.5">
            <div className="text-[10px] font-bold uppercase text-zinc-400">Avg Latency (RTT)</div>
            <div className="text-xl font-black text-white font-mono mt-1">
              {health?.telemetry.avgLatencyMs != null ? `${health.telemetry.avgLatencyMs}ms` : '--'}
            </div>
            <div className="text-[10px] text-zinc-400 mt-0.5">
              Jitter: {health?.telemetry.avgJitterMs != null ? `${health.telemetry.avgJitterMs}ms` : '--'}
            </div>
          </div>

          <div className="rounded-2xl bg-black/35 border border-white/10 p-3.5">
            <div className="text-[10px] font-bold uppercase text-zinc-400">Avg Packet Loss</div>
            <div className="text-xl font-black text-white font-mono mt-1">
              {health?.telemetry.avgPacketLossPct != null ? `${health.telemetry.avgPacketLossPct}%` : '--'}
            </div>
            <div className="text-[10px] text-zinc-400 mt-0.5">
              Audio Interrupts: {health?.telemetry.audioInterrupts ?? 0}
            </div>
          </div>

          <div className="rounded-2xl bg-black/35 border border-white/10 p-3.5">
            <div className="text-[10px] font-bold uppercase text-zinc-400">Reconnects &amp; Failovers</div>
            <div className="text-xl font-black text-amber-300 font-mono mt-1">
              {health?.telemetry.reconnectSuccesses ?? 0} / {health?.telemetry.failoverCount ?? 0}
            </div>
            <div className="text-[10px] text-zinc-400 mt-0.5">
              Reconnect OK / Auto-Failovers
            </div>
          </div>
        </div>
      </div>

      {/* Switch History & Recent Error Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Switch History */}
        <div className="rounded-3xl bg-[#120A24] border border-white/10 p-5 space-y-3">
          <div className="flex items-center gap-2 border-b border-white/10 pb-2.5">
            <History className="w-4 h-4 text-[#A855F7]" />
            <h3 className="text-sm font-black text-white">Engine Switch History</h3>
          </div>
          {switchHistory.length === 0 ? (
            <div className="text-xs text-zinc-500 py-6 text-center">
              No engine switches recorded yet.
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {switchHistory.slice(0, 15).map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-2xl bg-black/35 border border-white/10 p-3 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-white truncate">{entry.switchedBy}</span>
                    <span className="text-[10px] text-zinc-400 font-mono shrink-0">
                      {formatTimestamp(entry.timestamp)}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-300">
                    <span>
                      Party: <strong>{getRtcEngineDisplayName(entry.from.partyEngine)}</strong>
                    </span>
                    <ArrowRight className="w-3 h-3 text-[#EC4899]" />
                    <strong className="text-emerald-300">{getRtcEngineDisplayName(entry.to.partyEngine)}</strong>
                    <span className="text-zinc-500">•</span>
                    <span>
                      Live: <strong>{getRtcEngineDisplayName(entry.from.liveEngine)}</strong>
                    </span>
                    <ArrowRight className="w-3 h-3 text-[#A855F7]" />
                    <strong className="text-cyan-300">{getRtcEngineDisplayName(entry.to.liveEngine)}</strong>
                  </div>
                  {entry.reason && <div className="text-[11px] text-zinc-400">{entry.reason}</div>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent RTC Error Logs */}
        <div className="rounded-3xl bg-[#120A24] border border-white/10 p-5 space-y-3">
          <div className="flex items-center gap-2 border-b border-white/10 pb-2.5">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <h3 className="text-sm font-black text-white">Recent RTC Error &amp; Failover Logs</h3>
          </div>
          {!health?.errorLogs || health.errorLogs.length === 0 ? (
            <div className="text-xs text-emerald-400/80 py-6 text-center">
              No recent RTC errors recorded.
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {health.errorLogs.slice(0, 20).map((log) => (
                <div
                  key={log.id}
                  className="rounded-2xl bg-rose-950/20 border border-rose-500/20 p-3 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-rose-300">
                      {log.engine === 'unknown' ? 'Unknown Engine' : getRtcEngineDisplayName(log.engine)} • {log.sessionType.toUpperCase()} ({log.code})
                    </span>
                    <span className="text-[10px] text-zinc-400 font-mono shrink-0">
                      {formatTimestamp(log.timestamp)}
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-300 break-words">{log.message}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
