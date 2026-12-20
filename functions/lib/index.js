"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.monthlyLeaderboardMaintenance = exports.sendPushOnNotificationCreated = exports.processExpiredAccountDeletions = exports.cleanupStaleLiveStreams = exports.recordDeviceSecurityActivity = exports.verifyLoginEmailOtp = exports.sendLoginEmailOtp = exports.verifyEmailOtp = exports.sendEmailOtp = exports.switchDeviceAccount = exports.registerDeviceSwitchSession = exports.setAuthenticatedUserPassword = exports.completePreSignupWithPassword = exports.verifyPreSignupEmailOtp = exports.sendPreSignupEmailOtp = void 0;
const app_1 = require("firebase-admin/app");
const firestore_1 = require("firebase-admin/firestore");
const auth_1 = require("firebase-admin/auth");
const messaging_1 = require("firebase-admin/messaging");
const scheduler_1 = require("firebase-functions/v2/scheduler");
const https_1 = require("firebase-functions/v2/https");
const firestore_2 = require("firebase-functions/v2/firestore");
const logger = __importStar(require("firebase-functions/logger"));
const emailOtp_1 = require("./emailOtp");
const FIRESTORE_DATABASE_ID = process.env.FIREBASE_DATABASE_ID ||
    'ai-studio-alphamatelivepar-88a3637b-56a3-47f2-a3ab-b67bf1702cff';
const CLOUDFLARE_SFU_BASE = 'https://rtc.live.cloudflare.com/v1';
// Hosts update `lastHeartbeat` every 5 seconds; mark streams stale after 30s (6 missed beats).
const STALE_HEARTBEAT_TIMEOUT_MS = 30_000;
// Keep `isActive: false` briefly so connected viewers receive the ended snapshot before deletion.
const ENDED_STREAM_RETENTION_MS = 5 * 60 * 1000;
const MAX_BATCH_SIZE = 450;
const app = (0, app_1.getApps)().length > 0 ? (0, app_1.getApps)()[0] : (0, app_1.initializeApp)();
const db = (0, firestore_1.getFirestore)(app, FIRESTORE_DATABASE_ID);
const emailOtpCloudFunctions = (0, emailOtp_1.createEmailOtpCloudFunctions)(app, db);
exports.sendPreSignupEmailOtp = emailOtpCloudFunctions.sendPreSignupEmailOtp;
exports.verifyPreSignupEmailOtp = emailOtpCloudFunctions.verifyPreSignupEmailOtp;
exports.completePreSignupWithPassword = emailOtpCloudFunctions.completePreSignupWithPassword;
exports.setAuthenticatedUserPassword = emailOtpCloudFunctions.setAuthenticatedUserPassword;
exports.registerDeviceSwitchSession = emailOtpCloudFunctions.registerDeviceSwitchSession;
exports.switchDeviceAccount = emailOtpCloudFunctions.switchDeviceAccount;
exports.sendEmailOtp = emailOtpCloudFunctions.sendEmailOtp;
exports.verifyEmailOtp = emailOtpCloudFunctions.verifyEmailOtp;
exports.sendLoginEmailOtp = emailOtpCloudFunctions.sendLoginEmailOtp;
exports.verifyLoginEmailOtp = emailOtpCloudFunctions.verifyLoginEmailOtp;
/**
 * Records authenticated device telemetry and server-observed IP activity.
 * GPS coordinates are accepted only when the client explicitly reports location consent.
 */
exports.recordDeviceSecurityActivity = (0, https_1.onRequest)({ region: 'us-central1', cors: true, timeoutSeconds: 20, memory: '256MiB' }, async (req, res) => {
    res.set('Cache-Control', 'no-store');
    if (req.method !== 'POST') {
        res.status(405).json({ error: 'Method not allowed' });
        return;
    }
    try {
        const authorization = String(req.headers.authorization || '');
        const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
        if (!token) {
            res.status(401).json({ error: 'Authentication required' });
            return;
        }
        const decoded = await (0, auth_1.getAuth)(app).verifyIdToken(token);
        const uid = decoded.uid;
        const body = (req.body || {});
        const device = (body.device || {});
        const installationId = String(device.installationId || '').slice(0, 128);
        if (!installationId) {
            res.status(400).json({ error: 'Missing installation identifier' });
            return;
        }
        // Use the platform-provided request IP, never a client-supplied IP field.
        const ip = String(req.ip || '').slice(0, 64);
        const now = new Date().toISOString();
        const nowMs = Date.now();
        const userRef = db.collection('users').doc(uid);
        const userSnap = await userRef.get();
        const userData = userSnap.exists ? (userSnap.data() || {}) : {};
        const activeDeviceBans = await db.collection('device_bans').limit(500).get();
        const deviceBan = activeDeviceBans.docs.find((d) => {
            const b = d.data();
            return b.active !== false && (String(b.target || b.deviceId || b.fingerprint || '') === installationId ||
                String(b.target || b.deviceId || b.fingerprint || '') === String(device.model || ''));
        });
        const activeIpBans = await db.collection('ip_bans').limit(500).get();
        const ipBan = activeIpBans.docs.find((d) => {
            const b = d.data();
            return b.active !== false && String(b.target || b.ip || '') === ip;
        });
        const accountBanned = userData.isDeviceBanned === true ||
            userData.isBlocked === true || userData.isBanned === true ||
            userData.accountStatus === 'blocked' || userData.accountStatus === 'banned';
        if (deviceBan || ipBan || accountBanned) {
            res.status(403).json({ banned: true, message: 'Access restricted by Alpha Mate security.' });
            return;
        }
        const location = body.locationConsent === true && body.location &&
            Number.isFinite(Number(body.location.latitude)) &&
            Number.isFinite(Number(body.location.longitude))
            ? {
                latitude: Number(body.location.latitude),
                longitude: Number(body.location.longitude),
                accuracy: Math.max(0, Number(body.location.accuracy || 0)),
                source: 'device_gps',
                capturedAt: now,
            }
            : null;
        const deviceRecord = {
            uid,
            userId: uid,
            installationId,
            deviceId: installationId,
            deviceFingerprint: installationId,
            deviceModel: String(device.model || 'Unknown').slice(0, 160),
            model: String(device.model || 'Unknown').slice(0, 160),
            deviceBrand: String(device.brand || device.manufacturer || 'Unknown').slice(0, 100),
            manufacturer: String(device.manufacturer || device.brand || 'Unknown').slice(0, 100),
            deviceName: String(device.device || '').slice(0, 100),
            androidVersion: String(device.androidVersion || '').slice(0, 40),
            androidApi: Number(device.androidApi || 0),
            appVersion: String(body.appVersion || '').slice(0, 40),
            platform: String(body.platform || '').slice(0, 30),
            ipAddress: ip,
            lastIp: ip,
            location,
            locationConsent: body.locationConsent === true,
            lastSeenAt: now,
            lastSeenAtMs: nowMs,
            lastLoginAt: now,
            updatedAt: now,
        };
        await userRef.set({
            deviceId: installationId,
            deviceFingerprint: installationId,
            deviceModel: deviceRecord.deviceModel,
            deviceBrand: deviceRecord.deviceBrand,
            androidVersion: deviceRecord.androidVersion,
            appVersion: deviceRecord.appVersion,
            platform: deviceRecord.platform,
            ipAddress: ip,
            lastIp: ip,
            lastSeenAt: now,
            lastSeenAtMs: nowMs,
            lastLoginAt: now,
            ...(location ? { lastKnownLocation: location, deviceLocation: location } : {}),
        }, { merge: true });
        const sessionRef = userRef.collection('deviceSessions').doc(installationId);
        await sessionRef.set(deviceRecord, { merge: true });
        await db.collection('security_events').add({
            ...deviceRecord,
            eventType: 'device_activity',
            createdAt: now,
            createdAtMs: nowMs,
        });
        res.status(200).json({ ok: true, deviceModel: deviceRecord.deviceModel, ipAddress: ip });
    }
    catch (error) {
        logger.warn('Device security activity rejected', { message: error?.message });
        res.status(401).json({ error: 'Unable to verify security activity' });
    }
});
function extractTimestampMs(data, ...keys) {
    for (const key of keys) {
        const val = data[key];
        if (!val)
            continue;
        if (val instanceof firestore_1.Timestamp) {
            return val.toMillis();
        }
        const maybeTimestamp = val;
        if (typeof maybeTimestamp.toMillis === 'function') {
            return maybeTimestamp.toMillis();
        }
        if (typeof val === 'number' && Number.isFinite(val)) {
            return val;
        }
        if (typeof val === 'string') {
            const parsed = Date.parse(val);
            if (Number.isFinite(parsed))
                return parsed;
        }
    }
    return null;
}
async function closeCloudflareSfuSession(sfuSessionId) {
    const appId = process.env.REALTIME_SFU_APP_ID;
    const bearerToken = process.env.REALTIME_SFU_BEARER_TOKEN;
    if (!appId || !bearerToken || !sfuSessionId)
        return;
    try {
        const sessionUrl = `${CLOUDFLARE_SFU_BASE}/apps/${encodeURIComponent(appId)}/sessions/${encodeURIComponent(sfuSessionId)}`;
        const stateRes = await fetch(sessionUrl, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${bearerToken}`,
                Accept: 'application/json',
            },
        });
        if (!stateRes.ok)
            return;
        const stateJson = (await stateRes.json().catch(() => ({})));
        const mids = (Array.isArray(stateJson.tracks) ? stateJson.tracks : [])
            .map((t) => t?.mid)
            .filter((mid) => typeof mid === 'string' && mid.trim().length > 0);
        if (mids.length === 0)
            return;
        await fetch(`${sessionUrl}/tracks/close`, {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${bearerToken}`,
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify({
                tracks: mids.map((mid) => ({ mid })),
                force: true,
            }),
        });
    }
    catch (err) {
        logger.warn('Best-effort Cloudflare SFU cleanup failed', { sfuSessionId, err });
    }
}
/**
 * Scheduled Cloud Function running every minute to deactivate stale live streams
 * whose host stopped updating `lastHeartbeat` within 30 seconds, and purge expired docs.
 */
exports.cleanupStaleLiveStreams = (0, scheduler_1.onSchedule)({
    schedule: 'every 1 minutes',
    timeZone: 'UTC',
    timeoutSeconds: 60,
    memory: '256MiB',
}, async () => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    // 1. Deactivate active streams with missing/expired `lastHeartbeat`
    const activeSnapshot = await db
        .collection('liveStreams')
        .where('isActive', '==', true)
        .get();
    const staleDocs = activeSnapshot.docs.filter((docSnap) => {
        const data = docSnap.data();
        const heartbeatMs = extractTimestampMs(data, 'lastHeartbeat', 'lastHeartbeatMs', 'lastSeenAt', 'lastSeenAtMs', 'updatedAt', 'createdAt');
        if (heartbeatMs === null)
            return true;
        return nowMs - heartbeatMs > STALE_HEARTBEAT_TIMEOUT_MS;
    });
    for (let i = 0; i < staleDocs.length; i += MAX_BATCH_SIZE) {
        const chunk = staleDocs.slice(i, i + MAX_BATCH_SIZE);
        const batch = db.batch();
        for (const docSnap of chunk) {
            batch.update(docSnap.ref, {
                isActive: false,
                endedReason: 'heartbeat_timeout',
                endedAt: nowIso,
                updatedAt: nowIso,
            });
        }
        await batch.commit();
    }
    // Best-effort Cloudflare SFU teardown for timed-out sessions (if configured)
    await Promise.allSettled(staleDocs.map((docSnap) => {
        const sfuSessionId = docSnap.get('sfuSessionId');
        return typeof sfuSessionId === 'string' && sfuSessionId
            ? closeCloudflareSfuSession(sfuSessionId)
            : Promise.resolve();
    }));
    // 2. Purge inactive stream documents past the retention window
    const endedSnapshot = await db
        .collection('liveStreams')
        .where('isActive', '==', false)
        .limit(500)
        .get();
    const expiredDocs = endedSnapshot.docs.filter((docSnap) => {
        const data = docSnap.data();
        const endedMs = extractTimestampMs(data, 'endedAt', 'lastHeartbeat', 'lastHeartbeatMs', 'updatedAt', 'createdAt');
        if (endedMs === null)
            return true;
        return nowMs - endedMs > ENDED_STREAM_RETENTION_MS;
    });
    for (let i = 0; i < expiredDocs.length; i += MAX_BATCH_SIZE) {
        const chunk = expiredDocs.slice(i, i + MAX_BATCH_SIZE);
        const batch = db.batch();
        for (const docSnap of chunk) {
            batch.delete(docSnap.ref);
        }
        await batch.commit();
    }
    if (staleDocs.length > 0 || expiredDocs.length > 0) {
        logger.info('Cleaned up stale live stream sessions', {
            deactivatedCount: staleDocs.length,
            purgedCount: expiredDocs.length,
        });
    }
});
/**
 * Scheduled Cloud Function running hourly to permanently delete accounts whose
 * OTP-verified 15-day Official Pending Deletion window has elapsed without recovery.
 */
exports.processExpiredAccountDeletions = (0, scheduler_1.onSchedule)({
    schedule: 'every 60 minutes',
    timeZone: 'UTC',
    timeoutSeconds: 120,
    memory: '256MiB',
}, async () => {
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const pendingSnap = await db
        .collection('accountDeletionRequests')
        .where('status', '==', 'pending_official_deletion')
        .limit(200)
        .get();
    const adminAuth = (0, auth_1.getAuth)(app);
    let processedCount = 0;
    for (const reqDoc of pendingSnap.docs) {
        const data = reqDoc.data();
        const uid = String(data.uid || reqDoc.id);
        const scheduledMs = extractTimestampMs(data, 'scheduledPermanentDeletionAt');
        if (scheduledMs === null || scheduledMs > nowMs)
            continue;
        try {
            await db.collection('users').doc(uid).delete().catch(() => { });
            await db.collection('presence').doc(uid).delete().catch(() => { });
            try {
                await adminAuth.deleteUser(uid);
            }
            catch (authErr) {
                if (authErr?.code !== 'auth/user-not-found') {
                    logger.warn('Failed deleting Firebase Auth user during 15-day purge', { uid, authErr });
                }
            }
            await reqDoc.ref.set({
                status: 'permanently_deleted',
                permanentlyDeletedAt: nowIso,
                updatedAt: nowIso,
                processedBy: 'auto_15_day_scheduler',
            }, { merge: true });
            processedCount += 1;
        }
        catch (err) {
            logger.error('Failed processing expired permanent account deletion', { uid, err });
        }
    }
    if (processedCount > 0) {
        logger.info('Processed expired 15-day permanent account deletions', { processedCount });
    }
    const purgedOtps = await emailOtpCloudFunctions.purgeExpiredOtpChallenges().catch(() => 0);
    if (purgedOtps > 0) {
        logger.info('Purged expired Email OTP challenge documents', { purgedOtps });
    }
});
function mapNotificationTypeToCategoryKey(type) {
    switch (type) {
        case 'live_on':
        case 'live_invite':
            return 'liveOn';
        case 'party_invite':
            return 'partyInvites';
        case 'friend_request':
        case 'follow':
            return 'friendRequests';
        case 'gift':
            return 'gifts';
        case 'comment':
            return 'comments';
        case 'message':
            return 'messages';
        case 'like':
            return 'likes';
        case 'pk_invite':
            return 'pkBattles';
        case 'wallet':
        case 'agency':
        case 'system':
        default:
            return 'walletAndSystem';
    }
}
function mapNotificationTypeToAndroidChannel(type) {
    switch (type) {
        case 'live_on':
        case 'live_invite':
        case 'party_invite':
        case 'pk_invite':
            return 'alpha_live_alerts';
        case 'gift':
        case 'wallet':
            return 'alpha_rewards_alerts';
        case 'friend_request':
        case 'follow':
        case 'comment':
        case 'like':
        case 'message':
            return 'alpha_social_alerts';
        case 'agency':
        case 'system':
        default:
            return 'alpha_agency_chat';
    }
}
/**
 * Firestore trigger: dispatches a real FCM push notification whenever a
 * notification document is written to `users/{userId}/notifications/{notificationId}`
 * and the recipient's notificationPreferences allow that category.
 */
exports.sendPushOnNotificationCreated = (0, firestore_2.onDocumentCreated)({
    document: 'users/{userId}/notifications/{notificationId}',
    database: FIRESTORE_DATABASE_ID,
}, async (event) => {
    const snapshot = event.data;
    if (!snapshot)
        return;
    const userId = event.params.userId;
    const notif = snapshot.data();
    const notifType = String(notif.type || 'system');
    const title = String(notif.title || 'Alpha Mate');
    const body = String(notif.message || '');
    try {
        const userSnap = await db.collection('users').doc(userId).get();
        if (!userSnap.exists)
            return;
        const userData = userSnap.data();
        const prefs = userData.notificationPreferences;
        if (prefs?.enabled === false) {
            logger.info('Push skipped: master notifications disabled by user', { userId, notifType });
            return;
        }
        const categoryKey = mapNotificationTypeToCategoryKey(notifType);
        if (prefs?.categories && prefs.categories[categoryKey] === false) {
            logger.info('Push skipped: category disabled by user preference', {
                userId,
                notifType,
                categoryKey,
            });
            return;
        }
        const token = typeof userData.pushNotificationToken === 'string' ? userData.pushNotificationToken.trim() : '';
        if (!token ||
            token.startsWith('web_push_') ||
            token.startsWith('web-simulated-token-')) {
            return;
        }
        const channelId = mapNotificationTypeToAndroidChannel(notifType);
        await (0, messaging_1.getMessaging)(app).send({
            token,
            notification: {
                title,
                body,
            },
            data: {
                notificationId: event.params.notificationId,
                type: notifType,
                category: categoryKey,
                screen: String(notif.screen || ''),
                tab: String(notif.tab || ''),
                roomId: String(notif.roomId || ''),
                streamId: String(notif.streamId || ''),
                reelId: String(notif.reelId || ''),
                chatId: String(notif.chatId || ''),
                senderId: String(notif.senderId || ''),
            },
            android: {
                priority: 'high',
                notification: {
                    channelId,
                    sound: 'default',
                },
            },
            apns: {
                payload: {
                    aps: {
                        sound: 'default',
                        badge: 1,
                    },
                },
            },
        });
    }
    catch (err) {
        logger.warn('FCM send failed for notification', {
            userId,
            notificationId: event.params.notificationId,
            errorCode: err?.code,
            errorMessage: err?.message,
        });
    }
});
/**
 * Scheduled Cloud Function running daily at 00:05 UTC to enforce the monthly
 * leaderboard retention policy: keeps the active calendar month and up to 1 previous
 * calendar month (max ~1-2 months), deleting expired monthly entry partitions.
 */
exports.monthlyLeaderboardMaintenance = (0, scheduler_1.onSchedule)({
    schedule: '5 0 * * *',
    timeZone: 'UTC',
    timeoutSeconds: 180,
    memory: '256MiB',
}, async () => {
    const now = new Date();
    const currentYear = now.getUTCFullYear();
    const currentMonth = now.getUTCMonth(); // 0..11
    const formatKey = (y, mZero) => `${y}-${String(mZero + 1).padStart(2, '0')}`;
    const prevDate = new Date(Date.UTC(currentYear, currentMonth - 1, 1));
    const allowedMonthKeys = new Set([
        formatKey(currentYear, currentMonth),
        formatKey(prevDate.getUTCFullYear(), prevDate.getUTCMonth()),
    ]);
    const monthsSnap = await db.collection('leaderboardMonths').listDocuments();
    let purgedEntries = 0;
    for (const monthDocRef of monthsSnap) {
        if (allowedMonthKeys.has(monthDocRef.id))
            continue;
        const entriesSnap = await monthDocRef.collection('entries').limit(450).get();
        if (!entriesSnap.empty) {
            const batch = db.batch();
            for (const entryDoc of entriesSnap.docs) {
                batch.delete(entryDoc.ref);
            }
            await batch.commit();
            purgedEntries += entriesSnap.size;
        }
        if (entriesSnap.size < 450) {
            await monthDocRef.delete().catch(() => { });
        }
    }
    if (purgedEntries > 0) {
        logger.info('Purged expired monthly leaderboard partitions', {
            keptMonths: Array.from(allowedMonthKeys),
            purgedEntries,
        });
    }
});
//# sourceMappingURL=index.js.map