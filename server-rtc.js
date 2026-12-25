import fs from 'node:fs';
import path from 'node:path';
import { isSuperAdminEmail } from './server-super-admin.js';

const VALID_ENGINES = new Set(['agora', 'cloudflare_sfu', 'builtin_webrtc']);
const VALID_GLOBAL_MODES = new Set(['independent', 'agora', 'cloudflare_sfu', 'builtin_webrtc']);
const VALID_TELEMETRY_EVENTS = new Set([
  'connect_success',
  'connect_fail',
  'reconnect_success',
  'reconnect_fail',
  'failover',
  'audio_interrupt',
  'stats',
]);

const MAX_HISTORY_ITEMS = 50;
const MAX_ERROR_LOGS = 80;
const MAX_STAT_SAMPLES = 250;

const RTC_CONFIG_FILE = path.resolve(process.cwd(), 'data', 'rtc-engine-config.json');

export const DEFAULT_RTC_ENGINE_CONFIG = {
  globalMode: 'independent',
  partyEngine: 'builtin_webrtc',
  liveEngine: 'builtin_webrtc',
  autoFailoverEnabled: true,
  backupPartyEngine: 'cloudflare_sfu',
  backupLiveEngine: 'cloudflare_sfu',
  version: 1,
  lastSwitchedAt: null,
  lastSwitchedBy: 'system',
  lastSwitchReason: 'Built-in WebRTC active for Party & Live (zero external RTC cost; switchable to Agora or SFU anytime)',
};

function getEngineLabel(engine) {
  if (engine === 'agora') return 'Agora RTC';
  if (engine === 'builtin_webrtc') return 'Built-in WebRTC';
  return 'Cloudflare SFU';
}

function resolveDefaultBackupEngine(primary) {
  if (primary === 'agora') return 'cloudflare_sfu';
  if (primary === 'cloudflare_sfu') return 'builtin_webrtc';
  return 'cloudflare_sfu';
}

function sanitizeRtcConfigPatch(input, current) {
  const globalMode = VALID_GLOBAL_MODES.has(input?.globalMode)
    ? input.globalMode
    : current.globalMode || 'independent';

  let partyEngine = VALID_ENGINES.has(input?.partyEngine)
    ? input.partyEngine
    : current.partyEngine || 'builtin_webrtc';
  let liveEngine = VALID_ENGINES.has(input?.liveEngine)
    ? input.liveEngine
    : current.liveEngine || 'builtin_webrtc';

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
    typeof input?.autoFailoverEnabled === 'boolean'
      ? input.autoFailoverEnabled
      : Boolean(current.autoFailoverEnabled ?? true);

  const backupPartyEngine = resolveDefaultBackupEngine(partyEngine);
  const backupLiveEngine = resolveDefaultBackupEngine(liveEngine);

  return {
    globalMode,
    partyEngine,
    liveEngine,
    autoFailoverEnabled,
    backupPartyEngine,
    backupLiveEngine,
  };
}

function loadPersistedConfig() {
  try {
    if (fs.existsSync(RTC_CONFIG_FILE)) {
      const raw = fs.readFileSync(RTC_CONFIG_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const clean = sanitizeRtcConfigPatch(parsed, DEFAULT_RTC_ENGINE_CONFIG);
        return {
          config: {
            ...DEFAULT_RTC_ENGINE_CONFIG,
            ...clean,
            version: Number(parsed.version) || 1,
            lastSwitchedAt: typeof parsed.lastSwitchedAt === 'string' ? parsed.lastSwitchedAt : null,
            lastSwitchedBy: typeof parsed.lastSwitchedBy === 'string' ? parsed.lastSwitchedBy : 'system',
            lastSwitchReason:
              typeof parsed.lastSwitchReason === 'string'
                ? parsed.lastSwitchReason
                : DEFAULT_RTC_ENGINE_CONFIG.lastSwitchReason,
          },
          switchHistory: Array.isArray(parsed.switchHistory)
            ? parsed.switchHistory.slice(0, MAX_HISTORY_ITEMS)
            : [],
        };
      }
    }
  } catch {
    // Fallback cleanly to defaults
  }
  return {
    config: { ...DEFAULT_RTC_ENGINE_CONFIG },
    switchHistory: [],
  };
}

function persistConfigSafe(config, switchHistory) {
  try {
    const dir = path.dirname(RTC_CONFIG_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(
      RTC_CONFIG_FILE,
      JSON.stringify({ ...config, switchHistory: switchHistory.slice(0, MAX_HISTORY_ITEMS) }, null, 2),
      'utf8'
    );
  } catch {
    // Non-fatal in read-only or ephemeral container environments
  }
}

export function registerRtcEngineRoutes(
  app,
  {
    requireFirebaseAuth,
    isAdminEmail,
    validateSystemHealth,
    callCloudflareSfu,
    closeSfuSessionById,
    generateTurnIceServers,
    RtcTokenBuilder,
    RtcRole,
    AGORA_APP_ID,
    AGORA_APP_CERTIFICATE,
    AGORA_TOKEN_TTL_SECONDS,
    deriveAgoraNumericUid,
    isValidResourceId,
    fetchFirestoreDocument,
  }
) {
  const initial = loadPersistedConfig();
  let activeConfig = initial.config;
  let switchHistory = initial.switchHistory;

  // Bounded rolling telemetry & error store
  const telemetry = {
    connectAttempts: 0,
    connectSuccesses: 0,
    connectFailures: 0,
    reconnectSuccesses: 0,
    reconnectFailures: 0,
    failoverCount: 0,
    audioInterrupts: 0,
    byEngine: {
      agora: { successes: 0, failures: 0, failovers: 0, rttSamples: [], lossSamples: [], jitterSamples: [] },
      cloudflare_sfu: { successes: 0, failures: 0, failovers: 0, rttSamples: [], lossSamples: [], jitterSamples: [] },
      builtin_webrtc: { successes: 0, failures: 0, failovers: 0, rttSamples: [], lossSamples: [], jitterSamples: [] },
    },
    errorLogs: [],
  };

  function pushBounded(arr, val, max = MAX_STAT_SAMPLES) {
    if (!Number.isFinite(val)) return;
    arr.push(val);
    if (arr.length > max) arr.shift();
  }

  function avg(arr) {
    if (!arr.length) return null;
    const sum = arr.reduce((a, b) => a + b, 0);
    return Number((sum / arr.length).toFixed(2));
  }

  function recordErrorLog(entry) {
    telemetry.errorLogs.unshift({
      id: `rtc_err_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      engine: VALID_ENGINES.has(entry.engine) ? entry.engine : 'unknown',
      sessionType: entry.sessionType === 'live' ? 'live' : 'party',
      code: String(entry.code || 'RTC_ERROR').slice(0, 64),
      message: String(entry.message || 'Unknown RTC error').slice(0, 260),
      roomId: entry.roomId ? String(entry.roomId).slice(0, 96) : undefined,
      userId: entry.userId ? String(entry.userId).slice(0, 64) : undefined,
    });
    if (telemetry.errorLogs.length > MAX_ERROR_LOGS) {
      telemetry.errorLogs.length = MAX_ERROR_LOGS;
    }
  }

  function requireRtcAdmin(req, res, next) {
    const email = String(req.firebaseUser?.email || '').trim().toLowerCase();
    const emailVerified = req.firebaseUser?.emailVerified !== false;
    const allowed =
      emailVerified &&
      (isSuperAdminEmail(email) || (typeof isAdminEmail === 'function' && isAdminEmail(email)));
    if (!allowed) {
      return res.status(403).json({
        success: false,
        code: 'RTC_ADMIN_FORBIDDEN',
        error: 'Only authorized Alpha Mate Admins can modify RTC Engine configuration.',
      });
    }
    return next();
  }

  async function testSingleEngine(engine) {
    const startedAt = Date.now();
    if (engine === 'agora') {
      if (!AGORA_APP_ID || !AGORA_APP_CERTIFICATE) {
        return {
          engine: 'agora',
          ok: false,
          configured: false,
          latencyMs: Date.now() - startedAt,
          error: 'AGORA_APP_ID or AGORA_APP_CERTIFICATE is not configured on the backend server.',
        };
      }
      try {
        const testUid = 999991;
        const testChannel = `am_health_${Date.now().toString(36)}`;
        const token = RtcTokenBuilder.buildTokenWithUid(
          AGORA_APP_ID,
          AGORA_APP_CERTIFICATE,
          testChannel,
          testUid,
          RtcRole.PUBLISHER,
          300,
          300
        );
        const tokenValid = typeof token === 'string' && token.length > 20;
        return {
          engine: 'agora',
          ok: tokenValid,
          configured: true,
          latencyMs: Date.now() - startedAt,
          tokenVerified: tokenValid,
          channelTested: testChannel,
          ...(tokenValid ? {} : { error: 'Agora token generation returned empty token.' }),
        };
      } catch (err) {
        return {
          engine: 'agora',
          ok: false,
          configured: true,
          latencyMs: Date.now() - startedAt,
          error: err instanceof Error ? err.message : 'Agora token generation failed.',
        };
      }
    }

    if (engine === 'cloudflare_sfu') {
      try {
        const [sessionRes, turnRes] = await Promise.all([
          callCloudflareSfu('/sessions/new', 'POST'),
          generateTurnIceServers(300).catch(() => null),
        ]);
        const sessionId = sessionRes?.sessionId || '';
        if (!sessionId) {
          return {
            engine: 'cloudflare_sfu',
            ok: false,
            configured: true,
            latencyMs: Date.now() - startedAt,
            error: 'Cloudflare SFU did not return a valid sessionId.',
          };
        }
        // Immediately clean up temporary health-test SFU session
        await closeSfuSessionById(sessionId).catch(() => {});
        return {
          engine: 'cloudflare_sfu',
          ok: true,
          configured: true,
          latencyMs: Date.now() - startedAt,
          sessionVerified: true,
          turnVerified: Boolean(turnRes?.iceServers?.length),
        };
      } catch (err) {
        return {
          engine: 'cloudflare_sfu',
          ok: false,
          configured: err?.code !== 'SFU_NOT_CONFIGURED',
          latencyMs: Date.now() - startedAt,
          code: err?.code || 'SFU_TEST_FAILED',
          error: err instanceof Error ? err.message : 'Cloudflare SFU session test failed.',
        };
      }
    }

    if (engine === 'builtin_webrtc') {
      const hasRealtimeSignaling = Boolean(app.locals.realtimeRegistry);
      const turnRes = await generateTurnIceServers(300).catch(() => null);
      return {
        engine: 'builtin_webrtc',
        ok: hasRealtimeSignaling,
        configured: true,
        latencyMs: Date.now() - startedAt,
        signalingVerified: hasRealtimeSignaling,
        turnVerified: Boolean(turnRes?.iceServers?.length),
        ...(hasRealtimeSignaling ? {} : { error: 'Realtime WebSocket signaling server is not attached.' }),
      };
    }

    return {
      engine,
      ok: false,
      configured: false,
      latencyMs: 0,
      error: `Unknown RTC engine: ${engine}`,
    };
  }

  function buildTelemetrySummary() {
    const allRtt = [
      ...telemetry.byEngine.agora.rttSamples,
      ...telemetry.byEngine.cloudflare_sfu.rttSamples,
      ...telemetry.byEngine.builtin_webrtc.rttSamples,
    ];
    const allLoss = [
      ...telemetry.byEngine.agora.lossSamples,
      ...telemetry.byEngine.cloudflare_sfu.lossSamples,
      ...telemetry.byEngine.builtin_webrtc.lossSamples,
    ];
    const allJitter = [
      ...telemetry.byEngine.agora.jitterSamples,
      ...telemetry.byEngine.cloudflare_sfu.jitterSamples,
      ...telemetry.byEngine.builtin_webrtc.jitterSamples,
    ];
    const totalAttempts = telemetry.connectSuccesses + telemetry.connectFailures;
    const successRatePct =
      totalAttempts > 0 ? Number(((telemetry.connectSuccesses / totalAttempts) * 100).toFixed(1)) : 100;

    return {
      connectAttempts: totalAttempts,
      connectSuccesses: telemetry.connectSuccesses,
      connectFailures: telemetry.connectFailures,
      successRatePct,
      reconnectSuccesses: telemetry.reconnectSuccesses,
      reconnectFailures: telemetry.reconnectFailures,
      failoverCount: telemetry.failoverCount,
      audioInterrupts: telemetry.audioInterrupts,
      avgLatencyMs: avg(allRtt),
      avgPacketLossPct: avg(allLoss),
      avgJitterMs: avg(allJitter),
      byEngine: {
        agora: {
          successes: telemetry.byEngine.agora.successes,
          failures: telemetry.byEngine.agora.failures,
          failovers: telemetry.byEngine.agora.failovers,
          avgLatencyMs: avg(telemetry.byEngine.agora.rttSamples),
          avgPacketLossPct: avg(telemetry.byEngine.agora.lossSamples),
          avgJitterMs: avg(telemetry.byEngine.agora.jitterSamples),
        },
        cloudflare_sfu: {
          successes: telemetry.byEngine.cloudflare_sfu.successes,
          failures: telemetry.byEngine.cloudflare_sfu.failures,
          failovers: telemetry.byEngine.cloudflare_sfu.failovers,
          avgLatencyMs: avg(telemetry.byEngine.cloudflare_sfu.rttSamples),
          avgPacketLossPct: avg(telemetry.byEngine.cloudflare_sfu.lossSamples),
          avgJitterMs: avg(telemetry.byEngine.cloudflare_sfu.jitterSamples),
        },
        builtin_webrtc: {
          successes: telemetry.byEngine.builtin_webrtc.successes,
          failures: telemetry.byEngine.builtin_webrtc.failures,
          failovers: telemetry.byEngine.builtin_webrtc.failovers,
          avgLatencyMs: avg(telemetry.byEngine.builtin_webrtc.rttSamples),
          avgPacketLossPct: avg(telemetry.byEngine.builtin_webrtc.lossSamples),
          avgJitterMs: avg(telemetry.byEngine.builtin_webrtc.jitterSamples),
        },
      },
    };
  }

  // 1. Public/Authenticated RTC Engine Configuration Reader (never exposes secrets)
  app.get('/api/rtc/config', async (_req, res) => {
    try {
      const health = await validateSystemHealth(false).catch(() => null);
      const signalingReady = Boolean(app.locals.realtimeRegistry);
      return res.json({
        success: true,
        config: activeConfig,
        availability: {
          agora: {
            configured: Boolean(health?.agoraConfigured),
            healthy: Boolean(health?.agoraValid),
          },
          cloudflare_sfu: {
            configured: Boolean(health?.sfuConfigured),
            healthy: Boolean(health?.sfuValid),
          },
          builtin_webrtc: {
            configured: true,
            healthy: signalingReady,
          },
          turn: {
            configured: Boolean(health?.turnConfigured),
            healthy: Boolean(health?.turnConfigured),
          },
        },
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        error: err instanceof Error ? err.message : 'Unable to read RTC engine configuration.',
      });
    }
  });

  // 2. Admin-Only Validated RTC Engine Configuration Switch (with pre-switch health check + rollback)
  app.post('/api/rtc/config', requireFirebaseAuth, requireRtcAdmin, async (req, res) => {
    try {
      const previousConfig = { ...activeConfig };
      const proposed = sanitizeRtcConfigPatch(req.body || {}, activeConfig);
      const reason =
        typeof req.body?.reason === 'string' && req.body.reason.trim()
          ? req.body.reason.trim().slice(0, 180)
          : 'Admin RTC Engine Switch';
      const skipLiveValidation = req.body?.force === true;

      // Step 1-3: Validate every target engine selected before applying
      const targetEngines = Array.from(new Set([proposed.partyEngine, proposed.liveEngine]));
      const validationResults = {};
      if (!skipLiveValidation) {
        for (const eng of targetEngines) {
          validationResults[eng] = await testSingleEngine(eng);
          if (!validationResults[eng].ok) {
            recordErrorLog({
              engine: eng,
              sessionType: proposed.partyEngine === eng ? 'party' : 'live',
              code: 'ENGINE_SWITCH_VALIDATION_FAILED',
              message: validationResults[eng].error || `Pre-switch validation failed for ${eng}.`,
              userId: req.firebaseUser?.uid,
            });
            return res.status(422).json({
              success: false,
              rolledBack: true,
              code: 'ENGINE_VALIDATION_FAILED',
              error: `Cannot switch to ${getEngineLabel(eng)}: ${
                validationResults[eng].error || 'Health check failed'
              }. Active configuration preserved.`,
              validationResults,
              config: previousConfig,
            });
          }
        }
      }

      const nowIso = new Date().toISOString();
      const actor = req.firebaseUser?.email || req.firebaseUser?.uid || 'admin';
      const nextConfig = {
        ...previousConfig,
        ...proposed,
        version: (Number(previousConfig.version) || 1) + 1,
        lastSwitchedAt: nowIso,
        lastSwitchedBy: actor,
        lastSwitchReason: reason,
      };

      const historyEntry = {
        id: `sw_${Date.now().toString(36)}`,
        timestamp: nowIso,
        switchedBy: actor,
        reason,
        from: {
          globalMode: previousConfig.globalMode,
          partyEngine: previousConfig.partyEngine,
          liveEngine: previousConfig.liveEngine,
        },
        to: {
          globalMode: nextConfig.globalMode,
          partyEngine: nextConfig.partyEngine,
          liveEngine: nextConfig.liveEngine,
        },
        validated: !skipLiveValidation,
      };

      activeConfig = nextConfig;
      switchHistory.unshift(historyEntry);
      if (switchHistory.length > MAX_HISTORY_ITEMS) {
        switchHistory.length = MAX_HISTORY_ITEMS;
      }
      persistConfigSafe(activeConfig, switchHistory);

      // Broadcast updated RTC engine config in real time to all connected clients
      // Existing sessions stay pinned to their session engine and are NOT disconnected.
      try {
        app.locals.realtimeRegistry?.broadcastAll?.(
          {
            type: 'rtc:config_updated',
            config: activeConfig,
            ts: Date.now(),
          },
          true
        );
      } catch {
        // Firestore real-time listener also syncs every client
      }

      return res.json({
        success: true,
        config: activeConfig,
        historyEntry,
        validationResults,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        error: err instanceof Error ? err.message : 'Unable to update RTC engine configuration.',
      });
    }
  });

  // 3. Full RTC Health, Telemetry & Monitoring Dashboard Snapshot (Admin-only to protect audit/error logs)
  app.get('/api/rtc/health', requireFirebaseAuth, requireRtcAdmin, async (req, res) => {
    try {
      const forceFresh = req.query?.fresh === '1' || req.query?.fresh === 'true';
      const health = await validateSystemHealth(forceFresh);
      const realtimeMetrics = app.locals.realtimeRegistry?.getMetrics?.() || {
        connectedClients: 0,
        activeLiveStreams: 0,
        activePartyRooms: 0,
      };
      const realtimeSnapshot = app.locals.realtimeRegistry?.getSnapshot?.() || {
        liveStreams: [],
        partyRooms: [],
      };

      return res.json({
        success: true,
        checkedAt: health.checkedAt || new Date().toISOString(),
        config: activeConfig,
        engines: {
          agora: {
            configured: Boolean(health.agoraConfigured),
            healthy: Boolean(health.agoraValid),
            status: health.agoraValid ? 'healthy' : health.agoraConfigured ? 'degraded' : 'unconfigured',
            reason: health.checks?.agora?.reason || null,
          },
          cloudflare_sfu: {
            configured: Boolean(health.sfuConfigured),
            healthy: Boolean(health.sfuValid),
            status: health.sfuValid ? 'healthy' : health.sfuConfigured ? 'degraded' : 'unconfigured',
            reason: health.checks?.sfu?.reason || null,
          },
          builtin_webrtc: {
            configured: true,
            healthy: Boolean(app.locals.realtimeRegistry),
            status: app.locals.realtimeRegistry ? 'healthy' : 'degraded',
            reason: app.locals.realtimeRegistry
              ? null
              : 'WebSocket signaling registry unavailable',
          },
          cloudflare_turn: {
            configured: Boolean(health.turnConfigured),
            healthy: Boolean(health.turnConfigured),
            status: health.turnConfigured ? 'healthy' : 'unconfigured',
            reason: health.checks?.turn?.reason || null,
          },
        },
        liveCounts: {
          connectedUsers: Number(realtimeMetrics.connectedClients) || 0,
          activePartyRooms:
            Number(realtimeMetrics.activePartyRooms) || realtimeSnapshot.partyRooms.length || 0,
          activeLiveStreams:
            Number(realtimeMetrics.activeLiveStreams) || realtimeSnapshot.liveStreams.length || 0,
        },
        telemetry: buildTelemetrySummary(),
        switchHistory: switchHistory.slice(0, 20),
        errorLogs: telemetry.errorLogs.slice(0, 30),
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        error: err instanceof Error ? err.message : 'Unable to compute RTC health report.',
      });
    }
  });

  // 4. Admin Live Engine Self-Test (verifies Agora token, Cloudflare SFU session, and Built-in WebRTC signaling)
  app.post('/api/rtc/test', requireFirebaseAuth, requireRtcAdmin, async (req, res) => {
    try {
      const requested = String(req.body?.engine || 'all').toLowerCase();
      if (requested === 'agora' || requested === 'cloudflare_sfu' || requested === 'builtin_webrtc') {
        const result = await testSingleEngine(requested);
        if (!result.ok) {
          recordErrorLog({
            engine: requested,
            sessionType: requested === 'agora' ? 'party' : 'live',
            code: 'MANUAL_ENGINE_TEST_FAILED',
            message: result.error || `Manual test failed for ${requested}`,
            userId: req.firebaseUser?.uid,
          });
        }
        return res.json({ success: result.ok, results: { [requested]: result } });
      }

      const [agoraRes, sfuRes, builtinRes] = await Promise.all([
        testSingleEngine('agora'),
        testSingleEngine('cloudflare_sfu'),
        testSingleEngine('builtin_webrtc'),
      ]);
      return res.json({
        success: Boolean(agoraRes.ok || sfuRes.ok || builtinRes.ok),
        results: {
          agora: agoraRes,
          cloudflare_sfu: sfuRes,
          builtin_webrtc: builtinRes,
        },
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        error: err instanceof Error ? err.message : 'Engine self-test failed.',
      });
    }
  });

  // 5. Client RTC Quality & Health Telemetry Ingestion (RTT, Jitter, Packet Loss, Connect/Failover)
  app.post('/api/rtc/telemetry', requireFirebaseAuth, (req, res) => {
    try {
      const body = req.body && typeof req.body === 'object' ? req.body : {};
      const engine = VALID_ENGINES.has(body.engine) ? body.engine : null;
      const event = VALID_TELEMETRY_EVENTS.has(body.event) ? body.event : null;
      if (!engine || !event) {
        return res.status(400).json({ success: false, error: 'Valid engine and event are required.' });
      }
      const bucket = telemetry.byEngine[engine];
      const sessionType = body.sessionType === 'live' ? 'live' : 'party';

      if (event === 'connect_success') {
        telemetry.connectAttempts += 1;
        telemetry.connectSuccesses += 1;
        bucket.successes += 1;
      } else if (event === 'connect_fail') {
        telemetry.connectAttempts += 1;
        telemetry.connectFailures += 1;
        bucket.failures += 1;
        recordErrorLog({
          engine,
          sessionType,
          code: body.errorCode || 'CONNECT_FAILED',
          message: body.errorMessage || 'RTC session connection failed',
          roomId: body.roomId,
          userId: req.firebaseUser?.uid,
        });
      } else if (event === 'reconnect_success') {
        telemetry.reconnectSuccesses += 1;
      } else if (event === 'reconnect_fail') {
        telemetry.reconnectFailures += 1;
        recordErrorLog({
          engine,
          sessionType,
          code: body.errorCode || 'RECONNECT_FAILED',
          message: body.errorMessage || 'RTC session reconnection failed',
          roomId: body.roomId,
          userId: req.firebaseUser?.uid,
        });
      } else if (event === 'failover') {
        telemetry.failoverCount += 1;
        bucket.failovers += 1;
        recordErrorLog({
          engine,
          sessionType,
          code: body.errorCode || 'AUTO_FAILOVER',
          message: body.errorMessage || `Automatic failover triggered from ${engine}`,
          roomId: body.roomId,
          userId: req.firebaseUser?.uid,
        });
      } else if (event === 'audio_interrupt') {
        telemetry.audioInterrupts += 1;
        recordErrorLog({
          engine,
          sessionType,
          code: body.errorCode || 'AUDIO_INTERRUPTED',
          message: body.errorMessage || 'Audio track interruption detected',
          roomId: body.roomId,
          userId: req.firebaseUser?.uid,
        });
      }

      const rttMs = Number(body.rttMs);
      if (Number.isFinite(rttMs) && rttMs >= 0 && rttMs <= 10_000) {
        pushBounded(bucket.rttSamples, rttMs);
      }
      const packetLossPct = Number(body.packetLossPct);
      if (Number.isFinite(packetLossPct) && packetLossPct >= 0 && packetLossPct <= 100) {
        pushBounded(bucket.lossSamples, packetLossPct);
      }
      const jitterMs = Number(body.jitterMs);
      if (Number.isFinite(jitterMs) && jitterMs >= 0 && jitterMs <= 5_000) {
        pushBounded(bucket.jitterSamples, jitterMs);
      }

      return res.json({ success: true });
    } catch {
      return res.status(400).json({ success: false, error: 'Invalid telemetry payload.' });
    }
  });

  // 6. Dedicated Agora Live Streaming Token Endpoint (separate `am_live_` channel namespace from Party Rooms)
  app.post('/api/agora/live/streams/:streamId/token', requireFirebaseAuth, async (req, res) => {
    try {
      const { streamId } = req.params;
      if (!isValidResourceId(streamId)) {
        return res.status(400).json({ success: false, error: 'Valid streamId is required.' });
      }
      if (!AGORA_APP_ID || !AGORA_APP_CERTIFICATE) {
        return res.status(503).json({
          success: false,
          code: 'AGORA_NOT_CONFIGURED',
          error:
            'Agora RTC is not configured on the backend server. Set AGORA_APP_ID and AGORA_APP_CERTIFICATE on Railway.',
        });
      }

      const uid = req.firebaseUser.uid;
      const idToken = req.firebaseIdToken;
      const wantPublish = Boolean(req.body?.wantPublish);
      const rawParentStreamId =
        typeof req.body?.parentStreamId === 'string' ? req.body.parentStreamId.trim() : '';
      const parentStreamId =
        rawParentStreamId && isValidResourceId(rawParentStreamId) ? rawParentStreamId : '';

      // Verify Live Stream state & role (check parent stream for Solo Live Guests too)
      const isGuestChannel = String(streamId).startsWith('lg_');
      const lookupStreamId = parentStreamId || (isGuestChannel ? '' : streamId);
      let streamDoc = lookupStreamId
        ? await fetchFirestoreDocument('liveStreams', lookupStreamId, idToken).catch(() => null)
        : null;
      if (!streamDoc && !wantPublish && lookupStreamId && !isGuestChannel) {
        await new Promise((r) => setTimeout(r, 300));
        streamDoc = await fetchFirestoreDocument('liveStreams', lookupStreamId, idToken).catch(() => null);
      }

      if (streamDoc) {
        const blocked = Array.isArray(streamDoc.blockedUserIds) ? streamDoc.blockedUserIds : [];
        const kicked = Array.isArray(streamDoc.kickedUserIds) ? streamDoc.kickedUserIds : [];
        if (blocked.includes(uid) || kicked.includes(uid)) {
          return res.status(403).json({
            success: false,
            code: 'USER_RESTRICTED',
            error: 'You are restricted from joining this live stream.',
          });
        }
      }

      const hostId = streamDoc?.host?.id || '';
      const safeUid = String(uid || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 36);
      const isOwnGuestPublishChannel =
        Boolean(parentStreamId) &&
        isGuestChannel &&
        (String(streamId).endsWith(`_${uid}`) ||
          (Boolean(safeUid) && String(streamId).includes(`_${safeUid.slice(0, 20)}`)));
      const isHostUser =
        hostId === uid ||
        (!parentStreamId && !isGuestChannel && (!streamDoc && wantPublish)) ||
        streamId === `live_host_${uid}`;
      const canPublish = wantPublish && (isHostUser || isOwnGuestPublishChannel);
      const agoraRole = canPublish ? RtcRole.PUBLISHER : RtcRole.SUBSCRIBER;
      const agoraUid = deriveAgoraNumericUid(uid);
      const sanitized = String(streamId).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 54);
      const channelName = `am_live_${sanitized}`;

      const token = RtcTokenBuilder.buildTokenWithUid(
        AGORA_APP_ID,
        AGORA_APP_CERTIFICATE,
        channelName,
        agoraUid,
        agoraRole,
        AGORA_TOKEN_TTL_SECONDS,
        AGORA_TOKEN_TTL_SECONDS
      );

      return res.json({
        success: true,
        appId: AGORA_APP_ID,
        streamId,
        userId: uid,
        channelName,
        uid: agoraUid,
        token,
        role: isHostUser ? 'host' : 'viewer',
        agoraRole: canPublish ? 'broadcaster' : 'audience',
        canPublish,
        canSubscribe: true,
        ttlSeconds: AGORA_TOKEN_TTL_SECONDS,
        expiresAt: Date.now() + AGORA_TOKEN_TTL_SECONDS * 1000,
      });
    } catch (error) {
      const status = error?.statusCode || 500;
      console.error('[Agora Live Token] Generation failed:', error?.message || error);
      return res.status(status).json({
        success: false,
        code: error?.code || 'AGORA_LIVE_TOKEN_ERROR',
        error: error?.message || 'Unable to generate Agora Live Streaming token.',
      });
    }
  });
}
