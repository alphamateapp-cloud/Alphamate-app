import { smartNetworkService } from '../services/smartNetworkService';

/**
 * Adaptive High-Definition & WebP/AVIF Image Utility for Alpha Mate.
 * - Automatically negotiates WebP/AVIF where supported.
 * - Adapts dimensions and compression quality using SmartNetworkService (real RTT/throughput/packet-loss).
 * - Provides compressed thumbnail generation for cards, avatars, and lists.
 * - Guarantees an empty string ("") is never passed to an <img>, <video>, or <audio> src/poster attribute.
 */

let cachedSupportsWebp: boolean | null = null;

export function supportsWebP(): boolean {
  if (cachedSupportsWebp !== null) return cachedSupportsWebp;
  if (typeof document === 'undefined') {
    cachedSupportsWebp = true;
    return true;
  }
  try {
    const canvas = document.createElement('canvas');
    if (canvas.getContext && canvas.getContext('2d')) {
      cachedSupportsWebp = canvas.toDataURL('image/webp').startsWith('data:image/webp');
      return cachedSupportsWebp;
    }
  } catch {
    // ignore
  }
  cachedSupportsWebp = true;
  return true;
}

export const DEFAULT_AVATAR_URL = '/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png';

/**
 * Guaranteed offline/zero-network inline SVG avatar fallback so an avatar <img>
 * can NEVER render a broken image icon or leak alt text over the DP circle.
 */
export const FALLBACK_AVATAR_SVG_URI =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#3b2667"/><stop offset="100%" stop-color="#141126"/>' +
      '</linearGradient></defs>' +
      '<rect width="128" height="128" fill="url(#g)"/>' +
      '<circle cx="64" cy="48" r="22" fill="#c4b5fd" opacity="0.9"/>' +
      '<path d="M24 114c4-22 20-34 40-34s36 12 40 34" fill="#c4b5fd" opacity="0.9"/>' +
      '</svg>'
  );

function decodeBase64TailBytes(cleanBody: string, tailCharCount = 64): Uint8Array | null {
  if (typeof atob !== 'function') return null;
  try {
    const startOffset = Math.max(0, cleanBody.length - tailCharCount);
    const alignedOffset = startOffset - (startOffset % 4);
    const slice = cleanBody.slice(alignedOffset);
    if (!slice || slice.length % 4 === 1) return null;
    const padded = slice.length % 4 === 0 ? slice : slice + '='.repeat(4 - (slice.length % 4));
    const bin = atob(padded);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

/**
 * Validates that an image/avatar source string is usable and NOT a truncated/corrupted data URI.
 */
export function isValidAvatarUrl(url?: string | null): boolean {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:')) {
    const commaIdx = trimmed.indexOf(',');
    if (commaIdx < 10) return false;
    const header = trimmed.slice(0, commaIdx).toLowerCase();
    if (!header.startsWith('data:image/')) return false;
    const body = trimmed.slice(commaIdx + 1).trim();
    if (body.length < 32) return false;

    if (header.includes(';base64')) {
      const cleanBody = body.replace(/\s+/g, '');
      // Base64 length mod 4 === 1 is always corrupt/truncated
      if (cleanBody.length < 32 || cleanBody.length % 4 === 1) return false;
      if (!/^[A-Za-z0-9+/=]+$/.test(cleanBody)) return false;

      const isJpeg = header.includes('image/jpeg') || header.includes('image/jpg');
      const isPng = header.includes('image/png');
      const isWebp = header.includes('image/webp');

      // Detect legacy `.slice(0, 512 | 1024 | 2048 | 4096)` truncations
      if (
        (isJpeg || isPng || isWebp) &&
        (trimmed.length === 512 ||
          trimmed.length === 1024 ||
          trimmed.length === 2048 ||
          trimmed.length === 4096)
      ) {
        return false;
      }

      // Verify JPEG EOI marker (0xFF 0xD9) near the end of payload
      if (isJpeg) {
        const tail = decodeBase64TailBytes(cleanBody, 64);
        if (!tail || tail.length < 2) return false;
        let hasEoi = false;
        for (let i = tail.length - 2; i >= 0; i -= 1) {
          if (tail[i] === 0xff && tail[i + 1] === 0xd9) {
            hasEoi = true;
            break;
          }
        }
        if (!hasEoi) return false;
      }

      // Verify PNG IEND chunk signature near the end of payload
      if (isPng) {
        const tail = decodeBase64TailBytes(cleanBody, 64);
        if (!tail || tail.length < 8) return false;
        let hasIend = false;
        for (let i = tail.length - 4; i >= 0; i -= 1) {
          if (
            tail[i] === 0x49 &&
            tail[i + 1] === 0x45 &&
            tail[i + 2] === 0x4e &&
            tail[i + 3] === 0x44
          ) {
            hasIend = true;
            break;
          }
        }
        if (!hasIend) return false;
      }

      // Verify WebP RIFF declared file size against decoded byte length
      if (isWebp && typeof atob === 'function') {
        try {
          const headBin = atob(cleanBody.slice(0, 16));
          if (headBin.length >= 12 && headBin.slice(0, 4) === 'RIFF' && headBin.slice(8, 12) === 'WEBP') {
            const declaredSize =
              (headBin.charCodeAt(4) |
                (headBin.charCodeAt(5) << 8) |
                (headBin.charCodeAt(6) << 16) |
                (headBin.charCodeAt(7) << 24)) >>>
              0;
            const padding = cleanBody.endsWith('==') ? 2 : cleanBody.endsWith('=') ? 1 : 0;
            const decodedLen = Math.floor((cleanBody.length * 3) / 4) - padding;
            if (decodedLen + 4 < declaredSize + 8) return false;
          }
        } catch {
          return false;
        }
      }
    }
    return true;
  }
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('blob:')
  );
}

/**
 * Prepares an avatar URL for Firestore persistence without EVER slicing a
 * `data:image/` URI in half (which corrupts the image payload).
 * If a valid URL exceeds `maxLength`, returns `fallback` cleanly.
 */
export function sanitizeStoredAvatarUrl(
  url?: string | null,
  maxLength = 65000,
  fallback = ''
): string {
  if (!isValidAvatarUrl(url)) return fallback;
  const trimmed = String(url).trim();
  if (trimmed.length <= maxLength) return trimmed;
  return fallback;
}

/**
 * Two-stage error fallback handler for any user avatar <img> element:
 * 1) Swaps to primaryFallback (default Alpha Mate emblem)
 * 2) If that also fails (e.g. offline), swaps to zero-network inline SVG avatar.
 */
export function handleAvatarImgError(
  event: { currentTarget: HTMLImageElement },
  primaryFallback: string = DEFAULT_AVATAR_URL
): void {
  const img = event.currentTarget;
  if (!img) return;
  const stage = img.dataset.avatarFallbackStage || '0';
  if (stage === '0' && primaryFallback && img.src !== primaryFallback) {
    img.dataset.avatarFallbackStage = '1';
    img.src = primaryFallback;
    return;
  }
  if (stage !== '2' && img.src !== FALLBACK_AVATAR_SVG_URI) {
    img.dataset.avatarFallbackStage = '2';
    img.src = FALLBACK_AVATAR_SVG_URI;
  }
}

/**
 * Returns a trimmed, non-empty, valid image/media URL or the provided fallback (or undefined).
 */
export function safeImageSrc(url?: string | null, fallback?: string): string | undefined {
  if (typeof url === 'string') {
    const trimmed = url.trim();
    if (trimmed.length > 0 && isValidAvatarUrl(trimmed)) {
      return trimmed;
    }
  }
  if (typeof fallback === 'string') {
    const trimmedFallback = fallback.trim();
    if (trimmedFallback.length > 0) return trimmedFallback;
  }
  return undefined;
}

function rewriteCdnImageUrl(clean: string, targetWidth: number, quality: number): string {
  // 1. Unsplash CDN: inject auto=format (WebP/AVIF), fit=crop, adaptive w & q
  if (clean.includes('images.unsplash.com')) {
    try {
      const parsed = new URL(clean);
      parsed.searchParams.set('auto', 'format');
      parsed.searchParams.set('fit', 'crop');
      parsed.searchParams.set('w', String(targetWidth));
      parsed.searchParams.set('q', String(quality));
      if (supportsWebP() && !parsed.searchParams.has('fm')) {
        parsed.searchParams.set('fm', 'webp');
      }
      return parsed.toString();
    } catch {
      return clean;
    }
  }

  // 2. Cloudinary CDN: inject f_auto,q_auto,w_<n>,c_limit
  if (clean.includes('res.cloudinary.com') && clean.includes('/upload/') && !clean.includes('f_auto')) {
    return clean.replace('/upload/', `/upload/f_auto,q_${quality},w_${targetWidth},c_limit/`);
  }

  // 3. Google user avatars (lh3.googleusercontent.com): cap size parameter (=s<N>-c)
  if (clean.includes('googleusercontent.com') && /=s\d+/i.test(clean)) {
    const avatarCap = Math.min(targetWidth, 256);
    return clean.replace(/=s\d+(-c)?/i, `=s${avatarCap}$1`);
  }

  // 4. Local logo PNGs -> prefer compressed WebP sibling when browser supports WebP
  if (supportsWebP()) {
    if (clean === '/alpha-mate-logo-emblem.png') return '/alpha-mate-logo-emblem.webp';
    if (clean === '/alpha-mate-logo-full.png') return '/alpha-mate-logo-full.webp';
  }

  return clean;
}

export function getHdImageUrl(url?: string | null, fallback?: string): string | undefined {
  const clean = safeImageSrc(url, fallback);
  if (!clean) return undefined;
  const policy = smartNetworkService.getPolicy();
  return rewriteCdnImageUrl(clean, policy.imageMaxWidth, policy.imageQuality);
}

/**
 * Returns a compressed, network-adaptive thumbnail URL for list items, avatars, and grid cards.
 */
export function getThumbnailImageUrl(
  url?: string | null,
  fallback?: string,
  maxWidthOverride?: number
): string | undefined {
  const clean = safeImageSrc(url, fallback);
  if (!clean) return undefined;
  const policy = smartNetworkService.getPolicy();
  const targetWidth = maxWidthOverride
    ? Math.min(maxWidthOverride, policy.thumbnailWidth)
    : policy.thumbnailWidth;
  return rewriteCdnImageUrl(clean, targetWidth, policy.thumbnailQuality);
}
