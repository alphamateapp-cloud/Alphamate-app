import {
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  setDoc,
  where,
} from 'firebase/firestore';
import { auth, db } from './firebase';
import type { RtcEngineId } from '../types';

export type RtcUsageMode = 'party_audio' | 'live_video';

export interface RtcUsageDailyRecord {
  dateKey: string; // YYYY-MM-DD (local midnight 00:00 cycle)
  monthKey: string; // YYYY-MM
  partyAudioMinutes: number;
  partyAgoraMinutes: number;
  partyCloudflareMinutes: number;
  partyBuiltinWebrtcMinutes: number;
  liveVideoMinutes: number;
  liveAgoraMinutes: number;
  liveCloudflareMinutes: number;
  liveBuiltinWebrtcMinutes: number;
  totalMinutes: number;
  partySessionsCount: number;
  liveSessionsCount: number;
  updatedAt: string;
  updatedAtMs: number;
}

export interface RtcUsageSummaryTotals {
  fromDateKey: string;
  toDateKey: string;
  partyAudioMinutes: number;
  partyAgoraMinutes: number;
  partyCloudflareMinutes: number;
  partyBuiltinWebrtcMinutes: number;
  liveVideoMinutes: number;
  liveAgoraMinutes: number;
  liveCloudflareMinutes: number;
  liveBuiltinWebrtcMinutes: number;
  totalAgoraMinutes: number;
  totalCloudflareMinutes: number;
  totalBuiltinWebrtcMinutes: number;
  totalMinutes: number;
  partySessionsCount: number;
  liveSessionsCount: number;
  daysWithActivity: number;
  rows: RtcUsageDailyRecord[];
}

export interface RtcUsageDashboardSnapshot {
  trackingStartDateKey: string;
  todayKey: string;
  monthStartKey: string;
  cycleStartKey: string;
  today: RtcUsageDailyRecord;
  sinceCycleStart: RtcUsageSummaryTotals;
  thisMonth: RtcUsageSummaryTotals;
}

const DATE_KEY_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const HEARTBEAT_INTERVAL_MS = 60_000; // Flush every 60s (quota-friendly)
const MIN_FLUSH_SECONDS = 3; // Ignore ultra-short <3s blips
const MAX_DELTA_MINUTES_PER_FLUSH = 10; // Hard anti-tamper clamp matched by firestore.rules
const TRACKING_ANCHOR_DAY = 19; // Accounting cycle starts on 19th 12:00 AM

function pad2(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

export function getLocalDateKey(date: Date = new Date()): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function getLocalMonthKey(date: Date = new Date()): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`;
}

/**
 * Returns the 19th-of-month midnight (12:00 AM) baseline date key for the active accounting cycle.
 * Example: On the 20th of a month -> YYYY-MM-19. On the 5th of a month -> previous month's YYYY-MM-19.
 */
export function getAccountingCycleStartDateKey(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-indexed
  const day = now.getDate();
  if (day >= TRACKING_ANCHOR_DAY) {
    return `${year}-${pad2(month + 1)}-${pad2(TRACKING_ANCHOR_DAY)}`;
  }
  const prevMonthDate = new Date(year, month - 1, TRACKING_ANCHOR_DAY);
  return getLocalDateKey(prevMonthDate);
}

export function getMonthStartDateKey(now: Date = new Date()): string {
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-01`;
}

export function getDaysAgoDateKey(daysAgo: number, now: Date = new Date()): string {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - Math.max(0, Math.floor(daysAgo)));
  return getLocalDateKey(d);
}

export function isValidDateKey(value: string): boolean {
  return DATE_KEY_REGEX.test(String(value || '').trim());
}

function roundMinutes(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.round(value * 100) / 100;
}

export function createEmptyDailyRecord(dateKey: string): RtcUsageDailyRecord {
  const safeKey = isValidDateKey(dateKey) ? dateKey : getLocalDateKey();
  return {
    dateKey: safeKey,
    monthKey: safeKey.slice(0, 7),
    partyAudioMinutes: 0,
    partyAgoraMinutes: 0,
    partyCloudflareMinutes: 0,
    partyBuiltinWebrtcMinutes: 0,
    liveVideoMinutes: 0,
    liveAgoraMinutes: 0,
    liveCloudflareMinutes: 0,
    liveBuiltinWebrtcMinutes: 0,
    totalMinutes: 0,
    partySessionsCount: 0,
    liveSessionsCount: 0,
    updatedAt: '',
    updatedAtMs: 0,
  };
}

function normalizeDailyDoc(raw: Record<string, any>, fallbackDateKey: string): RtcUsageDailyRecord {
  const dateKey = isValidDateKey(String(raw?.dateKey || '')) ? String(raw.dateKey) : fallbackDateKey;
  const partyAgora = roundMinutes(Number(raw?.partyAgoraMinutes ?? 0));
  const partyCf = roundMinutes(Number(raw?.partyCloudflareMinutes ?? 0));
  const partyBuiltin = roundMinutes(Number(raw?.partyBuiltinWebrtcMinutes ?? 0));
  const partyAudio = roundMinutes(
    Math.max(Number(raw?.partyAudioMinutes ?? 0), partyAgora + partyCf + partyBuiltin)
  );
  const liveAgora = roundMinutes(Number(raw?.liveAgoraMinutes ?? 0));
  const liveCf = roundMinutes(Number(raw?.liveCloudflareMinutes ?? 0));
  const liveBuiltin = roundMinutes(Number(raw?.liveBuiltinWebrtcMinutes ?? 0));
  const liveVideo = roundMinutes(
    Math.max(Number(raw?.liveVideoMinutes ?? 0), liveAgora + liveCf + liveBuiltin)
  );
  const totalMinutes = roundMinutes(Math.max(Number(raw?.totalMinutes ?? 0), partyAudio + liveVideo));

  return {
    dateKey,
    monthKey: typeof raw?.monthKey === 'string' && raw.monthKey.length === 7 ? raw.monthKey : dateKey.slice(0, 7),
    partyAudioMinutes: partyAudio,
    partyAgoraMinutes: partyAgora,
    partyCloudflareMinutes: partyCf,
    partyBuiltinWebrtcMinutes: partyBuiltin,
    liveVideoMinutes: liveVideo,
    liveAgoraMinutes: liveAgora,
    liveCloudflareMinutes: liveCf,
    liveBuiltinWebrtcMinutes: liveBuiltin,
    totalMinutes,
    partySessionsCount: Math.max(0, Math.floor(Number(raw?.partySessionsCount ?? 0))),
    liveSessionsCount: Math.max(0, Math.floor(Number(raw?.liveSessionsCount ?? 0))),
    updatedAt: typeof raw?.updatedAt === 'string' ? raw.updatedAt : '',
    updatedAtMs: Math.max(0, Number(raw?.updatedAtMs ?? 0)),
  };
}

export function summarizeRtcUsageRows(
  rows: RtcUsageDailyRecord[],
  fromDateKey: string,
  toDateKey: string
): RtcUsageSummaryTotals {
  let partyAudioMinutes = 0;
  let partyAgoraMinutes = 0;
  let partyCloudflareMinutes = 0;
  let partyBuiltinWebrtcMinutes = 0;
  let liveVideoMinutes = 0;
  let liveAgoraMinutes = 0;
  let liveCloudflareMinutes = 0;
  let liveBuiltinWebrtcMinutes = 0;
  let partySessionsCount = 0;
  let liveSessionsCount = 0;
  let daysWithActivity = 0;

  for (const row of rows) {
    partyAudioMinutes += row.partyAudioMinutes;
    partyAgoraMinutes += row.partyAgoraMinutes;
    partyCloudflareMinutes += row.partyCloudflareMinutes;
    partyBuiltinWebrtcMinutes += row.partyBuiltinWebrtcMinutes || 0;
    liveVideoMinutes += row.liveVideoMinutes;
    liveAgoraMinutes += row.liveAgoraMinutes;
    liveCloudflareMinutes += row.liveCloudflareMinutes;
    liveBuiltinWebrtcMinutes += row.liveBuiltinWebrtcMinutes || 0;
    partySessionsCount += row.partySessionsCount;
    liveSessionsCount += row.liveSessionsCount;
    if (row.totalMinutes > 0 || row.partySessionsCount > 0 || row.liveSessionsCount > 0) {
      daysWithActivity += 1;
    }
  }

  const sortedRows = [...rows].sort((a, b) => b.dateKey.localeCompare(a.dateKey));

  return {
    fromDateKey,
    toDateKey,
    partyAudioMinutes: roundMinutes(partyAudioMinutes),
    partyAgoraMinutes: roundMinutes(partyAgoraMinutes),
    partyCloudflareMinutes: roundMinutes(partyCloudflareMinutes),
    partyBuiltinWebrtcMinutes: roundMinutes(partyBuiltinWebrtcMinutes),
    liveVideoMinutes: roundMinutes(liveVideoMinutes),
    liveAgoraMinutes: roundMinutes(liveAgoraMinutes),
    liveCloudflareMinutes: roundMinutes(liveCloudflareMinutes),
    liveBuiltinWebrtcMinutes: roundMinutes(liveBuiltinWebrtcMinutes),
    totalAgoraMinutes: roundMinutes(partyAgoraMinutes + liveAgoraMinutes),
    totalCloudflareMinutes: roundMinutes(partyCloudflareMinutes + liveCloudflareMinutes),
    totalBuiltinWebrtcMinutes: roundMinutes(partyBuiltinWebrtcMinutes + liveBuiltinWebrtcMinutes),
    totalMinutes: roundMinutes(partyAudioMinutes + liveVideoMinutes),
    partySessionsCount,
    liveSessionsCount,
    daysWithActivity,
    rows: sortedRows,
  };
}

/**
 * Atomically increments daily RTC usage minutes in Firestore (`/rtcUsageDaily/{YYYY-MM-DD}`).
 * Safe and silent: metering failures never interrupt active Party Rooms or Live Streams.
 */
export async function recordRtcUsageDelta(params: {
  mode: RtcUsageMode;
  engine: RtcEngineId;
  minutes: number;
  sessionStarted?: boolean;
  date?: Date;
}): Promise<void> {
  if (!auth.currentUser) return;
  const clampedMinutes = roundMinutes(
    Math.min(MAX_DELTA_MINUTES_PER_FLUSH, Math.max(0, Number(params.minutes) || 0))
  );
  if (clampedMinutes <= 0 && !params.sessionStarted) return;

  const now = params.date || new Date();
  const dateKey = getLocalDateKey(now);
  const monthKey = getLocalMonthKey(now);
  const nowIso = now.toISOString();
  const nowMs = now.getTime();

  const payload: Record<string, any> = {
    dateKey,
    monthKey,
    updatedAt: nowIso,
    updatedAtMs: nowMs,
  };

  if (clampedMinutes > 0) {
    payload.totalMinutes = increment(clampedMinutes);
    if (params.mode === 'party_audio') {
      payload.partyAudioMinutes = increment(clampedMinutes);
      if (params.engine === 'agora') {
        payload.partyAgoraMinutes = increment(clampedMinutes);
      } else if (params.engine === 'builtin_webrtc') {
        payload.partyBuiltinWebrtcMinutes = increment(clampedMinutes);
      } else {
        payload.partyCloudflareMinutes = increment(clampedMinutes);
      }
    } else {
      payload.liveVideoMinutes = increment(clampedMinutes);
      if (params.engine === 'agora') {
        payload.liveAgoraMinutes = increment(clampedMinutes);
      } else if (params.engine === 'builtin_webrtc') {
        payload.liveBuiltinWebrtcMinutes = increment(clampedMinutes);
      } else {
        payload.liveCloudflareMinutes = increment(clampedMinutes);
      }
    }
  }

  if (params.sessionStarted) {
    if (params.mode === 'party_audio') {
      payload.partySessionsCount = increment(1);
    } else {
      payload.liveSessionsCount = increment(1);
    }
  }

  try {
    await setDoc(doc(db, 'rtcUsageDaily', dateKey), payload, { merge: true });
  } catch (err) {
    // Metering must never disrupt active audio/video calls
    console.warn('[RtcUsage] Failed to record RTC minutes delta:', err);
  }
}

interface ActiveMeterSession {
  key: string;
  mode: RtcUsageMode;
  engine: RtcEngineId;
  lastFlushedAtMs: number;
  sessionCounted: boolean;
}

/**
 * Lightweight participant-minute tracker wired directly into PartyRtcRouter and LiveRtcRouter.
 * Tracks active Party Audio and Live Video time identically across Agora RTC and Cloudflare SFU,
 * flushing once every 60 seconds and immediately upon disconnect / engine failover / app close.
 */
class RtcUsageTracker {
  private sessions = new Map<string, ActiveMeterSession>();
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private lifecycleBound = false;

  private ensureLifecycleHooks(): void {
    if (this.lifecycleBound || typeof window === 'undefined') return;
    this.lifecycleBound = true;

    const handleFlush = () => {
      this.flushAllActiveSessions(false);
    };
    window.addEventListener('pagehide', handleFlush);
    window.addEventListener('beforeunload', handleFlush);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        this.flushAllActiveSessions(false);
      }
    });
  }

  private ensureHeartbeat(): void {
    if (this.heartbeatTimer || this.sessions.size === 0) return;
    this.heartbeatTimer = setInterval(() => {
      this.flushAllActiveSessions(false);
    }, HEARTBEAT_INTERVAL_MS);
  }

  private stopHeartbeatIfIdle(): void {
    if (this.sessions.size === 0 && this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  public startSession(key: string, mode: RtcUsageMode, engine: RtcEngineId): void {
    if (!key) return;
    this.ensureLifecycleHooks();

    const existing = this.sessions.get(key);
    if (existing) {
      if (existing.engine === engine && existing.mode === mode) {
        return; // Already metering this exact session
      }
      // Engine switched (e.g., auto-failover): flush elapsed minutes under previous engine first
      this.flushSession(existing, true);
    }

    this.sessions.set(key, {
      key,
      mode,
      engine,
      lastFlushedAtMs: Date.now(),
      sessionCounted: false,
    });
    this.ensureHeartbeat();
  }

  public stopSession(key: string): void {
    if (!key) return;
    const existing = this.sessions.get(key);
    if (!existing) return;
    this.sessions.delete(key);
    this.flushSession(existing, true);
    this.stopHeartbeatIfIdle();
  }

  public stopSessionsByPrefix(prefix: string): void {
    for (const [key, session] of Array.from(this.sessions.entries())) {
      if (key.startsWith(prefix)) {
        this.sessions.delete(key);
        this.flushSession(session, true);
      }
    }
    this.stopHeartbeatIfIdle();
  }

  private flushSession(session: ActiveMeterSession, isFinalFlush: boolean): void {
    const nowMs = Date.now();
    const elapsedMs = Math.max(0, nowMs - session.lastFlushedAtMs);
    const elapsedSec = elapsedMs / 1000;

    if (elapsedSec < MIN_FLUSH_SECONDS && !(isFinalFlush && session.sessionCounted)) {
      return;
    }

    session.lastFlushedAtMs = nowMs;
    const rawMinutes = elapsedSec / 60;
    const minutes = roundMinutes(Math.min(MAX_DELTA_MINUTES_PER_FLUSH, rawMinutes));
    const shouldCountSession = !session.sessionCounted && elapsedSec >= MIN_FLUSH_SECONDS;
    if (shouldCountSession) {
      session.sessionCounted = true;
    }

    if (minutes > 0 || shouldCountSession) {
      void recordRtcUsageDelta({
        mode: session.mode,
        engine: session.engine,
        minutes,
        sessionStarted: shouldCountSession,
        date: new Date(nowMs),
      });
    }
  }

  public flushAllActiveSessions(stopAll = false): void {
    for (const [key, session] of Array.from(this.sessions.entries())) {
      this.flushSession(session, stopAll);
      if (stopAll) {
        this.sessions.delete(key);
      }
    }
    if (stopAll) {
      this.stopHeartbeatIfIdle();
    }
  }
}

export const rtcUsageTracker = new RtcUsageTracker();

// ============================================================================
// ADMIN STATEMENT & REPORTING QUERIES
// ============================================================================

const USAGE_CONFIG_DOC_ID = 'rtc_usage_config';

export async function getRtcTrackingStartDateKey(): Promise<string> {
  const defaultCycleStart = getAccountingCycleStartDateKey();
  try {
    const snap = await getDoc(doc(db, 'appSettings', USAGE_CONFIG_DOC_ID));
    if (snap.exists()) {
      const configured = String(snap.data()?.trackingStartDateKey || '').trim();
      if (isValidDateKey(configured)) {
        return configured;
      }
    }
  } catch {
    // Fallback to default 19th midnight cycle
  }
  return defaultCycleStart;
}

export async function saveRtcTrackingStartDateKey(
  trackingStartDateKey: string,
  updatedByEmail: string
): Promise<void> {
  if (!isValidDateKey(trackingStartDateKey)) {
    throw new Error('Invalid start date format. Expected YYYY-MM-DD.');
  }
  await setDoc(
    doc(db, 'appSettings', USAGE_CONFIG_DOC_ID),
    {
      trackingStartDateKey,
      anchorDayOfMonth: TRACKING_ANCHOR_DAY,
      updatedBy: updatedByEmail,
      updatedAt: new Date().toISOString(),
      updatedAtMs: Date.now(),
    },
    { merge: true }
  );
}

export async function fetchRtcUsageRange(
  fromDateKey: string,
  toDateKey: string
): Promise<RtcUsageSummaryTotals> {
  const safeFrom = isValidDateKey(fromDateKey) ? fromDateKey : getAccountingCycleStartDateKey();
  const safeTo = isValidDateKey(toDateKey) ? toDateKey : getLocalDateKey();
  const [startKey, endKey] = safeFrom <= safeTo ? [safeFrom, safeTo] : [safeTo, safeFrom];

  const q = query(
    collection(db, 'rtcUsageDaily'),
    where('dateKey', '>=', startKey),
    where('dateKey', '<=', endKey),
    orderBy('dateKey', 'asc'),
    limit(400)
  );
  const snap = await getDocs(q);
  const rows: RtcUsageDailyRecord[] = snap.docs.map((d) =>
    normalizeDailyDoc(d.data() as Record<string, any>, d.id)
  );
  return summarizeRtcUsageRows(rows, startKey, endKey);
}

export async function fetchRtcUsageDashboardSnapshot(): Promise<RtcUsageDashboardSnapshot> {
  const now = new Date();
  const todayKey = getLocalDateKey(now);
  const monthStartKey = getMonthStartDateKey(now);
  const defaultCycleStart = getAccountingCycleStartDateKey(now);
  const trackingStartDateKey = await getRtcTrackingStartDateKey();
  const cycleStartKey =
    trackingStartDateKey && trackingStartDateKey <= todayKey
      ? trackingStartDateKey
      : defaultCycleStart;

  const earliestFetchKey = monthStartKey < cycleStartKey ? monthStartKey : cycleStartKey;
  const combined = await fetchRtcUsageRange(earliestFetchKey, todayKey);

  const todayRow =
    combined.rows.find((r) => r.dateKey === todayKey) || createEmptyDailyRecord(todayKey);

  const cycleRows = combined.rows.filter(
    (r) => r.dateKey >= cycleStartKey && r.dateKey <= todayKey
  );
  const monthRows = combined.rows.filter(
    (r) => r.dateKey >= monthStartKey && r.dateKey <= todayKey
  );

  return {
    trackingStartDateKey: cycleStartKey,
    todayKey,
    monthStartKey,
    cycleStartKey,
    today: todayRow,
    sinceCycleStart: summarizeRtcUsageRows(cycleRows, cycleStartKey, todayKey),
    thisMonth: summarizeRtcUsageRows(monthRows, monthStartKey, todayKey),
  };
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  // Neutralize spreadsheet formula injection (=, +, -, @, tab, CR)
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(neutralized)) {
    return `"${neutralized.replace(/"/g, '""')}"`;
  }
  return neutralized;
}

export function buildRtcUsageStatementCsv(summary: RtcUsageSummaryTotals): string {
  const header = [
    'Date',
    'Party Audio Total (min)',
    'Party Agora (min)',
    'Party Cloudflare SFU (min)',
    'Party Built-in WebRTC (min)',
    'Live Video Total (min)',
    'Live Agora (min)',
    'Live Cloudflare SFU (min)',
    'Live Built-in WebRTC (min)',
    'Total Agora (min)',
    'Total Cloudflare SFU (min)',
    'Total Built-in WebRTC (min)',
    'Grand Total (min)',
    'Party Sessions',
    'Live Sessions',
  ];

  const lines: string[] = [header.map(escapeCsvCell).join(',')];
  for (const row of summary.rows) {
    lines.push(
      [
        row.dateKey,
        row.partyAudioMinutes.toFixed(2),
        row.partyAgoraMinutes.toFixed(2),
        row.partyCloudflareMinutes.toFixed(2),
        (row.partyBuiltinWebrtcMinutes || 0).toFixed(2),
        row.liveVideoMinutes.toFixed(2),
        row.liveAgoraMinutes.toFixed(2),
        row.liveCloudflareMinutes.toFixed(2),
        (row.liveBuiltinWebrtcMinutes || 0).toFixed(2),
        (row.partyAgoraMinutes + row.liveAgoraMinutes).toFixed(2),
        (row.partyCloudflareMinutes + row.liveCloudflareMinutes).toFixed(2),
        ((row.partyBuiltinWebrtcMinutes || 0) + (row.liveBuiltinWebrtcMinutes || 0)).toFixed(2),
        row.totalMinutes.toFixed(2),
        row.partySessionsCount,
        row.liveSessionsCount,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
  }

  lines.push(
    [
      `TOTAL (${summary.fromDateKey} to ${summary.toDateKey})`,
      summary.partyAudioMinutes.toFixed(2),
      summary.partyAgoraMinutes.toFixed(2),
      summary.partyCloudflareMinutes.toFixed(2),
      (summary.partyBuiltinWebrtcMinutes || 0).toFixed(2),
      summary.liveVideoMinutes.toFixed(2),
      summary.liveAgoraMinutes.toFixed(2),
      summary.liveCloudflareMinutes.toFixed(2),
      (summary.liveBuiltinWebrtcMinutes || 0).toFixed(2),
      summary.totalAgoraMinutes.toFixed(2),
      summary.totalCloudflareMinutes.toFixed(2),
      (summary.totalBuiltinWebrtcMinutes || 0).toFixed(2),
      summary.totalMinutes.toFixed(2),
      summary.partySessionsCount,
      summary.liveSessionsCount,
    ]
      .map(escapeCsvCell)
      .join(',')
  );

  return lines.join('\n');
}

export function formatMinutesLabel(minutes: number): string {
  const safe = Math.max(0, Number(minutes) || 0);
  if (safe === 0) return '0 min';
  if (safe < 60) {
    return `${safe >= 10 ? safe.toFixed(1) : safe.toFixed(2)} min`;
  }
  const hrs = Math.floor(safe / 60);
  const remMin = Math.round(safe % 60);
  return `${safe.toLocaleString(undefined, { maximumFractionDigits: 1 })} min (${hrs}h ${remMin}m)`;
}
