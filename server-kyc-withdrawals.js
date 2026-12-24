import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SUPER_ADMIN_EMAILS = new Set([
  'alphamateapp@gmail.com',
  'saifkhokhar657@gmail.com',
  'faiziromeo102@gmail.com',
]);

const PRIVATE_KYC_ROOT = path.resolve(__dirname, 'data', 'private-kyc-docs');
const ALLOWED_DOC_TYPES = new Set(['cnic_front', 'cnic_back', 'selfie']);
const ALLOWED_WITHDRAWAL_METHODS = new Set(['jazzcash', 'easypaisa', 'bank_transfer']);
const MIN_WITHDRAWAL_DIAMONDS = 400; // Rs. 1,000 PKR at Rs. 2.50 / diamond
const MAX_WITHDRAWAL_DIAMONDS = 2_000_000;
const DIAMOND_RATE_PKR = 2.5;
const MAX_KYC_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB
const MIN_KYC_IMAGE_BYTES = 1024; // 1 KB

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true, mode: 0o700 });
  }
}

function isSuperAdminUser(firebaseUser) {
  const email = String(firebaseUser?.email || '').trim().toLowerCase();
  return Boolean(email && firebaseUser?.emailVerified === true && SUPER_ADMIN_EMAILS.has(email));
}

function getBearerToken(req) {
  const header = String(req.headers.authorization || '').trim();
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : '';
}

function isSafeSegment(value, maxLen = 128) {
  return (
    typeof value === 'string' &&
    value.length > 0 &&
    value.length <= maxLen &&
    /^[a-zA-Z0-9._-]+$/.test(value) &&
    !value.includes('..')
  );
}

function detectAllowedImageFormat(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return null;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { mime: 'image/jpeg', ext: 'jpg' };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return { mime: 'image/png', ext: 'png' };
  }
  // WEBP: RIFF....WEBP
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
    return { mime: 'image/webp', ext: 'webp' };
  }
  return null;
}

function normalizeCnic(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 13);
  if (digits.length !== 13) return '';
  return `${digits.slice(0, 5)}-${digits.slice(5, 12)}-${digits.slice(12, 13)}`;
}

function maskCnic(cnic) {
  const normalized = normalizeCnic(cnic);
  if (!normalized) return '*****-*******-*';
  return `${normalized.slice(0, 5)}-*******-${normalized.slice(14, 15)}`;
}

function maskAccountNumber(accountNumber) {
  const clean = String(accountNumber || '').replace(/\s+/g, '').trim();
  if (clean.length <= 4) return '****';
  if (clean.length <= 8) return `${clean.slice(0, 2)}****${clean.slice(-2)}`;
  return `${clean.slice(0, 4)}****${clean.slice(-4)}`;
}

function createRateLimiter(maxRequests, windowMs) {
  const buckets = new Map();
  return (key) => {
    const now = Date.now();
    const existing = buckets.get(key);
    if (!existing || now > existing.resetAt) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true, retryAfterSec: 0 };
    }
    if (existing.count >= maxRequests) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    }
    existing.count += 1;
    // Bound memory growth
    if (buckets.size > 4000) {
      for (const [k, v] of buckets.entries()) {
        if (now > v.resetAt) buckets.delete(k);
      }
    }
    return { allowed: true, retryAfterSec: 0 };
  };
}

export function registerKycAndWithdrawalRoutes(app, deps) {
  const { requireFirebaseAuth, fetchFirestoreDocument } = deps;
  ensureDir(PRIVATE_KYC_ROOT);

  const checkUploadLimit = createRateLimiter(24, 15 * 60 * 1000);
  const checkKycSubmitLimit = createRateLimiter(8, 15 * 60 * 1000);
  const checkWithdrawLimit = createRateLimiter(12, 15 * 60 * 1000);
  const withdrawLockMap = new Map(); // uid -> expiresAtMs

  function requireSuperAdmin(req, res, next) {
    if (!isSuperAdminUser(req.firebaseUser)) {
      return res.status(403).json({
        success: false,
        error: 'super_admin_required',
        message: 'Only authorized Alpha Mate Super Admins can perform this action.',
      });
    }
    next();
  }

  // 1. Private KYC Document Upload (stored outside public/ — served only to owner or Super Admin)
  app.post(
    '/api/kyc/upload-document',
    requireFirebaseAuth,
    express.json({ limit: '12mb' }),
    async (req, res) => {
      try {
        const uid = String(req.firebaseUser?.uid || '').trim();
        if (!isSafeSegment(uid, 128)) {
          return res.status(400).json({ success: false, error: 'invalid_user_id' });
        }

        const rate = checkUploadLimit(uid);
        if (!rate.allowed) {
          return res.status(429).json({
            success: false,
            error: 'rate_limited',
            message: `Too many document uploads. Please retry in ${rate.retryAfterSec}s.`,
          });
        }

        const docType = String(req.body?.docType || '').trim().toLowerCase();
        if (!ALLOWED_DOC_TYPES.has(docType)) {
          return res.status(400).json({
            success: false,
            error: 'invalid_document_type',
            message: 'Document type must be cnic_front, cnic_back, or selfie.',
          });
        }

        const rawBase64 = String(req.body?.imageBase64 || '').trim();
        if (!rawBase64) {
          return res.status(400).json({
            success: false,
            error: 'missing_image',
            message: 'Document image payload is required.',
          });
        }

        const stripped = rawBase64.replace(/^data:image\/[a-z0-9.+-]+;base64,/i, '');
        const buffer = Buffer.from(stripped, 'base64');

        if (buffer.length < MIN_KYC_IMAGE_BYTES) {
          return res.status(400).json({
            success: false,
            error: 'file_too_small',
            message: 'Document photo is too small or corrupted. Please capture a clear image.',
          });
        }
        if (buffer.length > MAX_KYC_IMAGE_BYTES) {
          return res.status(413).json({
            success: false,
            error: 'file_too_large',
            message: 'Document photo must be smaller than 8 MB.',
          });
        }

        const detected = detectAllowedImageFormat(buffer);
        if (!detected) {
          return res.status(400).json({
            success: false,
            error: 'unsupported_image_format',
            message: 'Only valid JPG, PNG, or WebP document photos are allowed.',
          });
        }

        const userDir = path.resolve(PRIVATE_KYC_ROOT, uid);
        if (!userDir.startsWith(PRIVATE_KYC_ROOT + path.sep)) {
          return res.status(400).json({ success: false, error: 'invalid_storage_path' });
        }
        ensureDir(userDir);

        const fileName = `${docType}_${Date.now()}_${crypto.randomBytes(6).toString('hex')}.${detected.ext}`;
        const resolvedFilePath = path.resolve(userDir, fileName);
        if (!resolvedFilePath.startsWith(userDir + path.sep)) {
          return res.status(400).json({ success: false, error: 'invalid_file_path' });
        }

        fs.writeFileSync(resolvedFilePath, buffer, { mode: 0o600 });

        const docKey = `${uid}/${fileName}`;
        return res.status(201).json({
          success: true,
          docKey,
          ownerUid: uid,
          fileName,
          docType,
          mimeType: detected.mime,
          sizeBytes: buffer.length,
          uploadedAt: new Date().toISOString(),
        });
      } catch (error) {
        console.error('[KYC Upload] Failed:', error?.message || error);
        return res.status(500).json({
          success: false,
          error: 'kyc_upload_failed',
          message: 'Unable to securely store KYC document right now.',
        });
      }
    }
  );

  // 2. Authenticated Private KYC Document Fetch (Owner or Super Admin ONLY)
  app.get('/api/kyc/documents/:ownerUid/:fileName', requireFirebaseAuth, async (req, res) => {
    try {
      const ownerUid = String(req.params.ownerUid || '').trim();
      const fileName = String(req.params.fileName || '').trim();
      const requesterUid = String(req.firebaseUser?.uid || '').trim();

      if (!isSafeSegment(ownerUid, 128) || !isSafeSegment(fileName, 160)) {
        return res.status(400).json({ success: false, error: 'invalid_document_reference' });
      }

      const allowed = requesterUid === ownerUid || isSuperAdminUser(req.firebaseUser);
      if (!allowed) {
        return res.status(403).json({
          success: false,
          error: 'forbidden',
          message: 'You are not authorized to access this KYC document.',
        });
      }

      const resolvedFilePath = path.resolve(PRIVATE_KYC_ROOT, ownerUid, fileName);
      if (!resolvedFilePath.startsWith(PRIVATE_KYC_ROOT + path.sep)) {
        return res.status(400).json({ success: false, error: 'invalid_document_path' });
      }

      if (!fs.existsSync(resolvedFilePath)) {
        // Ephemeral container disk may be cleared on redeploy/restart; fallback to private Firestore kyc_documents
        const idToken = getBearerToken(req);
        const docKey = `${ownerUid}/${fileName}`;
        if (idToken && typeof fetchFirestoreDocument === 'function') {
          try {
            const kycRecord = await fetchFirestoreDocument(`user_kyc/${encodeURIComponent(ownerUid)}`, idToken);
            const requestId = String(kycRecord?.requestId || '').trim();
            let docType = '';
            if (kycRecord?.frontDocKey === docKey || fileName.startsWith('cnic_front_')) docType = 'cnic_front';
            else if (kycRecord?.backDocKey === docKey || fileName.startsWith('cnic_back_')) docType = 'cnic_back';
            else if (kycRecord?.selfieDocKey === docKey || fileName.startsWith('selfie_')) docType = 'selfie';

            if (requestId && docType) {
              const docMeta = await fetchFirestoreDocument(
                `kyc_documents/${encodeURIComponent(`${requestId}_${docType}`)}`,
                idToken
              );
              const dataUrl = String(docMeta?.imageDataUrl || '').trim();
              const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/i);
              if (match) {
                const mimeType = match[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : match[1].toLowerCase();
                const buf = Buffer.from(match[2], 'base64');
                res.setHeader('Content-Type', mimeType);
                res.setHeader('Cache-Control', 'private, no-store, max-age=0');
                res.setHeader('X-Content-Type-Options', 'nosniff');
                res.setHeader('Content-Disposition', 'inline');
                return res.status(200).send(buf);
              }
            }
          } catch (fallbackErr) {
            console.warn('[KYC Document Read] Firestore fallback warning:', fallbackErr?.message);
          }
        }

        return res.status(404).json({
          success: false,
          error: 'document_not_found',
          message: 'KYC document image is no longer on temporary server storage. Please request resubmission.',
        });
      }

      const ext = path.extname(fileName).toLowerCase();
      const mimeType =
        ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';

      res.setHeader('Content-Type', mimeType);
      res.setHeader('Cache-Control', 'private, no-store, max-age=0');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Disposition', 'inline');

      const stream = fs.createReadStream(resolvedFilePath);
      stream.on('error', () => {
        if (!res.headersSent) {
          res.status(500).json({ success: false, error: 'read_failed' });
        }
      });
      stream.pipe(res);
    } catch (error) {
      console.error('[KYC Document Read] Failed:', error?.message || error);
      return res.status(500).json({ success: false, error: 'document_read_failed' });
    }
  });

  // 3. Server-side KYC Submission Validation (prevents malformed CNIC & duplicate pending requests)
  app.post('/api/kyc/validate-submission', requireFirebaseAuth, async (req, res) => {
    try {
      const uid = String(req.firebaseUser?.uid || '').trim();
      const idToken = getBearerToken(req);

      const rate = checkKycSubmitLimit(uid);
      if (!rate.allowed) {
        return res.status(429).json({
          success: false,
          error: 'rate_limited',
          message: `Too many KYC submissions. Please try again in ${rate.retryAfterSec}s.`,
        });
      }

      const fullLegalName = String(req.body?.fullLegalName || '').trim().replace(/\s+/g, ' ');
      const normalizedCnic = normalizeCnic(req.body?.cnicNumber);
      const frontDocKey = String(req.body?.frontDocKey || '').trim();
      const backDocKey = String(req.body?.backDocKey || '').trim();
      const selfieDocKey = String(req.body?.selfieDocKey || '').trim();

      if (fullLegalName.length < 3 || fullLegalName.length > 100) {
        return res.status(400).json({
          success: false,
          error: 'invalid_full_name',
          message: 'Please enter your complete legal name as printed on your CNIC (3–100 characters).',
        });
      }

      if (!normalizedCnic) {
        return res.status(400).json({
          success: false,
          error: 'invalid_cnic',
          message: 'Please enter a valid 13-digit CNIC number (XXXXX-XXXXXXX-X).',
        });
      }

      const docKeys = [
        ['CNIC Front', frontDocKey],
        ['CNIC Back', backDocKey],
        ['Selfie / Identity Verification Photo', selfieDocKey],
      ];

      for (const [label, key] of docKeys) {
        const parts = key.split('/');
        if (parts.length !== 2 || parts[0] !== uid || !isSafeSegment(parts[1], 160)) {
          return res.status(400).json({
            success: false,
            error: 'invalid_document_key',
            message: `${label} must be securely uploaded before submission.`,
          });
        }
      }

      if (idToken && typeof fetchFirestoreDocument === 'function') {
        try {
          const existingKyc = await fetchFirestoreDocument(`user_kyc/${encodeURIComponent(uid)}`, idToken);
          const currentStatus = String(existingKyc?.status || '').toLowerCase();
          if (currentStatus === 'pending') {
            return res.status(409).json({
              success: false,
              error: 'duplicate_pending_kyc',
              message:
                'You already have a KYC verification request pending review. Please wait while our team reviews it.',
            });
          }
          if (currentStatus === 'approved') {
            return res.status(409).json({
              success: false,
              error: 'already_approved',
              message: 'Your KYC verification is already approved.',
            });
          }
        } catch (lookupErr) {
          console.warn('[KYC Validate] Firestore check non-fatal warning:', lookupErr?.message);
        }
      }

      const requestId = `kyc_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
      return res.json({
        success: true,
        requestId,
        fullLegalName,
        cnicNumber: normalizedCnic,
        maskedCnic: maskCnic(normalizedCnic),
        validatedAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('[KYC Validate] Failed:', error?.message || error);
      return res.status(500).json({
        success: false,
        error: 'kyc_validation_failed',
        message: 'Could not validate KYC submission right now.',
      });
    }
  });

  // 4. Server-side Withdrawal Validation & Mandatory KYC Gate + Double-Submit Lock
  app.post('/api/withdrawals/validate-request', requireFirebaseAuth, async (req, res) => {
    const uid = String(req.firebaseUser?.uid || '').trim();
    const idToken = getBearerToken(req);

    try {
      const rate = checkWithdrawLimit(uid);
      if (!rate.allowed) {
        return res.status(429).json({
          success: false,
          error: 'rate_limited',
          message: `Too many withdrawal attempts. Please retry in ${rate.retryAfterSec}s.`,
        });
      }

      const now = Date.now();
      const lockUntil = withdrawLockMap.get(uid) || 0;
      if (now < lockUntil) {
        return res.status(409).json({
          success: false,
          error: 'duplicate_submission',
          message: 'A withdrawal request is already being processed. Please wait a few seconds.',
        });
      }
      withdrawLockMap.set(uid, now + 6000);
      if (withdrawLockMap.size > 3000) {
        for (const [k, exp] of withdrawLockMap.entries()) {
          if (now >= exp) withdrawLockMap.delete(k);
        }
      }

      if (!idToken || typeof fetchFirestoreDocument !== 'function') {
        withdrawLockMap.delete(uid);
        return res.status(401).json({
          success: false,
          error: 'auth_required',
          message: 'Please sign in again to submit a withdrawal request.',
        });
      }

      // Mandatory live Firestore check: KYC MUST be approved AND balance sufficient
      const [kycDoc, userDoc] = await Promise.all([
        fetchFirestoreDocument(`user_kyc/${encodeURIComponent(uid)}`, idToken),
        fetchFirestoreDocument(`users/${encodeURIComponent(uid)}`, idToken),
      ]);

      const kycDocStatus = String(kycDoc?.status || 'not_verified').toLowerCase();
      const userKycStatus = String(userDoc?.kycStatus || 'not_verified').toLowerCase();
      if (kycDocStatus !== 'approved' || userKycStatus !== 'approved') {
        withdrawLockMap.delete(uid);
        return res.status(403).json({
          success: false,
          error: 'kyc_required',
          kycStatus: kycDocStatus || 'not_verified',
          message:
            'Your KYC verification is required before you can withdraw funds. Please complete your KYC verification to continue.',
        });
      }

      const amountDiamonds = Math.floor(Number(req.body?.amountDiamonds || 0));
      if (
        !Number.isFinite(amountDiamonds) ||
        amountDiamonds < MIN_WITHDRAWAL_DIAMONDS ||
        amountDiamonds > MAX_WITHDRAWAL_DIAMONDS
      ) {
        withdrawLockMap.delete(uid);
        return res.status(400).json({
          success: false,
          error: 'invalid_amount',
          message: `Withdrawal amount must be between ${MIN_WITHDRAWAL_DIAMONDS.toLocaleString()} and ${MAX_WITHDRAWAL_DIAMONDS.toLocaleString()} diamonds (minimum Rs. ${(
            MIN_WITHDRAWAL_DIAMONDS * DIAMOND_RATE_PKR
          ).toLocaleString()} PKR).`,
        });
      }

      const availableDiamonds = Math.max(0, Math.floor(Number(userDoc?.diamonds || 0)));
      if (amountDiamonds > availableDiamonds) {
        withdrawLockMap.delete(uid);
        return res.status(400).json({
          success: false,
          error: 'insufficient_balance',
          message: `Insufficient available balance. Available: ${availableDiamonds.toLocaleString()} diamonds.`,
        });
      }

      const paymentMethod = String(req.body?.paymentMethod || '').trim().toLowerCase();
      if (!ALLOWED_WITHDRAWAL_METHODS.has(paymentMethod)) {
        withdrawLockMap.delete(uid);
        return res.status(400).json({
          success: false,
          error: 'invalid_payment_method',
          message: 'Please select a supported withdrawal method (JazzCash, EasyPaisa, or Bank Transfer).',
        });
      }

      const accountTitle = String(req.body?.accountTitle || '').trim().replace(/\s+/g, ' ');
      const accountNumber = String(req.body?.accountNumber || '').trim().replace(/\s+/g, '');
      const bankName = String(req.body?.bankName || '').trim().replace(/\s+/g, ' ');

      if (accountTitle.length < 2 || accountTitle.length > 80) {
        withdrawLockMap.delete(uid);
        return res.status(400).json({
          success: false,
          error: 'invalid_account_title',
          message: 'Please enter the valid account holder name.',
        });
      }

      if (paymentMethod === 'bank_transfer') {
        if (bankName.length < 2 || bankName.length > 80) {
          withdrawLockMap.delete(uid);
          return res.status(400).json({
            success: false,
            error: 'missing_bank_name',
            message: 'Please enter your bank name for Bank Transfer withdrawals.',
          });
        }
        if (accountNumber.length < 8 || accountNumber.length > 34 || !/^[A-Za-z0-9-]+$/.test(accountNumber)) {
          withdrawLockMap.delete(uid);
          return res.status(400).json({
            success: false,
            error: 'invalid_bank_account',
            message: 'Please enter a valid bank account number or IBAN.',
          });
        }
      } else {
        const digitsOnly = accountNumber.replace(/\D/g, '');
        if (digitsOnly.length < 10 || digitsOnly.length > 15) {
          withdrawLockMap.delete(uid);
          return res.status(400).json({
            success: false,
            error: 'invalid_mobile_account',
            message: 'Please enter a valid JazzCash / EasyPaisa mobile account number.',
          });
        }
      }

      const amountPkr = Number((amountDiamonds * DIAMOND_RATE_PKR).toFixed(2));
      const requestId = `wd_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;

      return res.json({
        success: true,
        requestId,
        amountDiamonds,
        amountPkr,
        paymentMethod,
        accountTitle,
        maskedAccountNumber: maskAccountNumber(accountNumber),
        bankName: paymentMethod === 'bank_transfer' ? bankName : '',
        validatedAt: new Date().toISOString(),
      });
    } catch (error) {
      withdrawLockMap.delete(uid);
      console.error('[Withdrawal Validate] Failed:', error?.message || error);
      return res.status(500).json({
        success: false,
        error: 'withdrawal_validation_failed',
        message: 'Could not validate withdrawal request right now.',
      });
    }
  });

  // 5. Super Admin KYC Review Validation Endpoint
  app.post(
    '/api/super-admin/kyc/validate-review',
    requireFirebaseAuth,
    requireSuperAdmin,
    async (req, res) => {
      const targetUid = String(req.body?.targetUid || '').trim();
      const action = String(req.body?.action || '').trim().toLowerCase();
      const reason = String(req.body?.reason || '').trim();

      if (!isSafeSegment(targetUid, 128)) {
        return res.status(400).json({ success: false, error: 'invalid_target_user' });
      }
      if (!['approve', 'reject', 'resubmission_required', 'revoke'].includes(action)) {
        return res.status(400).json({ success: false, error: 'invalid_kyc_action' });
      }
      if (action !== 'approve' && reason.length < 4) {
        return res.status(400).json({
          success: false,
          error: 'reason_required',
          message: 'Please provide a clear reason (at least 4 characters).',
        });
      }

      return res.json({
        success: true,
        targetUid,
        action,
        reason,
        adminUid: req.firebaseUser.uid,
        adminEmail: String(req.firebaseUser.email || '').toLowerCase(),
        validatedAt: new Date().toISOString(),
      });
    }
  );

  // 6. Super Admin Withdrawal Action Validation Endpoint
  app.post(
    '/api/super-admin/withdrawals/validate-action',
    requireFirebaseAuth,
    requireSuperAdmin,
    async (req, res) => {
      const requestId = String(req.body?.requestId || '').trim();
      const action = String(req.body?.action || '').trim().toLowerCase();
      const reason = String(req.body?.reason || '').trim();
      const paymentReference = String(req.body?.paymentReference || '').trim();

      if (!isSafeSegment(requestId, 128)) {
        return res.status(400).json({ success: false, error: 'invalid_request_id' });
      }
      if (!['approve', 'reject', 'processing', 'paid', 'failed'].includes(action)) {
        return res.status(400).json({ success: false, error: 'invalid_withdrawal_action' });
      }
      if ((action === 'reject' || action === 'failed') && reason.length < 4) {
        return res.status(400).json({
          success: false,
          error: 'reason_required',
          message: 'A clear rejection or failure reason is required.',
        });
      }
      if (action === 'paid' && paymentReference.length < 3) {
        return res.status(400).json({
          success: false,
          error: 'payment_reference_required',
          message: 'Please enter the payment transaction reference / receipt ID before marking as paid.',
        });
      }

      return res.json({
        success: true,
        requestId,
        action,
        reason,
        paymentReference,
        adminUid: req.firebaseUser.uid,
        adminEmail: String(req.firebaseUser.email || '').toLowerCase(),
        validatedAt: new Date().toISOString(),
      });
    }
  );
}
