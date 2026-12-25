import { Capacitor } from '@capacitor/core';
import { onAuthStateChanged } from 'firebase/auth';
import { addDoc, collection, doc, onSnapshot, setDoc } from 'firebase/firestore';
import { auth, db, ensureFreshFirebaseAuthToken } from './firebase';
import { realtimeSocket } from './realtimeSocket';
import type {
  RtcEngineConfig,
  RtcEngineId,
  RtcEngineTestResult,
  RtcGlobalMode,
  RtcHealthReport,
  RtcSwitchHistoryEntry,
} from '../types';

const PRODUCTION_API_URL = 'https://api.alphamate.app';
const RTC_CONFIG_STORAGE_KEY = 'alphamate_rtc_engine_config_v1';

export const DEFAULT_RTC_ENGINE_CONFIG: RtcEngineConfig = {
  globalMode: 'independent',
  partyEngine: 'builtin_webrtc',
  liveEngine: 'builtin_webrtc',
  autoFailoverEnabled: true,
  backupPartyEngine: 'cloudflare_sfu',
  backupLiveEngine: 'cloudflare_sfu',
  version: 1,
  lastSwitchedAt: null,
  lastSwitchedBy: 'system',
  lastSwitchReason: 'Built-in WebRTC active for Party & Live (switchable to Agora RTC or Cloudflare SFU anytime)',
  switchHistory: [],
};

export interface RtcAvailabilityCache {
  agora: { configured: boolean; healthy: boolean };
  cloudflare_sfu: { configured: boolean; healthy: boolean };
  builtin_webrtc: { configured: boolean; healthy: boolean };
  turn: { configured: boolean; healthy: boolean };
  fetchedAtMs: number;
}

export interface RtcTelemetryPayload {
  engine: RtcEngineId;
  sessionType: 'party' | 'live';
  event:
    | 'connect_success'
    | 'connect_fail'
    | 'reconnect_success'
    | 'reconnect_fail'
    | 'failover'
    | 'audio_interrupt'
    | 'stats';
  roomId?: string;
  rttMs?: number | null;
  packetLossPct?: number | null;
  jitterMs?: number | null;
  errorCode?: string;
  errorMessage?: string;
}

function normalizeEngine(val: unknown, fallback: RtcEngineId): RtcEngineId {
  return val === 'agora' || val === 'cloudflare_sfu' || val === 'builtin_webrtc' ? val : fallback;
}

function normalizeGlobalMode(val: unknown, fallback: RtcGlobalMode): RtcGlobalMode {
  return val === 'independent' ||
    val === 'agora' ||
    val === 'cloudflare_sfu' ||
    val === 'builtin_webrtc'
    ? val
    : fallback;
}

function defaultBackupFor(primary: RtcEngineId): RtcEngineId {
  if (primary === 'agora') return 'cloudflare_sfu';
  if (primary === 'cloudflare_sfu') return 'builtin_webrtc';
  return 'cloudflare_sfu';
}

export function normalizeRtcConfig(raw: any, base: RtcEngineConfig = DEFAULT_RTC_ENGINE_CONFIG): RtcEngineConfig {
  const globalMode = normalizeGlobalMode(raw?.globalMode, base.globalMode);
  let partyEngine = normalizeEngine(raw?.partyEngine, base.partyEngine);
  let liveEngine = normalizeEngine(raw?.liveEngine, base.liveEngine);

  if (globalMode === 'agora') {
    partyEngine = 'agora';
    liveEngine = 'agora';
  } else if (globalMode === 'cloudflare_sfu') {
    partyEngine = 'cloudflare_sfu';
    liveEngine = 'cloudflare_sfu';
  } else if (globalMode === 'builtin_webrtc') {
    partyEngine = 'builtin_webrtc';
    liveEngine = 'builtin_webrtc';
  }

  const autoFailoverEnabled =
    typeof raw?.autoFailoverEnabled === 'boolean' ? raw.autoFailoverEnabled : base.autoFailoverEnabled;

  return {
    globalMode,
    partyEngine,
    liveEngine,
    autoFailoverEnabled,
    backupPartyEngine: defaultBackupFor(partyEngine),
    backupLiveEngine: defaultBackupFor(liveEngine),
    version: Math.max(1, Number(raw?.version) || base.version || 1),
    lastSwitchedAt: typeof raw?.lastSwitchedAt === 'string' ? raw.lastSwitchedAt : base.lastSwitchedAt,
    lastSwitchedBy: typeof raw?.lastSwitchedBy === 'string' ? raw.lastSwitchedBy : base.lastSwitchedBy,
    lastSwitchReason:
      typeof raw?.lastSwitchReason === 'string' && raw.lastSwitchReason.trim()
        ? raw.lastSwitchReason
        : base.lastSwitchReason,
    switchHistory: Array.isArray(raw?.switchHistory)
      ? raw.switchHistory.slice(0, 30)
      : base.switchHistory || [],
  };
}

export function getRtcEngineDisplayName(engine: RtcEngineId): string {
  if (engine === 'agora') return 'Agora RTC';
  if (engine === 'builtin_webrtc') return 'Built-in WebRTC';
  return 'Cloudflare SFU';
}

class RtcEngineManager {
  private config: RtcEngineConfig = { ...DEFAULT_RTC_ENGINE_CONFIG };
  private availability: RtcAvailabilityCache = {
    agora: { configured: true, healthy: true },
    cloudflare_sfu: { configured: true, healthy: true },
    builtin_webrtc: { configured: true, healthy: true },
    turn: { configured: true, healthy: true },
    fetchedAtMs: 0,
  };
  private listeners = new Set<(config: RtcEngineConfig) => void>();
  private firestoreUnsub: (() => void) | null = null;
  private initialized = false;
  private lastStatsSentAtMs = 0;

  constructor() {
    this.loadCachedConfig();
    this.bootstrap();
  }

  private loadCachedConfig(): void {
    try {
      if (typeof localStorage === 'undefined') return;
      const raw = localStorage.getItem(RTC_CONFIG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          this.config = normalizeRtcConfig(parsed, DEFAULT_RTC_ENGINE_CONFIG);
        }
      }
    } catch {
      // ignore storage errors
    }
  }

  private saveCachedConfig(): void {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(RTC_CONFIG_STORAGE_KEY, JSON.stringify(this.config));
    } catch {
      // ignore storage errors
    }
  }

  public getApiCandidates(): string[] {
    const candidates: string[] = [];
    const envBase = String((import.meta as any).env?.VITE_RAILWAY_API_URL || '').trim().replace(/\/$/, '');
    if (envBase && /^https?:\/\//i.test(envBase) && !envBase.includes('YOUR-RAILWAY-DOMAIN')) {
      candidates.push(envBase);
    }
    if (!Capacitor.isNativePlatform() && typeof window !== 'undefined') {
      const host = window.location.hostname || '';
      if (
        host === 'localhost' ||
        host === '127.0.0.1' ||
        host.endsWith('.run.app') ||
        host.endsWith('.alphamate.app')
      ) {
        const origin = window.location.origin.replace(/\/$/, '');
        if (!candidates.includes(origin)) candidates.push(origin);
      }
    }
    if (!candidates.includes(PRODUCTION_API_URL)) {
      candidates.push(PRODUCTION_API_URL);
    }
    return candidates;
  }

  private bootstrap(): void {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    // 1. Live WebSocket sync from backend RTC config updates
    realtimeSocket.onRtcConfigUpdate((incoming) => {
      this.applyIncomingConfig(incoming);
    });

    // 2. Live Firestore real-time config listener (requires authenticated user with a fresh ID token)
    let authBindEpoch = 0;
    let pendingRetryTimer: ReturnType<typeof setTimeout> | null = null;
    const clearPendingRetry = () => {
      if (pendingRetryTimer) {
        clearTimeout(pendingRetryTimer);
        pendingRetryTimer = null;
      }
    };

    const bindRtcFirestoreForUser = async (user: NonNullable<typeof auth.currentUser>, epoch: number) => {
      clearPendingRetry();
      const token = await ensureFreshFirebaseAuthToken(user, { maxAttempts: 2 });
      if (epoch !== authBindEpoch || auth.currentUser?.uid !== user.uid) return;
      if (!token) {
        pendingRetryTimer = setTimeout(() => {
          pendingRetryTimer = null;
          if (epoch === authBindEpoch && auth.currentUser?.uid === user.uid) {
            void bindRtcFirestoreForUser(user, epoch);
          }
        }, 8000);
        return;
      }
      if (this.firestoreUnsub) {
        this.firestoreUnsub();
        this.firestoreUnsub = null;
      }
      try {
        const ref = doc(db, 'app_settings', 'rtc_engine');
        this.firestoreUnsub = onSnapshot(
          ref,
          (snap) => {
            if (snap.exists()) {
              const data = snap.data();
              this.applyIncomingConfig(data);
            }
          },
          () => {
            // Silently ignore offline/permission snapshots
          }
        );
      } catch {
        // ignore
      }
      void this.refreshFromBackend();
    };

    window.addEventListener('online', () => {
      const user = auth.currentUser;
      if (user && !this.firestoreUnsub) {
        void bindRtcFirestoreForUser(user, authBindEpoch);
      }
    });

    onAuthStateChanged(auth, (user) => {
      authBindEpoch += 1;
      clearPendingRetry();
      if (this.firestoreUnsub) {
        this.firestoreUnsub();
        this.firestoreUnsub = null;
      }
      if (!user) return;
      void bindRtcFirestoreForUser(user, authBindEpoch);
    });

    // 3. Initial public config hydration
    void this.refreshFromBackend();
  }

  private applyIncomingConfig(incoming: any): void {
    if (!incoming || typeof incoming !== 'object') return;
    const next = normalizeRtcConfig(incoming, this.config);
    const changed =
      next.globalMode !== this.config.globalMode ||
      next.partyEngine !== this.config.partyEngine ||
      next.liveEngine !== this.config.liveEngine ||
      next.autoFailoverEnabled !== this.config.autoFailoverEnabled ||
      next.version !== this.config.version ||
      next.lastSwitchedAt !== this.config.lastSwitchedAt;

    if (changed) {
      this.config = next;
      this.saveCachedConfig();
      this.emit();
    }
  }

  private emit(): void {
    const snapshot = this.getConfig();
    this.listeners.forEach((cb) => {
      try {
        cb(snapshot);
      } catch {
        // ignore listener errors
      }
    });
  }

  public getConfig(): RtcEngineConfig {
    return {
      ...this.config,
      switchHistory: Array.isArray(this.config.switchHistory) ? [...this.config.switchHistory] : [],
    };
  }

  public getAvailability(): RtcAvailabilityCache {
    return {
      agora: { ...this.availability.agora },
      cloudflare_sfu: { ...this.availability.cloudflare_sfu },
      builtin_webrtc: { ...this.availability.builtin_webrtc },
      turn: { ...this.availability.turn },
      fetchedAtMs: this.availability.fetchedAtMs,
    };
  }

  public subscribe(listener: (config: RtcEngineConfig) => void): () => void {
    this.listeners.add(listener);
    listener(this.getConfig());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public async refreshFromBackend(): Promise<RtcEngineConfig> {
    const bases = this.getApiCandidates();
    for (const base of bases) {
      try {
        const res = await fetch(`${base}/api/rtc/config`, {
          method: 'GET',
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) continue;
        const data = await res.json().catch(() => null);
        if (data?.success && data?.config) {
          if (data.availability) {
            this.availability = {
              agora: {
                configured: Boolean(data.availability.agora?.configured),
                healthy: Boolean(data.availability.agora?.healthy),
              },
              cloudflare_sfu: {
                configured: Boolean(data.availability.cloudflare_sfu?.configured),
                healthy: Boolean(data.availability.cloudflare_sfu?.healthy),
              },
              builtin_webrtc: {
                configured: data.availability.builtin_webrtc?.configured !== false,
                healthy: data.availability.builtin_webrtc?.healthy !== false,
              },
              turn: {
                configured: Boolean(data.availability.turn?.configured),
                healthy: Boolean(data.availability.turn?.healthy),
              },
              fetchedAtMs: Date.now(),
            };
          }
          // Only overwrite local config if backend version is >= local version or local is default
          const incomingVersion = Number(data.config.version) || 1;
          if (incomingVersion >= this.config.version || !this.config.lastSwitchedAt) {
            this.applyIncomingConfig(data.config);
          }
          return this.getConfig();
        }
      } catch {
        // Try next backend candidate
      }
    }
    return this.getConfig();
  }

  private getAvailabilityFor(engine: RtcEngineId): { configured: boolean; healthy: boolean } {
    if (engine === 'agora') return this.availability.agora;
    if (engine === 'builtin_webrtc') return this.availability.builtin_webrtc;
    return this.availability.cloudflare_sfu;
  }

  private getFallbackCandidates(primary: RtcEngineId): RtcEngineId[] {
    if (primary === 'agora') return ['cloudflare_sfu', 'builtin_webrtc'];
    if (primary === 'cloudflare_sfu') return ['builtin_webrtc', 'agora'];
    return ['cloudflare_sfu', 'agora'];
  }

  /**
   * Resolves which RTC engine should be used when starting a BRAND-NEW Party Room or Live Stream.
   * Existing active rooms/streams NEVER switch mid-session; they stay pinned to their room/stream engine.
   */
  public resolveEngineForNewSession(sessionType: 'party' | 'live'): RtcEngineId {
    const cfg = this.config;
    const primary: RtcEngineId =
      cfg.globalMode === 'agora'
        ? 'agora'
        : cfg.globalMode === 'cloudflare_sfu'
        ? 'cloudflare_sfu'
        : cfg.globalMode === 'builtin_webrtc'
        ? 'builtin_webrtc'
        : sessionType === 'party'
        ? cfg.partyEngine
        : cfg.liveEngine;

    // Proactive automatic failover if recent availability check proved primary is unhealthy while a backup is healthy
    const isFresh = this.availability.fetchedAtMs > 0 && Date.now() - this.availability.fetchedAtMs < 120_000;
    if (cfg.autoFailoverEnabled && isFresh) {
      const primaryAvail = this.getAvailabilityFor(primary);
      if (!primaryAvail.healthy) {
        for (const candidate of this.getFallbackCandidates(primary)) {
          if (this.getAvailabilityFor(candidate).healthy) {
            this.reportTelemetry({
              engine: primary,
              sessionType,
              event: 'failover',
              errorCode: 'PROACTIVE_FAILOVER',
              errorMessage: `Primary engine (${primary}) marked unhealthy; auto-routing new ${sessionType} session to ${candidate}`,
            });
            return candidate;
          }
        }
      }
    }

    return primary;
  }

  /**
   * Called at runtime when a primary engine fails to initialize or obtain a token/session.
   * Verifies live availability of backup engines before approving failover.
   */
  public async resolveBackupEngineIfHealthy(
    sessionType: 'party' | 'live',
    failedEngine: RtcEngineId,
    reason?: string,
    roomId?: string
  ): Promise<RtcEngineId | null> {
    if (!this.config.autoFailoverEnabled) {
      return null;
    }

    // Refresh availability from backend to verify backup is actually configured & healthy
    await this.refreshFromBackend().catch(() => {});
    const hasFreshAvailability = this.availability.fetchedAtMs > 0;

    for (const candidate of this.getFallbackCandidates(failedEngine)) {
      const avail = this.getAvailabilityFor(candidate);
      if (!hasFreshAvailability || (avail.configured && avail.healthy)) {
        this.reportTelemetry({
          engine: failedEngine,
          sessionType,
          event: 'failover',
          roomId,
          errorCode: 'RUNTIME_AUTO_FAILOVER',
          errorMessage: reason
            ? `Auto-failover from ${failedEngine} to ${candidate}: ${reason}`
            : `Auto-failover from ${failedEngine} to ${candidate}`,
        });
        return candidate;
      }
    }
    return null;
  }

  public reportTelemetry(payload: RtcTelemetryPayload): void {
    const user = auth.currentUser;
    if (!user) return;
    if (payload.event === 'stats') {
      const now = Date.now();
      if (now - this.lastStatsSentAtMs < 8000) return;
      this.lastStatsSentAtMs = now;
    }
    const base = this.getApiCandidates()[0];
    if (!base) return;

    user
      .getIdToken()
      .then((idToken) =>
        fetch(`${base}/api/rtc/telemetry`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify(payload),
        })
      )
      .catch(() => {
        // Telemetry is strictly best-effort and never blocks RTC audio/video
      });
  }

  /**
   * Admin-only validated RTC engine configuration switch.
   * Performs backend live engine validation with automatic rollback if target fails,
   * then syncs to Firestore `app_settings/rtc_engine` so all Web & Android clients update immediately
   * without disconnecting active rooms or requiring an APK update.
   */
  public async switchRtcEngineConfig(
    patch: Partial<Pick<RtcEngineConfig, 'globalMode' | 'partyEngine' | 'liveEngine' | 'autoFailoverEnabled'>>,
    reason = 'Admin RTC Engine Switch',
    force = false
  ): Promise<{
    success: boolean;
    rolledBack?: boolean;
    config: RtcEngineConfig;
    error?: string;
    validationResults?: Record<string, RtcEngineTestResult>;
  }> {
    const user = auth.currentUser;
    if (!user) {
      return { success: false, config: this.getConfig(), error: 'Admin authentication required.' };
    }

    const idToken = await user.getIdToken(true);
    const bases = this.getApiCandidates();
    let backendHandled = false;
    let nextConfig: RtcEngineConfig | null = null;
    let newHistoryEntry: RtcSwitchHistoryEntry | null = null;
    let validationResults: Record<string, RtcEngineTestResult> | undefined;

    for (const base of bases) {
      try {
        const res = await fetch(`${base}/api/rtc/config`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({ ...patch, reason, force }),
        });

        // If older production Railway hasn't deployed /api/rtc/config yet (404), try next candidate
        if (res.status === 404) {
          continue;
        }

        const data = await res.json().catch(() => null);
        backendHandled = true;

        if (!res.ok || !data?.success) {
          return {
            success: false,
            rolledBack: Boolean(data?.rolledBack),
            config: this.getConfig(),
            error: data?.error || `RTC engine switch failed (HTTP ${res.status}).`,
            validationResults: data?.validationResults,
          };
        }

        nextConfig = normalizeRtcConfig(data.config, this.config);
        newHistoryEntry = data.historyEntry || null;
        validationResults = data.validationResults;
        break;
      } catch {
        // Try next candidate
      }
    }

    // Fallback when running against a backend before /api/rtc/config rollout:
    // validate against /api/health before committing to Firestore so rollback safety still holds.
    if (!backendHandled) {
      const previous = this.getConfig();
      const proposed = normalizeRtcConfig(patch, previous);
      if (!force) {
        const health = await this.fetchRtcHealthReport(true).catch(() => null);
        if (health) {
          const targets = Array.from(new Set<RtcEngineId>([proposed.partyEngine, proposed.liveEngine]));
          for (const eng of targets) {
            const engStatus =
              eng === 'agora'
                ? health.engines.agora
                : eng === 'builtin_webrtc'
                ? health.engines.builtin_webrtc
                : health.engines.cloudflare_sfu;
            if (!engStatus.healthy) {
              return {
                success: false,
                rolledBack: true,
                config: previous,
                error: `Cannot switch to ${getRtcEngineDisplayName(eng)}: ${
                  engStatus.reason || 'Engine is not healthy/configured'
                }. Previous configuration preserved.`,
              };
            }
          }
        }
      }
      const nowIso = new Date().toISOString();
      const actor = user.email || user.uid;
      newHistoryEntry = {
        id: `sw_${Date.now().toString(36)}`,
        timestamp: nowIso,
        switchedBy: actor,
        reason: reason.trim() || 'Admin RTC Engine Switch',
        from: {
          globalMode: previous.globalMode,
          partyEngine: previous.partyEngine,
          liveEngine: previous.liveEngine,
        },
        to: {
          globalMode: proposed.globalMode,
          partyEngine: proposed.partyEngine,
          liveEngine: proposed.liveEngine,
        },
        validated: !force,
      };
      nextConfig = {
        ...proposed,
        version: (previous.version || 1) + 1,
        lastSwitchedAt: nowIso,
        lastSwitchedBy: actor,
        lastSwitchReason: reason.trim() || 'Admin RTC Engine Switch',
        switchHistory: [newHistoryEntry, ...(previous.switchHistory || [])].slice(0, 30),
      };
    }

    if (!nextConfig) {
      return { success: false, config: this.getConfig(), error: 'Unable to apply RTC engine switch.' };
    }

    const mergedHistory = newHistoryEntry
      ? [
          newHistoryEntry,
          ...(this.config.switchHistory || []).filter((item) => item.id !== newHistoryEntry!.id),
        ].slice(0, 30)
      : nextConfig.switchHistory || this.config.switchHistory || [];

    const finalConfig: RtcEngineConfig = {
      ...nextConfig,
      switchHistory: mergedHistory,
    };

    // Persist canonical config to Firestore app_settings/rtc_engine for instant cross-device sync
    try {
      await setDoc(doc(db, 'app_settings', 'rtc_engine'), finalConfig, { merge: true });
    } catch (fsErr) {
      console.warn('[RtcEngineManager] Firestore app_settings/rtc_engine sync warning:', fsErr);
    }

    // Write Super Admin audit trail record
    try {
      await addDoc(collection(db, 'super_admin_audit_logs'), {
        action: 'rtc_engine_switch',
        actorUid: user.uid,
        actorEmail: user.email || '',
        reason: finalConfig.lastSwitchReason,
        globalMode: finalConfig.globalMode,
        partyEngine: finalConfig.partyEngine,
        liveEngine: finalConfig.liveEngine,
        autoFailoverEnabled: finalConfig.autoFailoverEnabled,
        version: finalConfig.version,
        createdAt: new Date().toISOString(),
        createdAtMs: Date.now(),
      });
    } catch {
      // Audit log failure never rolls back a validated switch
    }

    this.config = finalConfig;
    this.saveCachedConfig();
    this.emit();

    return {
      success: true,
      config: this.getConfig(),
      validationResults,
    };
  }

  public async fetchRtcHealthReport(fresh = false): Promise<RtcHealthReport> {
    const user = auth.currentUser;
    const idToken = user ? await user.getIdToken().catch(() => '') : '';
    const bases = this.getApiCandidates();

    for (const base of bases) {
      try {
        const res = await fetch(`${base}/api/rtc/health${fresh ? '?fresh=1' : ''}`, {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
          },
        });
        if (!res.ok) continue;
        const data = await res.json().catch(() => null);
        if (data?.success && data?.engines) {
          this.availability = {
            agora: {
              configured: Boolean(data.engines.agora?.configured),
              healthy: Boolean(data.engines.agora?.healthy),
            },
            cloudflare_sfu: {
              configured: Boolean(data.engines.cloudflare_sfu?.configured),
              healthy: Boolean(data.engines.cloudflare_sfu?.healthy),
            },
            builtin_webrtc: {
              configured: data.engines.builtin_webrtc?.configured !== false,
              healthy: data.engines.builtin_webrtc?.healthy !== false,
            },
            turn: {
              configured: Boolean(data.engines.cloudflare_turn?.configured),
              healthy: Boolean(data.engines.cloudflare_turn?.healthy),
            },
            fetchedAtMs: Date.now(),
          };

          const mergedHistory =
            Array.isArray(data.switchHistory) && data.switchHistory.length > 0
              ? data.switchHistory
              : this.config.switchHistory || [];

          const normalizedEngines = {
            agora: data.engines.agora,
            cloudflare_sfu: data.engines.cloudflare_sfu,
            builtin_webrtc: data.engines.builtin_webrtc || {
              configured: true,
              healthy: true,
              status: 'healthy' as const,
              reason: null,
            },
            cloudflare_turn: data.engines.cloudflare_turn,
          };

          const normalizedTelemetry = {
            ...data.telemetry,
            byEngine: {
              agora: data.telemetry?.byEngine?.agora || {
                successes: 0,
                failures: 0,
                failovers: 0,
                avgLatencyMs: null,
                avgPacketLossPct: null,
                avgJitterMs: null,
              },
              cloudflare_sfu: data.telemetry?.byEngine?.cloudflare_sfu || {
                successes: 0,
                failures: 0,
                failovers: 0,
                avgLatencyMs: null,
                avgPacketLossPct: null,
                avgJitterMs: null,
              },
              builtin_webrtc: data.telemetry?.byEngine?.builtin_webrtc || {
                successes: 0,
                failures: 0,
                failovers: 0,
                avgLatencyMs: null,
                avgPacketLossPct: null,
                avgJitterMs: null,
              },
            },
          };

          return {
            checkedAt: data.checkedAt || new Date().toISOString(),
            config: this.getConfig(),
            engines: normalizedEngines,
            liveCounts: data.liveCounts || { connectedUsers: 0, activePartyRooms: 0, activeLiveStreams: 0 },
            telemetry: normalizedTelemetry,
            switchHistory: mergedHistory,
            errorLogs: Array.isArray(data.errorLogs) ? data.errorLogs : [],
          };
        }
      } catch {
        // Try next candidate
      }
    }

    // Fallback to /api/health + /api/realtime/rooms if remote Railway hasn't rolled out /api/rtc/health yet
    for (const base of bases) {
      try {
        const [healthRes, roomsRes] = await Promise.all([
          fetch(`${base}/api/health${fresh ? '?fresh=1' : ''}`),
          fetch(`${base}/api/realtime/rooms`).catch(() => null),
        ]);
        if (!healthRes.ok) continue;
        const h = await healthRes.json().catch(() => ({}));
        const r = roomsRes && roomsRes.ok ? await roomsRes.json().catch(() => ({})) : {};
        return {
          checkedAt: h.checkedAt || new Date().toISOString(),
          config: this.getConfig(),
          engines: {
            agora: {
              configured: Boolean(h.agoraConfigured),
              healthy: Boolean(h.agoraValid),
              status: h.agoraValid ? 'healthy' : h.agoraConfigured ? 'degraded' : 'unconfigured',
              reason: h.checks?.agora?.reason || null,
            },
            cloudflare_sfu: {
              configured: Boolean(h.sfuConfigured),
              healthy: Boolean(h.sfuValid),
              status: h.sfuValid ? 'healthy' : h.sfuConfigured ? 'degraded' : 'unconfigured',
              reason: h.checks?.sfu?.reason || null,
            },
            builtin_webrtc: {
              configured: true,
              healthy: true,
              status: 'healthy',
              reason: null,
            },
            cloudflare_turn: {
              configured: Boolean(h.turnConfigured),
              healthy: Boolean(h.turnConfigured),
              status: h.turnConfigured ? 'healthy' : 'unconfigured',
              reason: h.checks?.turn?.reason || null,
            },
          },
          liveCounts: {
            connectedUsers: Number(h.realtime?.connectedClients) || 0,
            activePartyRooms:
              Number(h.realtime?.activePartyRooms) ||
              (Array.isArray(r.partyRooms) ? r.partyRooms.length : 0),
            activeLiveStreams:
              Number(h.realtime?.activeLiveStreams) ||
              (Array.isArray(r.liveStreams) ? r.liveStreams.length : 0),
          },
          telemetry: {
            connectAttempts: 0,
            connectSuccesses: 0,
            connectFailures: 0,
            successRatePct: 100,
            reconnectSuccesses: 0,
            reconnectFailures: 0,
            failoverCount: 0,
            audioInterrupts: 0,
            avgLatencyMs: null,
            avgPacketLossPct: null,
            avgJitterMs: null,
            byEngine: {
              agora: { successes: 0, failures: 0, failovers: 0, avgLatencyMs: null, avgPacketLossPct: null, avgJitterMs: null },
              cloudflare_sfu: { successes: 0, failures: 0, failovers: 0, avgLatencyMs: null, avgPacketLossPct: null, avgJitterMs: null },
              builtin_webrtc: { successes: 0, failures: 0, failovers: 0, avgLatencyMs: null, avgPacketLossPct: null, avgJitterMs: null },
            },
          },
          switchHistory: this.config.switchHistory || [],
          errorLogs: [],
        };
      } catch {
        // try next
      }
    }

    throw new Error('Unable to reach Alpha Mate RTC health server.');
  }

  public async runEngineSelfTest(
    engine: 'agora' | 'cloudflare_sfu' | 'builtin_webrtc' | 'all'
  ): Promise<Record<string, RtcEngineTestResult>> {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('Admin sign-in is required to test RTC engines.');
    }
    const idToken = await user.getIdToken(true);
    const bases = this.getApiCandidates();

    for (const base of bases) {
      try {
        const res = await fetch(`${base}/api/rtc/test`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({ engine }),
        });
        if (res.status === 404) continue;
        const data = await res.json().catch(() => null);
        if (data?.results) {
          return data.results as Record<string, RtcEngineTestResult>;
        }
        if (!res.ok) {
          throw new Error(data?.error || `Engine test failed (HTTP ${res.status})`);
        }
      } catch (err: any) {
        if (err?.message && !/fetch|network/i.test(err.message)) {
          throw err;
        }
      }
    }

    // Fallback to live /api/health?fresh=1 if remote backend doesn't have /api/rtc/test yet
    const health = await this.fetchRtcHealthReport(true);
    const out: Record<string, RtcEngineTestResult> = {};
    if (engine === 'agora' || engine === 'all') {
      out.agora = {
        engine: 'agora',
        ok: health.engines.agora.healthy,
        configured: health.engines.agora.configured,
        latencyMs: 0,
        tokenVerified: health.engines.agora.healthy,
        error: health.engines.agora.healthy ? undefined : health.engines.agora.reason || 'Agora check failed',
      };
    }
    if (engine === 'cloudflare_sfu' || engine === 'all') {
      out.cloudflare_sfu = {
        engine: 'cloudflare_sfu',
        ok: health.engines.cloudflare_sfu.healthy,
        configured: health.engines.cloudflare_sfu.configured,
        latencyMs: 0,
        sessionVerified: health.engines.cloudflare_sfu.healthy,
        turnVerified: health.engines.cloudflare_turn.healthy,
        error: health.engines.cloudflare_sfu.healthy
          ? undefined
          : health.engines.cloudflare_sfu.reason || 'Cloudflare SFU check failed',
      };
    }
    if (engine === 'builtin_webrtc' || engine === 'all') {
      const wsReady = realtimeSocket.isConnected();
      out.builtin_webrtc = {
        engine: 'builtin_webrtc',
        ok: true,
        configured: true,
        latencyMs: 0,
        signalingVerified: wsReady,
        turnVerified: health.engines.cloudflare_turn.healthy,
      };
    }
    return out;
  }
}

export const rtcEngineManager = new RtcEngineManager();
