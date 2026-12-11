import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const PRIVACY_STORE_PATH = path.join(DATA_DIR, 'party-room-privacy.json');
const BACKGROUNDS_UPLOAD_DIR = path.join(__dirname, 'public', 'uploads', 'party-backgrounds');

const MAX_BG_BYTES = 8 * 1024 * 1024; // 8 MB
const PASSWORD_MIN_LEN = 4;
const PASSWORD_MAX_LEN = 64;
const ACCESS_TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const RATE_LIMIT_MAX_ATTEMPTS = 10;

// Ephemeral-safe HMAC secret (uses env secret when configured, or persists a generated server secret in data/)
function resolveHmacSecret() {
  const fromEnv = (process.env.PARTY_ROOM_TOKEN_SECRET || process.env.SESSION_SECRET || '').trim();
  if (fromEnv.length >= 16) return fromEnv;
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const secretFile = path.join(DATA_DIR, '.party-token-secret');
    if (fs.existsSync(secretFile)) {
      const saved = fs.readFileSync(secretFile, 'utf8').trim();
      if (saved.length >= 32) return saved;
    }
    const generated = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(secretFile, generated, { mode: 0o600 });
    return generated;
  } catch {
    return crypto.randomBytes(32).toString('hex');
  }
}

const HMAC_SECRET = resolveHmacSecret();

function isSafeRoomId(id) {
  return typeof id === 'string' && /^[a-zA-Z0-9_-]{3,128}$/.test(id);
}

function getCanonicalPartyRoomId(hostUid) {
  const clean = String(hostUid || '').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 96);
  return `party_room_${clean}`;
}

/**
 * Cryptographically strong salted scrypt password hashing (never stores plaintext).
 */
export function hashRoomPassword(plainPassword) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(plainPassword), salt, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt$${salt}$${derived.toString('hex')}`;
}

/**
 * Timing-safe scrypt password verification.
 */
export function verifyRoomPassword(plainPassword, storedHash) {
  if (typeof plainPassword !== 'string' || typeof storedHash !== 'string') return false;
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, hashHex] = parts;
  if (!salt || !hashHex) return false;
  try {
    const expected = Buffer.from(hashHex, 'hex');
    const actual = crypto.scryptSync(plainPassword, salt, expected.length, { N: 16384, r: 8, p: 1 });
    if (actual.length !== expected.length) return false;
    return crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

function signRoomAccessToken(roomId, uid, passwordVersion) {
  const payload = {
    r: roomId,
    u: uid,
    v: Number(passwordVersion || 1),
    exp: Date.now() + ACCESS_TOKEN_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', HMAC_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyRoomAccessToken(token, roomId, uid, expectedVersion) {
  if (typeof token !== 'string' || !token.includes('.')) return false;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return false;
  try {
    const expectedSig = crypto.createHmac('sha256', HMAC_SECRET).update(encoded).digest('base64url');
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return false;
    }
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload || payload.r !== roomId || payload.u !== uid) return false;
    if (typeof payload.exp !== 'number' || payload.exp < Date.now()) return false;
    if (expectedVersion && Number(payload.v) !== Number(expectedVersion)) return false;
    return true;
  } catch {
    return false;
  }
}

function detectImageMagicBytes(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return null;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { ext: 'png', mime: 'image/png' };
  }
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' };
  }
  // GIF: GIF8
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) {
    return { ext: 'gif', mime: 'image/gif' };
  }
  // WebP: RIFF....WEBP
  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return { ext: 'webp', mime: 'image/webp' };
  }
  return null;
}

export function createPartyPrivacyStore() {
  /** @type {Map<string, { roomId: string, hostId: string, isPrivate: boolean, passwordHash: string | null, passwordVersion: number, updatedAtMs: number }>} */
  const records = new Map();
  /** @type {Map<string, Map<string, number>>} roomId -> Map<uid, passwordVersion> */
  const grants = new Map();
  /** @type {Map<string, { count: number, resetAtMs: number }>} */
  const attempts = new Map();

  function loadFromDisk() {
    try {
      if (!fs.existsSync(PRIVACY_STORE_PATH)) return;
      const raw = JSON.parse(fs.readFileSync(PRIVACY_STORE_PATH, 'utf8'));
      if (raw && typeof raw === 'object') {
        for (const [roomId, rec] of Object.entries(raw)) {
          if (rec && typeof rec === 'object' && isSafeRoomId(roomId)) {
            records.set(roomId, {
              roomId,
              hostId: String(rec.hostId || ''),
              isPrivate: Boolean(rec.isPrivate && rec.passwordHash),
              passwordHash: typeof rec.passwordHash === 'string' ? rec.passwordHash : null,
              passwordVersion: Math.max(1, Number(rec.passwordVersion || 1)),
              updatedAtMs: Number(rec.updatedAtMs || Date.now()),
            });
          }
        }
      }
    } catch {
      // ignore corrupted file; start clean
    }
  }

  function saveToDisk() {
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      const obj = {};
      for (const [roomId, rec] of records.entries()) {
        obj[roomId] = rec;
      }
      const tmpPath = `${PRIVACY_STORE_PATH}.tmp`;
      fs.writeFileSync(tmpPath, JSON.stringify(obj, null, 2), { mode: 0o600 });
      fs.renameSync(tmpPath, PRIVACY_STORE_PATH);
    } catch {
      // Non-fatal in read-only containers; in-memory store stays authoritative for session
    }
  }

  loadFromDisk();

  function checkRateLimit(roomId, uid) {
    const key = `${roomId}:${uid}`;
    const now = Date.now();
    if (attempts.size > 500) {
      for (const [k, v] of Array.from(attempts.entries())) {
        if (v.resetAtMs <= now) attempts.delete(k);
      }
    }
    const entry = attempts.get(key);
    if (!entry || entry.resetAtMs <= now) {
      attempts.set(key, { count: 1, resetAtMs: now + RATE_LIMIT_WINDOW_MS });
      return { allowed: true, retryAfterSec: 0 };
    }
    if (entry.count >= RATE_LIMIT_MAX_ATTEMPTS) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((entry.resetAtMs - now) / 1000)),
      };
    }
    entry.count += 1;
    return { allowed: true, retryAfterSec: 0 };
  }

  function clearRateLimit(roomId, uid) {
    attempts.delete(`${roomId}:${uid}`);
  }

  return {
    getRoomPrivacy(roomId) {
      return records.get(roomId) || null;
    },

    setRoomPrivacy({ roomId, hostId, isPrivate, password }) {
      const prev = records.get(roomId);
      const now = Date.now();
      if (!isPrivate) {
        const nextVersion = (prev?.passwordVersion || 1) + 1;
        const next = {
          roomId,
          hostId,
          isPrivate: false,
          passwordHash: null,
          passwordVersion: nextVersion,
          updatedAtMs: now,
        };
        records.set(roomId, next);
        grants.delete(roomId);
        saveToDisk();
        return {
          isPrivate: false,
          passwordVersion: nextVersion,
          accessToken: signRoomAccessToken(roomId, hostId, nextVersion),
        };
      }

      const trimmedPassword = String(password || '').trim();
      const passwordHash = trimmedPassword
        ? hashRoomPassword(trimmedPassword)
        : prev?.passwordHash || null;

      if (!passwordHash) {
        const err = new Error('A room password (minimum 4 characters) is required for Private Rooms.');
        err.statusCode = 400;
        throw err;
      }

      const nextVersion = (prev?.passwordVersion || 0) + 1;
      const next = {
        roomId,
        hostId,
        isPrivate: true,
        passwordHash,
        passwordVersion: nextVersion,
        updatedAtMs: now,
      };
      records.set(roomId, next);
      // Invalidate previous non-host grants whenever password changes
      const roomGrants = new Map();
      roomGrants.set(hostId, nextVersion);
      grants.set(roomId, roomGrants);
      saveToDisk();

      return {
        isPrivate: true,
        passwordVersion: nextVersion,
        accessToken: signRoomAccessToken(roomId, hostId, nextVersion),
      };
    },

    verifyAndGrant({ roomId, uid, password }) {
      const rec = records.get(roomId);
      if (!rec || !rec.isPrivate || !rec.passwordHash) {
        return {
          ok: true,
          isPrivate: false,
          passwordVersion: rec?.passwordVersion || 1,
          accessToken: signRoomAccessToken(roomId, uid, rec?.passwordVersion || 1),
        };
      }

      if (rec.hostId && rec.hostId === uid) {
        return {
          ok: true,
          isPrivate: true,
          passwordVersion: rec.passwordVersion,
          accessToken: signRoomAccessToken(roomId, uid, rec.passwordVersion),
        };
      }

      const rl = checkRateLimit(roomId, uid);
      if (!rl.allowed) {
        return {
          ok: false,
          statusCode: 429,
          error: `Too many wrong password attempts. Please wait ${rl.retryAfterSec}s before trying again.`,
        };
      }

      const valid = verifyRoomPassword(String(password || '').trim(), rec.passwordHash);
      if (!valid) {
        return {
          ok: false,
          statusCode: 403,
          error: 'Incorrect room password. Please try again.',
        };
      }

      clearRateLimit(roomId, uid);
      let roomGrants = grants.get(roomId);
      if (!roomGrants) {
        roomGrants = new Map();
        grants.set(roomId, roomGrants);
      }
      roomGrants.set(uid, rec.passwordVersion);

      return {
        ok: true,
        isPrivate: true,
        passwordVersion: rec.passwordVersion,
        accessToken: signRoomAccessToken(roomId, uid, rec.passwordVersion),
      };
    },

    hasAccess({ roomId, uid, accessToken, hostIdHint }) {
      const rec = records.get(roomId);
      if (!rec || !rec.isPrivate || !rec.passwordHash) return true;
      if (uid && (rec.hostId === uid || (hostIdHint && hostIdHint === uid))) return true;
      if (uid && roomId === getCanonicalPartyRoomId(uid)) return true;

      const roomGrants = grants.get(roomId);
      if (roomGrants && roomGrants.get(uid) === rec.passwordVersion) {
        return true;
      }
      if (accessToken && verifyRoomAccessToken(accessToken, roomId, uid, rec.passwordVersion)) {
        // Hydrate server-side grant so subsequent WS/Agora calls work seamlessly
        let g = grants.get(roomId);
        if (!g) {
          g = new Map();
          grants.set(roomId, g);
        }
        g.set(uid, rec.passwordVersion);
        return true;
      }
      return false;
    },

    clearRoomPrivacy(roomId) {
      records.delete(roomId);
      grants.delete(roomId);
      saveToDisk();
    },
  };
}

export function registerPartyFeatureRoutes(app, { requireFirebaseAuth, fetchFirestoreDocument }) {
  const privacyStore = createPartyPrivacyStore();
  app.locals.partyPrivacyStore = privacyStore;

  try {
    fs.mkdirSync(BACKGROUNDS_UPLOAD_DIR, { recursive: true });
  } catch {
    // ignore if created lazily on first upload
  }

  // 1. Host-only Private Room Privacy & Password Setup / Change / Remove
  app.post('/api/party/rooms/:roomId/privacy', requireFirebaseAuth, async (req, res) => {
    try {
      const roomId = String(req.params.roomId || '').trim();
      if (!isSafeRoomId(roomId)) {
        return res.status(400).json({ success: false, error: 'Valid roomId is required.' });
      }

      const uid = req.firebaseUser.uid;
      const canonicalId = getCanonicalPartyRoomId(uid);
      let isHost = roomId === canonicalId;

      if (!isHost) {
        const roomDoc =
          (await fetchFirestoreDocument(`partyRooms/${encodeURIComponent(roomId)}`, req.firebaseIdToken).catch(
            () => null
          )) ||
          app.locals.realtimeRegistry?.getPartyRoom?.(roomId) ||
          null;
        if (roomDoc?.host?.id === uid) {
          isHost = true;
        }
      }

      if (!isHost) {
        return res.status(403).json({
          success: false,
          error: 'Only the Party Room Host can change room privacy or password.',
        });
      }

      const isPrivate = Boolean(req.body?.isPrivate);
      const rawPassword = typeof req.body?.password === 'string' ? req.body.password.trim() : '';

      if (isPrivate) {
        const existing = privacyStore.getRoomPrivacy(roomId);
        if (!rawPassword && !existing?.passwordHash) {
          return res.status(400).json({
            success: false,
            error: `Password must be between ${PASSWORD_MIN_LEN} and ${PASSWORD_MAX_LEN} characters.`,
          });
        }
        if (rawPassword && (rawPassword.length < PASSWORD_MIN_LEN || rawPassword.length > PASSWORD_MAX_LEN)) {
          return res.status(400).json({
            success: false,
            error: `Password must be between ${PASSWORD_MIN_LEN} and ${PASSWORD_MAX_LEN} characters.`,
          });
        }
      }

      const result = privacyStore.setRoomPrivacy({
        roomId,
        hostId: uid,
        isPrivate,
        password: rawPassword,
      });

      return res.json({
        success: true,
        roomId,
        isPrivate: result.isPrivate,
        passwordVersion: result.passwordVersion,
        accessToken: result.accessToken,
      });
    } catch (error) {
      const status = error?.statusCode || 500;
      return res.status(status).json({
        success: false,
        error: error?.message || 'Unable to update party room privacy.',
      });
    }
  });

  // 2. Authenticated Private Room Password Verification (timing-safe scrypt + rate limited)
  app.post('/api/party/rooms/:roomId/verify-password', requireFirebaseAuth, async (req, res) => {
    try {
      const roomId = String(req.params.roomId || '').trim();
      if (!isSafeRoomId(roomId)) {
        return res.status(400).json({ success: false, error: 'Valid roomId is required.' });
      }

      const uid = req.firebaseUser.uid;
      const password = typeof req.body?.password === 'string' ? req.body.password : '';
      if (!password.trim()) {
        return res.status(400).json({ success: false, error: 'Please enter the room password.' });
      }

      const verification = privacyStore.verifyAndGrant({ roomId, uid, password });
      if (!verification.ok) {
        return res.status(verification.statusCode || 403).json({
          success: false,
          code: verification.statusCode === 429 ? 'RATE_LIMITED' : 'INVALID_PASSWORD',
          error: verification.error || 'Incorrect room password.',
        });
      }

      return res.json({
        success: true,
        roomId,
        isPrivate: verification.isPrivate,
        passwordVersion: verification.passwordVersion,
        accessToken: verification.accessToken,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: error?.message || 'Unable to verify room password.',
      });
    }
  });

  // 3. Authenticated Private Room Access Check
  app.get('/api/party/rooms/:roomId/access-check', requireFirebaseAuth, (req, res) => {
    const roomId = String(req.params.roomId || '').trim();
    if (!isSafeRoomId(roomId)) {
      return res.status(400).json({ success: false, error: 'Valid roomId is required.' });
    }
    const uid = req.firebaseUser.uid;
    const accessToken =
      typeof req.headers['x-party-access-token'] === 'string'
        ? req.headers['x-party-access-token']
        : typeof req.query.accessToken === 'string'
        ? req.query.accessToken
        : '';
    const rec = privacyStore.getRoomPrivacy(roomId);
    const hasAccess = privacyStore.hasAccess({ roomId, uid, accessToken });
    return res.json({
      success: true,
      roomId,
      isPrivate: Boolean(rec?.isPrivate && rec?.passwordHash),
      passwordVersion: rec?.passwordVersion || 1,
      hasAccess,
    });
  });

  // 4. Party Room Gallery Background Upload (validates magic bytes, persists & serves publicly with immutable caching)
  app.post(
    '/api/party/backgrounds/upload',
    requireFirebaseAuth,
    express.json({ limit: '12mb' }),
    async (req, res) => {
      try {
        const uid = req.firebaseUser.uid;
        const dataUrl = typeof req.body?.imageDataUrl === 'string' ? req.body.imageDataUrl.trim() : '';
        if (!dataUrl || !dataUrl.startsWith('data:image/')) {
          return res.status(400).json({
            success: false,
            error: 'Valid image data is required.',
          });
        }
        const commaIdx = dataUrl.indexOf(',');
        if (commaIdx === -1) {
          return res.status(400).json({ success: false, error: 'Malformed image payload.' });
        }
        const base64Part = dataUrl.slice(commaIdx + 1).replace(/\s+/g, '');
        const buffer = Buffer.from(base64Part, 'base64');
        if (!buffer.length || buffer.length > MAX_BG_BYTES) {
          return res.status(buffer.length > MAX_BG_BYTES ? 413 : 400).json({
            success: false,
            error: buffer.length > MAX_BG_BYTES ? 'Background image exceeds 8 MB limit.' : 'Image is empty.',
          });
        }

        const detected = detectImageMagicBytes(buffer);
        if (!detected) {
          return res.status(400).json({
            success: false,
            error: 'Unsupported image format. Please choose a PNG, JPG, WebP, or GIF image.',
          });
        }

        fs.mkdirSync(BACKGROUNDS_UPLOAD_DIR, { recursive: true });
        const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24) || 'host';
        const randomHex = crypto.randomBytes(8).toString('hex');
        const filename = `bg_${safeUid}_${Date.now()}_${randomHex}.${detected.ext}`;
        const destPath = path.resolve(BACKGROUNDS_UPLOAD_DIR, filename);
        const rootDir = path.resolve(BACKGROUNDS_UPLOAD_DIR);
        if (!destPath.startsWith(`${rootDir}${path.sep}`)) {
          return res.status(400).json({ success: false, error: 'Invalid upload path.' });
        }

        await fs.promises.writeFile(destPath, buffer);

        const publicPath = `/uploads/party-backgrounds/${filename}`;
        return res.json({
          success: true,
          url: publicPath,
          mimeType: detected.mime,
          sizeBytes: buffer.length,
        });
      } catch (error) {
        return res.status(500).json({
          success: false,
          error: error?.message || 'Unable to upload background image.',
        });
      }
    }
  );

  // 5. Serve uploaded Party Room Gallery Backgrounds safely with strong caching
  app.get('/uploads/party-backgrounds/:filename', (req, res) => {
    const filename = String(req.params.filename || '').trim();
    if (!/^[a-zA-Z0-9_-]{4,120}\.(png|jpg|jpeg|webp|gif)$/i.test(filename)) {
      return res.status(400).end();
    }
    const rootDir = path.resolve(BACKGROUNDS_UPLOAD_DIR);
    const fullPath = path.resolve(rootDir, filename);
    if (!fullPath.startsWith(`${rootDir}${path.sep}`)) {
      return res.status(403).end();
    }
    if (!fs.existsSync(fullPath)) {
      return res.status(404).end();
    }
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.sendFile(fullPath);
  });
}
