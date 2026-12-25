import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Calendar,
  Clock,
  Cloud,
  Download,
  Radio,
  RefreshCw,
  Search,
  Server,
  Video,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  buildRtcUsageStatementCsv,
  fetchRtcUsageDashboardSnapshot,
  fetchRtcUsageRange,
  formatMinutesLabel,
  getAccountingCycleStartDateKey,
  getDaysAgoDateKey,
  getLocalDateKey,
  getMonthStartDateKey,
  saveRtcTrackingStartDateKey,
  type RtcUsageDashboardSnapshot,
  type RtcUsageSummaryTotals,
} from '../../services/rtcUsageService';

interface RtcUsageMinutesModuleProps {
  verifiedEmail: string;
  onToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

type PresetKey = 'today' | 'since_19th' | 'this_month' | 'last_30_days' | 'custom';

export const RtcUsageMinutesModule: React.FC<RtcUsageMinutesModuleProps> = ({
  verifiedEmail,
  onToast,
}) => {
  const todayKey = useMemo(() => getLocalDateKey(), []);
  const defaultCycleStart = useMemo(() => getAccountingCycleStartDateKey(), []);

  const [snapshot, setSnapshot] = useState<RtcUsageDashboardSnapshot | null>(null);
  const [statement, setStatement] = useState<RtcUsageSummaryTotals | null>(null);
  const [fromDate, setFromDate] = useState<string>(defaultCycleStart);
  const [toDate, setToDate] = useState<string>(todayKey);
  const [activePreset, setActivePreset] = useState<PresetKey>('since_19th');
  const [trackingStartInput, setTrackingStartInput] = useState<string>(defaultCycleStart);
  const [savingStartDate, setSavingStartDate] = useState(false);

  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadInitialDashboard = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const snap = await fetchRtcUsageDashboardSnapshot();
      setSnapshot(snap);
      setTrackingStartInput(snap.cycleStartKey);
      setFromDate(snap.cycleStartKey);
      setToDate(snap.todayKey);
      setActivePreset('since_19th');
      setStatement(snap.sinceCycleStart);
    } catch (err: any) {
      const msg = err instanceof Error ? err.message : 'Failed to load RTC usage minutes.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadInitialDashboard();
  }, [loadInitialDashboard]);

  const runRangeSearch = useCallback(
    async (start: string, end: string, preset: PresetKey) => {
      if (!start || !end) {
        onToast('Please select both From Date and To Date.', 'error');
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
      } catch (err: any) {
        const msg = err instanceof Error ? err.message : 'Could not fetch statement range.';
        setErrorMsg(msg);
        onToast(msg, 'error');
      } finally {
        setSearching(false);
      }
    },
    [onToast]
  );

  const handleApplyPreset = (preset: Exclude<PresetKey, 'custom'>) => {
    const nowKey = getLocalDateKey();
    if (preset === 'today') {
      void runRangeSearch(nowKey, nowKey, 'today');
    } else if (preset === 'since_19th') {
      const cycleStart = snapshot?.cycleStartKey || getAccountingCycleStartDateKey();
      void runRangeSearch(cycleStart, nowKey, 'since_19th');
    } else if (preset === 'this_month') {
      void runRangeSearch(getMonthStartDateKey(), nowKey, 'this_month');
    } else if (preset === 'last_30_days') {
      void runRangeSearch(getDaysAgoDateKey(29), nowKey, 'last_30_days');
    }
  };

  const handleSaveTrackingStart = async () => {
    if (!trackingStartInput) return;
    setSavingStartDate(true);
    try {
      await saveRtcTrackingStartDateKey(trackingStartInput, verifiedEmail);
      onToast(`Accounting cycle start date saved (${trackingStartInput} 12:00 AM).`, 'success');
      await loadInitialDashboard();
    } catch (err: any) {
      onToast(err instanceof Error ? err.message : 'Failed to save start date.', 'error');
    } finally {
      setSavingStartDate(false);
    }
  };

  const handleExportCsv = () => {
    if (!statement) return;
    try {
      const csv = buildRtcUsageStatementCsv(statement);
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `rtc-usage-statement_${statement.fromDateKey}_to_${statement.toDateKey}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      onToast('RTC usage CSV statement downloaded.', 'success');
    } catch {
      onToast('Unable to export CSV statement.', 'error');
    }
  };

  const agoraPct = useMemo(() => {
    if (!statement || statement.totalMinutes <= 0) return 0;
    return Math.min(100, Math.round((statement.totalAgoraMinutes / statement.totalMinutes) * 100));
  }, [statement]);

  const cloudflarePct = useMemo(() => {
    if (!statement || statement.totalMinutes <= 0) return 0;
    return Math.min(
      Math.max(0, 100 - agoraPct),
      Math.round((statement.totalCloudflareMinutes / statement.totalMinutes) * 100)
    );
  }, [statement, agoraPct]);

  const builtinPct = useMemo(() => {
    if (!statement || statement.totalMinutes <= 0) return 0;
    return Math.max(0, 100 - agoraPct - cloudflarePct);
  }, [statement, agoraPct, cloudflarePct]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-br from-[#131325] via-[#10101D] to-[#17112A] border border-white/10 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center">
                <Clock className="w-5 h-5 text-cyan-300" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-white tracking-tight">
                  RTC Minutes & Usage Accounting
                </h2>
                <p className="text-xs text-white/60">
                  Unified Party Audio & Live Video participant-minute billing across Agora RTC, Cloudflare SFU & Built-in WebRTC
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadInitialDashboard()}
              disabled={loading || searching}
              className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white/85 flex items-center gap-1.5 transition disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading || searching ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={!statement}
              className="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-xs font-bold text-emerald-200 flex items-center gap-1.5 transition disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Accounting Baseline Start Date Control (Default: 19th 12:00 AM) */}
        <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-white/75">
            <Calendar className="w-4 h-4 text-amber-300 shrink-0" />
            <span>
              Cycle Accounting Baseline (12:00 AM Midnight):{' '}
              <strong className="text-amber-300 font-mono">
                {snapshot?.cycleStartKey || defaultCycleStart} 00:00
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={trackingStartInput}
              max={todayKey}
              onChange={(e) => setTrackingStartInput(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
            <button
              type="button"
              onClick={handleSaveTrackingStart}
              disabled={savingStartDate || !trackingStartInput}
              className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/30 text-xs font-bold text-cyan-200 transition disabled:opacity-40"
            >
              {savingStartDate ? 'Saving...' : 'Set Start Date'}
            </button>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-2xl bg-red-500/15 border border-red-400/30 p-3.5 flex items-center gap-2.5 text-xs text-red-200">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Executive KPI Cards: Today, Since 19th Cycle, This Month */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {/* Today's Usage */}
        <div className="rounded-2xl bg-[#111122] border border-cyan-500/25 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
              Today&apos;s Usage
            </span>
            <span className="text-[11px] font-mono text-white/45">{snapshot?.todayKey || todayKey}</span>
          </div>
          <p className="mt-2 text-2xl font-black text-white">
            {loading ? '...' : formatMinutesLabel(snapshot?.today.totalMinutes || 0)}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-xl bg-white/[0.04] border border-white/5 px-2.5 py-2">
              <div className="flex items-center gap-1 text-violet-300 font-semibold">
                <Radio className="w-3 h-3" /> Party Audio
              </div>
              <div className="text-white font-bold mt-0.5">
                {loading ? '...' : `${(snapshot?.today.partyAudioMinutes || 0).toFixed(1)} min`}
              </div>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/5 px-2.5 py-2">
              <div className="flex items-center gap-1 text-pink-300 font-semibold">
                <Video className="w-3 h-3" /> Live Video
              </div>
              <div className="text-white font-bold mt-0.5">
                {loading ? '...' : `${(snapshot?.today.liveVideoMinutes || 0).toFixed(1)} min`}
              </div>
            </div>
          </div>
        </div>

        {/* Active Cycle (Since 19th Midnight) */}
        <div className="rounded-2xl bg-[#111122] border border-amber-500/25 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Since 19th Cycle
            </span>
            <span className="text-[11px] font-mono text-white/45">
              {snapshot?.cycleStartKey || defaultCycleStart} → Now
            </span>
          </div>
          <p className="mt-2 text-2xl font-black text-white">
            {loading ? '...' : formatMinutesLabel(snapshot?.sinceCycleStart.totalMinutes || 0)}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-xl bg-white/[0.04] border border-white/5 px-2.5 py-2">
              <div className="flex items-center gap-1 text-violet-300 font-semibold">
                <Radio className="w-3 h-3" /> Party Audio
              </div>
              <div className="text-white font-bold mt-0.5">
                {loading ? '...' : `${(snapshot?.sinceCycleStart.partyAudioMinutes || 0).toFixed(1)} min`}
              </div>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/5 px-2.5 py-2">
              <div className="flex items-center gap-1 text-pink-300 font-semibold">
                <Video className="w-3 h-3" /> Live Video
              </div>
              <div className="text-white font-bold mt-0.5">
                {loading ? '...' : `${(snapshot?.sinceCycleStart.liveVideoMinutes || 0).toFixed(1)} min`}
              </div>
            </div>
          </div>
        </div>

        {/* Calendar Month Statement */}
        <div className="rounded-2xl bg-[#111122] border border-emerald-500/25 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              This Month Total
            </span>
            <span className="text-[11px] font-mono text-white/45">
              {(snapshot?.monthStartKey || getMonthStartDateKey()).slice(0, 7)}
            </span>
          </div>
          <p className="mt-2 text-2xl font-black text-white">
            {loading ? '...' : formatMinutesLabel(snapshot?.thisMonth.totalMinutes || 0)}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-xl bg-white/[0.04] border border-white/5 px-2.5 py-2">
              <div className="flex items-center gap-1 text-cyan-300 font-semibold">
                <Server className="w-3 h-3" /> Agora RTC
              </div>
              <div className="text-white font-bold mt-0.5">
                {loading ? '...' : `${(snapshot?.thisMonth.totalAgoraMinutes || 0).toFixed(1)} min`}
              </div>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/5 px-2.5 py-2">
              <div className="flex items-center gap-1 text-orange-300 font-semibold">
                <Cloud className="w-3 h-3" /> Cloudflare
              </div>
              <div className="text-white font-bold mt-0.5">
                {loading ? '...' : `${(snapshot?.thisMonth.totalCloudflareMinutes || 0).toFixed(1)} min`}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Date-Range Statement Search & Filter Panel */}
      <div className="rounded-3xl bg-[#10101D] border border-white/10 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Search className="w-4 h-4 text-cyan-300" />
              Date-Range Usage Statement Search
            </h3>
            <p className="text-[11px] text-white/55 mt-0.5">
              Search any custom start & end date to inspect Party Audio, Live Video, Agora, and Cloudflare SFU minutes
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'today', label: 'Today' },
                { id: 'since_19th', label: 'Since 19th' },
                { id: 'this_month', label: 'This Month' },
                { id: 'last_30_days', label: 'Last 30 Days' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleApplyPreset(btn.id)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                  activePreset === btn.id
                    ? 'bg-cyan-500/25 border-cyan-400/50 text-cyan-100'
                    : 'bg-white/5 border-white/10 text-white/65 hover:text-white hover:bg-white/10'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Manual From / To Date Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-bold text-white/65 mb-1">From Date</label>
            <input
              type="date"
              value={fromDate}
              max={todayKey}
              onChange={(e) => {
                setFromDate(e.target.value);
                setActivePreset('custom');
              }}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-white/65 mb-1">To Date</label>
            <input
              type="date"
              value={toDate}
              max={todayKey}
              onChange={(e) => {
                setToDate(e.target.value);
                setActivePreset('custom');
              }}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
          </div>
          <button
            type="button"
            onClick={() => void runRangeSearch(fromDate, toDate, 'custom')}
            disabled={searching || !fromDate || !toDate}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:brightness-110 text-xs font-extrabold text-white flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            <Search className="w-3.5 h-3.5" />
            {searching ? 'Loading Statement...' : 'Search Statement'}
          </button>
        </div>

        {/* Selected Range Totals Breakdown */}
        {statement && (
          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3">
                <div className="text-[10px] font-bold uppercase text-white/55">Grand Total</div>
                <div className="text-base font-black text-white mt-1">
                  {statement.totalMinutes.toLocaleString(undefined, { maximumFractionDigits: 2 })} min
                </div>
                <div className="text-[10px] text-white/45 mt-0.5">
                  {statement.daysWithActivity} active day{statement.daysWithActivity === 1 ? '' : 's'}
                </div>
              </div>

              <div className="rounded-2xl bg-violet-500/10 border border-violet-400/25 p-3">
                <div className="text-[10px] font-bold uppercase text-violet-300 flex items-center gap-1">
                  <Radio className="w-3 h-3" /> Party Audio
                </div>
                <div className="text-base font-black text-white mt-1">
                  {statement.partyAudioMinutes.toLocaleString(undefined, { maximumFractionDigits: 2 })} min
                </div>
                <div className="text-[10px] text-violet-200/70 mt-0.5">
                  A {statement.partyAgoraMinutes.toFixed(1)} • CF {statement.partyCloudflareMinutes.toFixed(1)} • WebRTC{' '}
                  {statement.partyBuiltinWebrtcMinutes.toFixed(1)}
                </div>
              </div>

              <div className="rounded-2xl bg-pink-500/10 border border-pink-400/25 p-3">
                <div className="text-[10px] font-bold uppercase text-pink-300 flex items-center gap-1">
                  <Video className="w-3 h-3" /> Live Video
                </div>
                <div className="text-base font-black text-white mt-1">
                  {statement.liveVideoMinutes.toLocaleString(undefined, { maximumFractionDigits: 2 })} min
                </div>
                <div className="text-[10px] text-pink-200/70 mt-0.5">
                  A {statement.liveAgoraMinutes.toFixed(1)} • CF {statement.liveCloudflareMinutes.toFixed(1)} • WebRTC{' '}
                  {statement.liveBuiltinWebrtcMinutes.toFixed(1)}
                </div>
              </div>

              <div className="rounded-2xl bg-cyan-500/10 border border-cyan-400/25 p-3">
                <div className="text-[10px] font-bold uppercase text-cyan-300 flex items-center gap-1">
                  <Server className="w-3 h-3" /> Agora Total
                </div>
                <div className="text-base font-black text-white mt-1">
                  {statement.totalAgoraMinutes.toLocaleString(undefined, { maximumFractionDigits: 2 })} min
                </div>
                <div className="text-[10px] text-cyan-200/70 mt-0.5">{agoraPct}% of total</div>
              </div>

              <div className="rounded-2xl bg-orange-500/10 border border-orange-400/25 p-3">
                <div className="text-[10px] font-bold uppercase text-orange-300 flex items-center gap-1">
                  <Cloud className="w-3 h-3" /> Cloudflare SFU
                </div>
                <div className="text-base font-black text-white mt-1">
                  {statement.totalCloudflareMinutes.toLocaleString(undefined, { maximumFractionDigits: 2 })} min
                </div>
                <div className="text-[10px] text-orange-200/70 mt-0.5">{cloudflarePct}% of total</div>
              </div>

              <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/25 p-3">
                <div className="text-[10px] font-bold uppercase text-emerald-300 flex items-center gap-1">
                  <Activity className="w-3 h-3" /> Built-in WebRTC
                </div>
                <div className="text-base font-black text-white mt-1">
                  {statement.totalBuiltinWebrtcMinutes.toLocaleString(undefined, { maximumFractionDigits: 2 })} min
                </div>
                <div className="text-[10px] text-emerald-200/70 mt-0.5">{builtinPct}% (Zero Cost)</div>
              </div>
            </div>

            {/* Visual Server Distribution Bar */}
            <div className="rounded-2xl bg-black/30 border border-white/10 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] mb-1.5">
                <span className="font-bold text-cyan-300">
                  Agora RTC: {statement.totalAgoraMinutes.toFixed(1)} min ({agoraPct}%)
                </span>
                <span className="font-bold text-orange-300">
                  Cloudflare SFU: {statement.totalCloudflareMinutes.toFixed(1)} min ({cloudflarePct}%)
                </span>
                <span className="font-bold text-emerald-300">
                  Built-in WebRTC: {statement.totalBuiltinWebrtcMinutes.toFixed(1)} min ({builtinPct}%)
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden flex">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
                  style={{ width: `${agoraPct}%` }}
                />
                <div
                  className="h-full bg-gradient-to-r from-orange-400 to-amber-500 transition-all duration-300"
                  style={{ width: `${cloudflarePct}%` }}
                />
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-300"
                  style={{ width: `${builtinPct}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Daily Breakdown Statement Table */}
        <div className="rounded-2xl border border-white/10 overflow-hidden bg-black/25">
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-emerald-300" />
              Daily Statement ({statement?.fromDateKey || fromDate} to {statement?.toDateKey || toDate})
            </span>
            <span className="text-[11px] text-white/50">
              {statement?.rows.length || 0} recorded day{(statement?.rows.length || 0) === 1 ? '' : 's'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-[10px] font-bold uppercase tracking-wider text-white/55">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Party Audio</th>
                  <th className="py-2.5 px-3">Live Video</th>
                  <th className="py-2.5 px-3">Agora RTC</th>
                  <th className="py-2.5 px-3">Cloudflare SFU</th>
                  <th className="py-2.5 px-3">Built-in WebRTC</th>
                  <th className="py-2.5 px-3 text-right">Total Minutes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs">
                {!statement || statement.rows.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 px-4 text-center text-white/45">
                      <CheckCircle2 className="w-5 h-5 mx-auto mb-1.5 text-white/30" />
                      No RTC minutes recorded in this date range yet. Active Party Room & Live Stream minutes
                      automatically accumulate every 60 seconds across Agora, Cloudflare SFU & Built-in WebRTC.
                    </td>
                  </tr>
                ) : (
                  statement.rows.map((row) => {
                    const rowAgora = row.partyAgoraMinutes + row.liveAgoraMinutes;
                    const rowCf = row.partyCloudflareMinutes + row.liveCloudflareMinutes;
                    const rowBuiltin = row.partyBuiltinWebrtcMinutes + row.liveBuiltinWebrtcMinutes;
                    return (
                      <tr key={row.dateKey} className="hover:bg-white/[0.03] transition">
                        <td className="py-2.5 px-3 font-mono font-bold text-white whitespace-nowrap">
                          {row.dateKey}
                          {row.dateKey === todayKey && (
                            <span className="ml-1.5 px-1.5 py-0.5 rounded bg-cyan-500/20 text-[9px] text-cyan-300 font-sans">
                              TODAY
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <div className="font-bold text-violet-200">{row.partyAudioMinutes.toFixed(2)} min</div>
                          <div className="text-[10px] text-white/45">
                            A: {row.partyAgoraMinutes.toFixed(1)} | CF: {row.partyCloudflareMinutes.toFixed(1)} | W:{' '}
                            {row.partyBuiltinWebrtcMinutes.toFixed(1)}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <div className="font-bold text-pink-200">{row.liveVideoMinutes.toFixed(2)} min</div>
                          <div className="text-[10px] text-white/45">
                            A: {row.liveAgoraMinutes.toFixed(1)} | CF: {row.liveCloudflareMinutes.toFixed(1)} | W:{' '}
                            {row.liveBuiltinWebrtcMinutes.toFixed(1)}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-cyan-300 whitespace-nowrap">
                          {rowAgora.toFixed(2)} min
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-orange-300 whitespace-nowrap">
                          {rowCf.toFixed(2)} min
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-emerald-300 whitespace-nowrap">
                          {rowBuiltin.toFixed(2)} min
                        </td>
                        <td className="py-2.5 px-3 text-right font-black text-white whitespace-nowrap">
                          {row.totalMinutes.toFixed(2)} min
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
