import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import express from 'express';
import { sanitizeAndAnalyzeSvg, probeMediaFile } from './server-gift-media.js';

/**
 * STRICT IN-APP SUPER ADMIN ALLOWLIST
 * ONLY accounts created with these two verified email addresses may access
 * In-App Super Admin APIs, media uploads, or configuration controls.
 * Existing External Admin Panel (/api/admin/*) remains completely separate and untouched.
 */
export const SUPER_ADMIN_EMAILS = new Set([
  'alphamateapp@gmail.com',
  'saifkhokhar657@gmail.com',
  'faiziromeo102@gmail.com',
]);

export function isSuperAdminEmail(email) {
  return SUPER_ADMIN_EMAILS.has(String(email || '').trim().toLowerCase());
}

const PUBLIC_ROOT = path.resolve(process.cwd(), 'public');
const SUPER_ADMIN_MEDIA_ROOT = path.resolve(PUBLIC_ROOT, 'uploads', 'super-admin-media');
const MEDIA_INDEX_FILE = path.resolve(SUPER_ADMIN_MEDIA_ROOT, '_media_index.json');
const LEGACY_GIFTS_UPLOAD_ROOT = path.resolve(PUBLIC_ROOT, 'uploads', 'gifts');

const MAX_SIZE_BYTES = {
  png: 10 * 1024 * 1024, // 10 MB
  svg: 3 * 1024 * 1024, // 3 MB
  svg_animated: 3 * 1024 * 1024, // 3 MB
  webm: 35 * 1024 * 1024, // 35 MB
  mp4: 35 * 1024 * 1024, // 35 MB
  webp: 10 * 1024 * 1024,
  jpg: 10 * 1024 * 1024,
  gif: 15 * 1024 * 1024,
  mp3: 8 * 1024 * 1024,
  ogg: 8 * 1024 * 1024,
  wav: 12 * 1024 * 1024,
};

const ALLOWED_EXTENSIONS = new Set([
  '.png',
  '.webm',
  '.svg',
  '.mp4',
  '.webp',
  '.jpg',
  '.jpeg',
  '.gif',
  '.mp3',
  '.ogg',
  '.wav',
]);

function ensureSuperAdminMediaDirSync() {
  if (!fs.existsSync(SUPER_ADMIN_MEDIA_ROOT)) {
    fs.mkdirSync(SUPER_ADMIN_MEDIA_ROOT, { recursive: true });
  }
}

function isPathInsideDir(targetPath, allowedDir) {
  const resolvedTarget = path.resolve(targetPath);
  const resolvedBase = path.resolve(allowedDir);
  return resolvedTarget === resolvedBase || resolvedTarget.startsWith(resolvedBase + path.sep);
}

/**
 * Validates binary magic bytes so forged file extensions are strictly rejected.
 */
export function detectAndValidateMediaMagic(buffer, ext) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 4) {
    return { valid: false, error: 'Uploaded file is empty or corrupted.' };
  }

  const normalizedExt = String(ext || '').toLowerCase();

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (normalizedExt === '.png') {
    const isPng =
      buffer.length >= 8 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47 &&
      buffer[4] === 0x0d &&
      buffer[5] === 0x0a &&
      buffer[6] === 0x1a &&
      buffer[7] === 0x0a;
    if (!isPng) {
      return { valid: false, error: 'Invalid PNG file signature (magic bytes mismatch).' };
    }
    return { valid: true, format: 'png', mimeType: 'image/png', kind: 'image' };
  }

  // WebM / Matroska EBML header: 1A 45 DF A3
  if (normalizedExt === '.webm') {
    const isEbml =
      buffer[0] === 0x1a &&
      buffer[1] === 0x45 &&
      buffer[2] === 0xdf &&
      buffer[3] === 0xa3;
    if (!isEbml) {
      return { valid: false, error: 'Invalid WebM file signature (expected EBML header).' };
    }
    return { valid: true, format: 'webm', mimeType: 'video/webm', kind: 'animation' };
  }

  // MP4 / ISO BMFF: 'ftyp' at byte offset 4
  if (normalizedExt === '.mp4') {
    const isMp4 =
      buffer.length >= 12 &&
      buffer[4] === 0x66 &&
      buffer[5] === 0x74 &&
      buffer[6] === 0x79 &&
      buffer[7] === 0x70;
    if (!isMp4) {
      return { valid: false, error: 'Invalid MP4 file signature (missing ISO BMFF ftyp box).' };
    }
    return { valid: true, format: 'mp4', mimeType: 'video/mp4', kind: 'animation' };
  }

  // SVG / Animated SVG: UTF-8 text containing <svg root tag
  if (normalizedExt === '.svg') {
    // Reject binary files pretending to be SVG (null bytes)
    const sample = buffer.subarray(0, Math.min(buffer.length, 4096));
    if (sample.includes(0x00)) {
      return { valid: false, error: 'Binary payload rejected for SVG upload.' };
    }
    const text = buffer.toString('utf8');
    if (!/<svg[\s>]/i.test(text)) {
      return { valid: false, error: 'Invalid SVG file: missing <svg> root element.' };
    }
    return { valid: true, format: 'svg', mimeType: 'image/svg+xml', kind: 'vector' };
  }

  // JPEG: FF D8 FF
  if (normalizedExt === '.jpg' || normalizedExt === '.jpeg') {
    const isJpg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    if (!isJpg) {
      return { valid: false, error: 'Invalid JPEG file signature.' };
    }
    return { valid: true, format: 'jpg', mimeType: 'image/jpeg', kind: 'image' };
  }

  // WebP: RIFF....WEBP
  if (normalizedExt === '.webp') {
    const isWebp =
      buffer.length >= 12 &&
      buffer[0] === 0x52 &&
      buffer[1] === 0x49 &&
      buffer[2] === 0x46 &&
      buffer[3] === 0x46 &&
      buffer[8] === 0x57 &&
      buffer[9] === 0x45 &&
      buffer[10] === 0x42 &&
      buffer[11] === 0x50;
    if (!isWebp) {
      return { valid: false, error: 'Invalid WebP file signature.' };
    }
    return { valid: true, format: 'webp', mimeType: 'image/webp', kind: 'image' };
  }

  // GIF: GIF87a or GIF89a
  if (normalizedExt === '.gif') {
    const isGif =
      buffer.length >= 6 &&
      buffer[0] === 0x47 &&
      buffer[1] === 0x49 &&
      buffer[2] === 0x46 &&
      buffer[3] === 0x38 &&
      (buffer[4] === 0x37 || buffer[4] === 0x39) &&
      buffer[5] === 0x61;
    if (!isGif) {
      return { valid: false, error: 'Invalid GIF file signature.' };
    }
    return { valid: true, format: 'gif', mimeType: 'image/gif', kind: 'animation' };
  }

  // Audio preview/SFX: MP3 (ID3 or frame sync), OGG (OggS), WAV (RIFF....WAVE)
  if (normalizedExt === '.mp3') {
    const isId3 = buffer[0] === 0x49 && buffer[1] === 0x44 && buffer[2] === 0x33;
    const isSync = buffer[0] === 0xff && (buffer[1] & 0xe0) === 0xe0;
    if (!isId3 && !isSync) {
      return { valid: false, error: 'Invalid MP3 audio file signature.' };
    }
    return { valid: true, format: 'mp3', mimeType: 'audio/mpeg', kind: 'audio' };
  }
  if (normalizedExt === '.ogg') {
    const isOgg =
      buffer[0] === 0x4f && buffer[1] === 0x67 && buffer[2] === 0x67 && buffer[3] === 0x53;
    if (!isOgg) {
      return { valid: false, error: 'Invalid OGG audio file signature.' };
    }
    return { valid: true, format: 'ogg', mimeType: 'audio/ogg', kind: 'audio' };
  }
  if (normalizedExt === '.wav') {
    const isWav =
      buffer.length >= 12 &&
      buffer[0] === 0x52 &&
      buffer[1] === 0x49 &&
      buffer[2] === 0x46 &&
      buffer[3] === 0x46 &&
      buffer[8] === 0x57 &&
      buffer[9] === 0x41 &&
      buffer[10] === 0x56 &&
      buffer[11] === 0x45;
    if (!isWav) {
      return { valid: false, error: 'Invalid WAV audio file signature.' };
    }
    return { valid: true, format: 'wav', mimeType: 'audio/wav', kind: 'audio' };
  }

  return {
    valid: false,
    error: `Unsupported file extension "${normalizedExt}". Supported: PNG, WebM, SVG, MP4 (plus WebP/JPG/GIF/MP3/OGG/WAV).`,
  };
}

async function readMediaIndex() {
  ensureSuperAdminMediaDirSync();
  try {
    const raw = await fsp.readFile(MEDIA_INDEX_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeMediaIndex(items) {
  ensureSuperAdminMediaDirSync();
  const tmpPath = `${MEDIA_INDEX_FILE}.tmp_${process.pid}_${Date.now()}`;
  await fsp.writeFile(tmpPath, JSON.stringify(items, null, 2), 'utf8');
  await fsp.rename(tmpPath, MEDIA_INDEX_FILE);
}

/**
 * Strict In-App Super Admin RBAC middleware.
 * Must be placed AFTER `requireFirebaseAuth` so `req.firebaseUser` is verified server-side.
 */
export function requireSuperAdmin(req, res, next) {
  const user = req.firebaseUser;
  const email = String(user?.email || '').trim().toLowerCase();
  if (!user || !email) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required for Super Admin access.',
    });
  }
  if (user.emailVerified !== true || !SUPER_ADMIN_EMAILS.has(email)) {
    return res.status(403).json({
      success: false,
      error: 'Super Admin access denied. This account is not authorized.',
    });
  }
  next();
}

/**
 * Registers all In-App Super Admin API endpoints without modifying any existing
 * External Admin Panel (/api/admin/*) endpoints or workflows.
 */
export function registerSuperAdminRoutes(app, { requireFirebaseAuth }) {
  ensureSuperAdminMediaDirSync();

  // Serve Super Admin uploaded media with strict security & immutable caching headers
  app.use(
    '/uploads/super-admin-media',
    (req, res, next) => {
      // Never serve internal index JSON file
      if (path.basename(req.path).startsWith('_')) {
        return res.status(404).end();
      }
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      if (req.path.toLowerCase().endsWith('.svg')) {
        res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
        res.setHeader(
          'Content-Security-Policy',
          "sandbox; default-src 'none'; style-src 'unsafe-inline'; img-src data:;"
        );
      }
      next();
    },
    express.static(SUPER_ADMIN_MEDIA_ROOT, {
      maxAge: '365d',
      etag: true,
      lastModified: true,
      immutable: true,
      fallthrough: true,
    })
  );

  // 1. Verify In-App Super Admin Authorization (Server-Side RBAC Check)
  app.get('/api/super-admin/status', requireFirebaseAuth, requireSuperAdmin, (_req, res) => {
    return res.json({
      success: true,
      authorized: true,
      role: 'super_admin',
      email: _req.firebaseUser.email,
      uid: _req.firebaseUser.uid,
      supportedFormats: ['png', 'webm', 'svg', 'svg_animated', 'mp4'],
      maxSizeBytes: MAX_SIZE_BYTES,
      serverTimeMs: Date.now(),
    });
  });

  // 2. Upload Media Asset (PNG, WebM, SVG / Animated SVG, MP4, plus optional WebP/JPG/GIF/Audio)
  app.post(
    '/api/super-admin/media/upload',
    requireFirebaseAuth,
    requireSuperAdmin,
    express.raw({ type: '*/*', limit: '36mb' }),
    async (req, res) => {
      try {
        ensureSuperAdminMediaDirSync();
        const rawBody = req.body;
        if (!Buffer.isBuffer(rawBody) || rawBody.length === 0) {
          return res.status(400).json({
            success: false,
            error: 'Empty upload payload. Please attach a valid media file.',
          });
        }

        const rawNameInput = String(req.headers['x-file-name'] || req.query?.fileName || 'asset.png');
        let rawFilename = rawNameInput;
        try {
          rawFilename = decodeURIComponent(rawNameInput);
        } catch {
          rawFilename = rawNameInput;
        }
        const safeOriginalName = path.basename(rawFilename).replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120);
        const ext = path.extname(safeOriginalName).toLowerCase();
        const purpose = String(req.headers['x-media-purpose'] || req.query?.purpose || 'general')
          .replace(/[^a-zA-Z0-9_-]/g, '')
          .slice(0, 40) || 'general';
        const label = String(req.headers['x-media-label'] || req.query?.label || safeOriginalName)
          .trim()
          .slice(0, 120);

        if (!ALLOWED_EXTENSIONS.has(ext)) {
          return res.status(400).json({
            success: false,
            error: `Unsupported format "${ext}". Supported formats: PNG, WebM, SVG, MP4.`,
          });
        }

        const magic = detectAndValidateMediaMagic(rawBody, ext);
        if (!magic.valid) {
          return res.status(400).json({
            success: false,
            error: magic.error,
          });
        }

        const maxAllowed = MAX_SIZE_BYTES[magic.format] || 20 * 1024 * 1024;
        if (rawBody.length > maxAllowed) {
          return res.status(413).json({
            success: false,
            error: `File exceeds maximum size (${Math.round(maxAllowed / (1024 * 1024))} MB) for ${magic.format.toUpperCase()}.`,
          });
        }

        const assetId = `sa_${Date.now().toString(36)}_${crypto.randomBytes(5).toString('hex')}`;
        const storedFileName = `${assetId}${ext}`;
        const targetPath = path.resolve(SUPER_ADMIN_MEDIA_ROOT, storedFileName);
        if (!isPathInsideDir(targetPath, SUPER_ADMIN_MEDIA_ROOT)) {
          return res.status(400).json({ success: false, error: 'Invalid upload destination path.' });
        }

        let finalBuffer = rawBody;
        let finalFormat = magic.format;
        let analysis = null;
        let isAnimatedSvg = false;
        let sanitizedWarnings = [];

        if (magic.format === 'svg') {
          const { sanitizedSvg, analysis: svgAnalysis } = sanitizeAndAnalyzeSvg(rawBody.toString('utf8'));
          finalBuffer = Buffer.from(sanitizedSvg, 'utf8');
          isAnimatedSvg = Boolean(
            svgAnalysis?.svgFeatures?.hasSmil || svgAnalysis?.svgFeatures?.hasCssKeyframes
          );
          finalFormat = isAnimatedSvg ? 'svg_animated' : 'svg';
          analysis = svgAnalysis;
          sanitizedWarnings = svgAnalysis?.svgFeatures?.unsupportedFeatures || [];
          await fsp.writeFile(targetPath, finalBuffer);
        } else {
          await fsp.writeFile(targetPath, finalBuffer);
          if (magic.format === 'webm' || magic.format === 'mp4' || magic.format === 'gif') {
            try {
              analysis = await probeMediaFile(targetPath, magic.format);
            } catch (probeErr) {
              // If ffprobe isn't installed in a minimal container, keep magic-byte validated file with safe defaults
              if (probeErr?.code === 'ENOENT') {
                analysis = {
                  format: magic.format,
                  hasAlpha: magic.format === 'webm',
                  hasAudio: true,
                  durationSec: 5,
                  fileSizeBytes: finalBuffer.length,
                  transparencyStatus: magic.format === 'webm' ? 'unknown' : 'opaque_no_alpha',
                  recommendedMode: magic.format === 'webm' ? 'semi_transparent' : 'overlay_background',
                  warnings: [],
                };
              } else {
                await fsp.unlink(targetPath).catch(() => {});
                return res.status(422).json({
                  success: false,
                  error: `Uploaded ${magic.format.toUpperCase()} failed media inspection: ${probeErr?.message || 'corrupted stream'}`,
                });
              }
            }
          }
        }

        const publicUrl = `/uploads/super-admin-media/${storedFileName}`;
        const nowIso = new Date().toISOString();
        const assetRecord = {
          id: assetId,
          fileName: storedFileName,
          originalName: safeOriginalName,
          label,
          purpose,
          format: finalFormat,
          baseFormat: magic.format,
          mimeType: magic.mimeType,
          kind: magic.kind,
          isAnimatedSvg,
          url: publicUrl,
          fileSizeBytes: finalBuffer.length,
          width: analysis?.width || null,
          height: analysis?.height || null,
          durationSec: analysis?.durationSec || null,
          hasAlpha: analysis?.hasAlpha ?? (magic.format === 'png' || magic.format === 'svg'),
          hasAudio: analysis?.hasAudio ?? (magic.kind === 'audio'),
          sanitizedWarnings,
          uploadedBy: req.firebaseUser.email,
          createdAt: nowIso,
          createdAtMs: Date.now(),
          updatedAt: nowIso,
        };

        const index = await readMediaIndex();
        index.unshift(assetRecord);
        await writeMediaIndex(index.slice(0, 1000));

        return res.status(201).json({
          success: true,
          asset: assetRecord,
          fileUrl: publicUrl,
          format: finalFormat,
          baseFormat: magic.format,
          fileSizeBytes: finalBuffer.length,
          analysis,
          sanitizedWarnings,
        });
      } catch (err) {
        console.error('[SuperAdmin Media Upload] Error:', err);
        return res.status(500).json({
          success: false,
          error: err?.message || 'Failed to upload media file.',
        });
      }
    }
  );

  // 3. List Centralized Media Library (Super Admin uploads + read-only view of existing gift assets)
  app.get('/api/super-admin/media', requireFirebaseAuth, requireSuperAdmin, async (req, res) => {
    try {
      ensureSuperAdminMediaDirSync();
      const index = await readMediaIndex();
      const existingAssets = [];

      // Verify files in index still exist on disk
      const validIndex = [];
      for (const item of index) {
        if (!item?.fileName) continue;
        const abs = path.resolve(SUPER_ADMIN_MEDIA_ROOT, item.fileName);
        if (isPathInsideDir(abs, SUPER_ADMIN_MEDIA_ROOT) && fs.existsSync(abs)) {
          validIndex.push({ ...item, managed: true });
        }
      }

      // Also scan legacy /uploads/gifts (read-only) so Super Admin can inspect & reuse existing gift media
      const scanLegacySubdir = async (subName, purpose) => {
        const dir = path.resolve(LEGACY_GIFTS_UPLOAD_ROOT, subName);
        if (!fs.existsSync(dir)) return;
        const entries = await fsp.readdir(dir).catch(() => []);
        for (const name of entries.slice(0, 150)) {
          const ext = path.extname(name).toLowerCase();
          if (!ALLOWED_EXTENSIONS.has(ext)) continue;
          const full = path.resolve(dir, name);
          const stat = await fsp.stat(full).catch(() => null);
          if (!stat || !stat.isFile()) continue;
          const baseFmt = ext.replace('.', '').replace('jpeg', 'jpg');
          existingAssets.push({
            id: `legacy_${subName}_${name}`,
            fileName: name,
            originalName: name,
            label: name,
            purpose,
            format: baseFmt,
            baseFormat: baseFmt,
            mimeType: baseFmt === 'svg' ? 'image/svg+xml' : baseFmt === 'webm' ? 'video/webm' : baseFmt === 'mp4' ? 'video/mp4' : `image/${baseFmt}`,
            kind: ['webm', 'mp4', 'gif'].includes(baseFmt) ? 'animation' : baseFmt === 'svg' ? 'vector' : 'image',
            url: `/uploads/gifts/${subName}/${name}`,
            fileSizeBytes: stat.size,
            createdAt: stat.mtime.toISOString(),
            createdAtMs: stat.mtimeMs,
            managed: false,
            source: 'legacy_gifts',
          });
        }
      };

      await Promise.all([
        scanLegacySubdir('thumbnails', 'thumbnail'),
        scanLegacySubdir('originals', 'animation'),
        scanLegacySubdir('converted', 'animation'),
      ]);

      const allAssets = [...validIndex, ...existingAssets].sort(
        (a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0)
      );

      return res.json({
        success: true,
        assets: allAssets,
        total: allAssets.length,
        totalBytes: allAssets.reduce((sum, a) => sum + (Number(a.fileSizeBytes) || 0), 0),
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        error: err?.message || 'Unable to list media library.',
      });
    }
  });

  // 4. Replace Existing Managed Media Asset (keeps same assetId, updates file & metadata)
  app.put(
    '/api/super-admin/media/:assetId/replace',
    requireFirebaseAuth,
    requireSuperAdmin,
    express.raw({ type: '*/*', limit: '36mb' }),
    async (req, res) => {
      try {
        const assetId = String(req.params.assetId || '').trim();
        if (!assetId || !/^[a-zA-Z0-9_-]{4,80}$/.test(assetId)) {
          return res.status(400).json({ success: false, error: 'Invalid assetId.' });
        }

        const index = await readMediaIndex();
        const existingIdx = index.findIndex((a) => a.id === assetId);
        if (existingIdx < 0) {
          return res.status(404).json({ success: false, error: 'Managed media asset not found.' });
        }

        const rawBody = req.body;
        if (!Buffer.isBuffer(rawBody) || rawBody.length === 0) {
          return res.status(400).json({ success: false, error: 'Replacement file is empty.' });
        }

        const rawFilename = decodeURIComponent(String(req.headers['x-file-name'] || 'replacement.png'));
        const safeOriginalName = path.basename(rawFilename).replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120);
        const ext = path.extname(safeOriginalName).toLowerCase();
        if (!ALLOWED_EXTENSIONS.has(ext)) {
          return res.status(400).json({ success: false, error: `Unsupported replacement format "${ext}".` });
        }

        const magic = detectAndValidateMediaMagic(rawBody, ext);
        if (!magic.valid) {
          return res.status(400).json({ success: false, error: magic.error });
        }

        const newStoredName = `${assetId}_v${Date.now().toString(36)}${ext}`;
        const newPath = path.resolve(SUPER_ADMIN_MEDIA_ROOT, newStoredName);
        if (!isPathInsideDir(newPath, SUPER_ADMIN_MEDIA_ROOT)) {
          return res.status(400).json({ success: false, error: 'Invalid destination path.' });
        }

        let finalBuffer = rawBody;
        let finalFormat = magic.format;
        let analysis = null;
        let isAnimatedSvg = false;

        if (magic.format === 'svg') {
          const { sanitizedSvg, analysis: svgAnalysis } = sanitizeAndAnalyzeSvg(rawBody.toString('utf8'));
          finalBuffer = Buffer.from(sanitizedSvg, 'utf8');
          isAnimatedSvg = Boolean(
            svgAnalysis?.svgFeatures?.hasSmil || svgAnalysis?.svgFeatures?.hasCssKeyframes
          );
          finalFormat = isAnimatedSvg ? 'svg_animated' : 'svg';
          analysis = svgAnalysis;
        }

        await fsp.writeFile(newPath, finalBuffer);

        if (magic.format === 'webm' || magic.format === 'mp4' || magic.format === 'gif') {
          try {
            analysis = await probeMediaFile(newPath, magic.format);
          } catch (probeErr) {
            if (probeErr?.code !== 'ENOENT') {
              await fsp.unlink(newPath).catch(() => {});
              return res.status(422).json({
                success: false,
                error: `Replacement media failed validation: ${probeErr?.message || 'corrupted stream'}`,
              });
            }
          }
        }

        // Clean up old file safely
        const oldAsset = index[existingIdx];
        if (oldAsset.fileName && oldAsset.fileName !== newStoredName) {
          const oldPath = path.resolve(SUPER_ADMIN_MEDIA_ROOT, oldAsset.fileName);
          if (isPathInsideDir(oldPath, SUPER_ADMIN_MEDIA_ROOT)) {
            await fsp.unlink(oldPath).catch(() => {});
          }
        }

        const updatedAsset = {
          ...oldAsset,
          fileName: newStoredName,
          originalName: safeOriginalName,
          format: finalFormat,
          baseFormat: magic.format,
          mimeType: magic.mimeType,
          kind: magic.kind,
          isAnimatedSvg,
          url: `/uploads/super-admin-media/${newStoredName}`,
          fileSizeBytes: finalBuffer.length,
          width: analysis?.width || oldAsset.width || null,
          height: analysis?.height || oldAsset.height || null,
          durationSec: analysis?.durationSec || null,
          updatedAt: new Date().toISOString(),
          replacedBy: req.firebaseUser.email,
        };

        index[existingIdx] = updatedAsset;
        await writeMediaIndex(index);

        return res.json({
          success: true,
          previousUrl: oldAsset.url,
          asset: updatedAsset,
          fileUrl: updatedAsset.url,
          analysis,
        });
      } catch (err) {
        return res.status(500).json({
          success: false,
          error: err?.message || 'Failed to replace media file.',
        });
      }
    }
  );

  // 5. Delete Managed Media Asset
  app.delete('/api/super-admin/media/:assetId', requireFirebaseAuth, requireSuperAdmin, async (req, res) => {
    try {
      const assetId = String(req.params.assetId || '').trim();
      if (!assetId || !/^[a-zA-Z0-9_-]{4,80}$/.test(assetId)) {
        return res.status(400).json({ success: false, error: 'Invalid assetId.' });
      }
      const index = await readMediaIndex();
      const target = index.find((a) => a.id === assetId);
      if (!target) {
        return res.status(404).json({ success: false, error: 'Managed asset not found.' });
      }
      const filePath = path.resolve(SUPER_ADMIN_MEDIA_ROOT, target.fileName);
      if (isPathInsideDir(filePath, SUPER_ADMIN_MEDIA_ROOT)) {
        await fsp.unlink(filePath).catch(() => {});
      }
      const next = index.filter((a) => a.id !== assetId);
      await writeMediaIndex(next);
      return res.json({ success: true, deletedId: assetId });
    } catch (err) {
      return res.status(500).json({ success: false, error: err?.message || 'Failed to delete asset.' });
    }
  });

  // 6. Clean Up Unused Managed Assets
  app.post('/api/super-admin/media/cleanup-unused', requireFirebaseAuth, requireSuperAdmin, async (req, res) => {
    try {
      const usedUrlsRaw = Array.isArray(req.body?.usedUrls) ? req.body.usedUrls : [];
      const usedSet = new Set(usedUrlsRaw.map((u) => String(u || '').trim()).filter(Boolean));
      const index = await readMediaIndex();
      const kept = [];
      const removed = [];
      let freedBytes = 0;

      for (const item of index) {
        if (usedSet.has(item.url)) {
          kept.push(item);
        } else {
          const abs = path.resolve(SUPER_ADMIN_MEDIA_ROOT, item.fileName);
          if (isPathInsideDir(abs, SUPER_ADMIN_MEDIA_ROOT)) {
            const stat = await fsp.stat(abs).catch(() => null);
            if (stat?.size) freedBytes += stat.size;
            await fsp.unlink(abs).catch(() => {});
          }
          removed.push(item.id);
        }
      }

      await writeMediaIndex(kept);
      return res.json({
        success: true,
        removedCount: removed.length,
        removedIds: removed,
        deletedCount: removed.length,
        deletedIds: removed,
        freedBytes,
        remainingCount: kept.length,
      });
    } catch (err) {
      return res.status(500).json({ success: false, error: err?.message || 'Cleanup failed.' });
    }
  });

  // 7. Server-Side Gift Payload Validation (Non-Destructive ID Preservation & Bounds Check)
  app.post('/api/super-admin/gifts/validate', requireFirebaseAuth, requireSuperAdmin, (req, res) => {
    const body = req.body || {};
    const id = String(body.id || '').trim();
    const name = String(body.name || '').trim();
    const coins = Number(body.coins);
    const opacity = Number(body.opacity ?? 100);
    const volume = Number(body.volume ?? 100);
    const durationMs = Number(body.durationMs ?? 4000);
    const displayOrder = Number(body.displayOrder ?? body.priority ?? 50);

    if (!id || !/^[a-zA-Z0-9_-]{1,128}$/.test(id)) {
      return res.status(400).json({ success: false, error: 'Gift ID must contain only letters, numbers, underscores, or hyphens.' });
    }
    if (!name || name.length > 100) {
      return res.status(400).json({ success: false, error: 'Gift name is required (max 100 characters).' });
    }
    if (!Number.isFinite(coins) || coins < 1 || coins > 10_000_000) {
      return res.status(400).json({ success: false, error: 'Gift price must be between 1 and 10,000,000 coins.' });
    }
    if (!Number.isFinite(opacity) || opacity < 0 || opacity > 100) {
      return res.status(400).json({ success: false, error: 'Animation opacity must be between 0% and 100%.' });
    }
    if (!Number.isFinite(volume) || volume < 0 || volume > 100) {
      return res.status(400).json({ success: false, error: 'Animation volume must be between 0% and 100%.' });
    }
    if (!Number.isFinite(durationMs) || durationMs < 500 || durationMs > 60_000) {
      return res.status(400).json({ success: false, error: 'Animation duration must be between 500ms and 60,000ms.' });
    }
    if (!Number.isFinite(displayOrder) || displayOrder < 0 || displayOrder > 10_000) {
      return res.status(400).json({ success: false, error: 'Display order must be between 0 and 10,000.' });
    }

    return res.json({
      success: true,
      validated: {
        id,
        name,
        coins: Math.floor(coins),
        opacity: Math.round(opacity),
        volume: Math.round(volume),
        durationMs: Math.round(durationMs),
        displayOrder: Math.round(displayOrder),
      },
    });
  });

  // 8. Real-Time Global Config Broadcast Hook (notifies live WS sessions immediately alongside Firestore onSnapshot)
  app.post('/api/super-admin/broadcast', requireFirebaseAuth, requireSuperAdmin, (req, res) => {
    const scope = String(req.body?.scope || 'all').slice(0, 64);
    const action = String(req.body?.action || 'updated').slice(0, 64);
    const entityId = String(req.body?.entityId || '').slice(0, 128);
    const payload = {
      type: 'super_admin:config_updated',
      scope,
      action,
      entityId,
      updatedBy: req.firebaseUser.email,
      updatedAtMs: Date.now(),
    };
    try {
      app.locals.realtimeRegistry?.broadcastAll?.(payload);
    } catch {
      // Non-fatal; Firestore onSnapshot handles real-time sync even if WS registry has no broadcastAll
    }
    return res.json({ success: true, broadcast: payload });
  });
}
