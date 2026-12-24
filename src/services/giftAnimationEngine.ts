import { Capacitor } from '@capacitor/core';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  where,
  writeBatch,
  type QueryConstraint,
} from 'firebase/firestore';
import {
  AdvancedGiftConfig,
  AdvancedGiftFormat,
  AdvancedGiftStatus,
  Gift,
  GiftAnimationType,
  GiftDisplayMode,
  GiftMediaAnalysis,
  GiftRarityTier,
  UnifiedGiftCatalogSyncStats,
  UnifiedGiftConfig,
  UnifiedGiftKind,
} from '../types';
import { auth, db, ensureFreshFirebaseAuthToken, handleFirestoreError, OperationType } from './firebase';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  ALPHA_MATE_10_ANIMATED_GIFTS,
  ALPHA_MATE_10_GIFT_BY_ID,
} from '../data/alphaMateAnimatedGifts';
import {
  isFirestoreGiftAssetUrl,
  normalizeFirestoreGiftAssetUrl,
  parseFirestoreGiftAssetId,
  toFirestoreGiftAssetUrl,
} from './firestoreGiftMedia';
import { clearGiftMediaCache } from './giftMediaCache';

export { ALPHA_MATE_10_ANIMATED_GIFTS, ALPHA_MATE_10_GIFT_BY_ID };

const OFFICIAL_ADMIN_EMAILS = new Set([
  'alphamateapp@gmail.com',
  'faiziromeo102@gmail.com',
  'saifkhokhar657@gmail.com',
]);
export const GIFT_CATALOG_RESET_VERSION = 2;
const GIFT_RESET_V154_META_DOC_ID = 'reset_v154';
const GIFT_RESET_V155_META_DOC_ID = 'reset_v155_zero';
const LOCAL_GIFT_CACHE_RESET_V2_KEY = 'alphamate_gift_catalog_reset_v2_done';
let giftResetV155InFlight = false;
let giftResetV155CompletedForUid: string | null = null;
let lastStalePurgeAtMs = 0;

/**
 * Only gifts created/saved AFTER the v1.5.5 full zero-catalog reset
 * (`catalogResetVersion >= 2`) are rendered across Web, AI Studio Preview, and Android.
 * This immediately zeros out all pre-existing code-seeded & admin-added gifts everywhere
 * and prevents older v1.5.3 Android APKs from ever re-seeding the 30 legacy gifts back.
 */
export function isGiftAllowedAfterCatalogReset(
  gift: Pick<UnifiedGiftConfig, 'catalogResetVersion'> | Record<string, any> | null | undefined
): boolean {
  if (!gift) return false;
  return Number((gift as any).catalogResetVersion || 0) >= GIFT_CATALOG_RESET_VERSION;
}

export const UNIFIED_GIFT_SCHEMA_VERSION = 2;
export const UNIFIED_GIFTS_COLLECTION = 'gifts';
const LEGACY_ADVANCED_GIFTS_COLLECTION = 'advancedGifts';
const LEGACY_GIFT_CATALOG_COLLECTION = 'giftCatalog';
const DEFAULT_STORAGE_BUCKET =
  String((firebaseConfig as { storageBucket?: string })?.storageBucket || '').trim() ||
  'gen-lang-client-0468444352.firebasestorage.app';

const VALID_ANIMATION_TYPES: GiftAnimationType[] = [
  'sparkle',
  'heart',
  'car',
  'rocket',
  'crown',
  'dragon',
  'yacht',
  'ring',
];

const FORMAT_ALIASES: Record<string, AdvancedGiftFormat> = {
  png: 'png',
  'image/png': 'png',
  svga: 'svga',
  'video/svga': 'svga',
  'application/svga': 'svga',
  webm: 'webm',
  'video/webm': 'webm',
  mp4: 'mp4',
  'video/mp4': 'mp4',
  mov: 'mov',
  'video/quicktime': 'mov',
  svg: 'svg',
  svg_animated: 'svg',
  'image/svg+xml': 'svg',
  gif: 'gif',
  'image/gif': 'gif',
};

function convertGsUrlToHttps(gsUrl: string): string {
  const match = gsUrl.trim().match(/^gs:\/\/([^/]+)\/(.+)$/i);
  if (!match || !match[1] || !match[2]) return '';
  const bucket = match[1].trim();
  const objectPath = match[2].replace(/^\/+/, '');
  return `https://firebasestorage.googleapis.com/v0/b/${bucket}/o/${encodeURIComponent(objectPath)}?alt=media`;
}

function convertStoragePathToHttps(rawPath: unknown): string {
  if (typeof rawPath !== 'string') return '';
  const trimmed = rawPath.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('gs://')) return convertGsUrlToHttps(trimmed);
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:') ||
    isFirestoreGiftAssetUrl(trimmed)
  ) {
    return trimmed;
  }
  // Reject Windows drive letters or bare words with no slash/extension
  if (/^[a-zA-Z]:[\\/]/.test(trimmed) || (!trimmed.includes('/') && !/\.[a-z0-9]{2,5}$/i.test(trimmed))) {
    return '';
  }
  const cleanObjectPath = trimmed.replace(/^\/+/, '');
  return `https://firebasestorage.googleapis.com/v0/b/${DEFAULT_STORAGE_BUCKET}/o/${encodeURIComponent(cleanObjectPath)}?alt=media`;
}

function isHttpOrAssetUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  // Explicitly reject local computer filesystem paths
  if (
    /^[a-zA-Z]:[\\/]/.test(trimmed) ||
    trimmed.startsWith('file://') ||
    trimmed.startsWith('/Users/') ||
    trimmed.startsWith('/home/') ||
    trimmed.startsWith('/var/') ||
    trimmed.startsWith('/tmp/')
  ) {
    return false;
  }
  if (isFirestoreGiftAssetUrl(trimmed)) return true;
  if (trimmed.startsWith('gs://')) return true;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('data:video/') ||
    trimmed.startsWith('data:application/')
  );
}

/**
 * Resolves a bundled `/assets/...` path against Vite's `BASE_URL` so both root deployments
 * (Capacitor Android APK `https://localhost/`, Vercel, Firebase Hosting, AI Studio) and
 * subpath deployments (e.g. GitHub Pages `/repo-name/`) load local assets reliably.
 */
function resolveBundledAssetPath(assetPath: string): string {
  const clean = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  const base = (import.meta as unknown as { env?: { BASE_URL?: string } })?.env?.BASE_URL || '/';
  if (!base || base === '/' || base === './') {
    return clean;
  }
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  if (clean.startsWith(`${normalizedBase}/`)) {
    return clean;
  }
  return `${normalizedBase}${clean}`;
}

function isEphemeralPreviewOrigin(originOrUrl: string): boolean {
  return /^https?:\/\/(ais-dev-|ais-pre-|localhost(?::\d+)?|127\.0\.0\.1(?::\d+)?)/i.test(
    originOrUrl.trim()
  );
}

/**
 * Normalizes deployed `/assets/(aistudio|gifts|backgrounds|party-backgrounds)/...` URLs,
 * Firestore `gift_media_assets` virtual URIs, and `gs://` Firebase Storage URIs:
 * - Strips ANY origin (including ephemeral AI Studio `ais-dev-*` / `ais-pre-*` preview origins
 *   persisted in Firestore) back to the portable local bundled `/assets/...` path so Play Store
 *   Android APKs, GitHub web builds, and all custom domains load animations from their own bundle
 *   with zero 401/403/CORS failures.
 * - Canonicalizes any Firestore `gift_media_assets` reference to `firestore-asset://gift_media_assets/{id}`.
 * - Converts `gs://{bucket}/{path}` to an HTTPS Firebase Storage media URL.
 */
function resolveGiftBackendBase(): string {
  const configuredBase = String((import.meta as any).env?.VITE_RAILWAY_API_URL || '').trim();
  if (/^https?:\/\//i.test(configuredBase) && !configuredBase.includes('YOUR-RAILWAY-DOMAIN')) {
    return configuredBase.replace(/\/$/, '');
  }
  if (Capacitor.isNativePlatform()) {
    return 'https://api.alphamate.app';
  }
  if (typeof window !== 'undefined') {
    const host = window.location.hostname || '';
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.endsWith('.run.app') ||
      host.endsWith('.alphamate.app')
    ) {
      return window.location.origin.replace(/\/$/, '');
    }
  }
  return 'https://api.alphamate.app';
}

function resolveUploadedMediaRuntimeUrl(pathOrUrl: string): string {
  const trimmed = String(pathOrUrl || '').trim();
  if (!trimmed) return '';
  if (/^(https?:|blob:|data:)/i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/uploads/')) {
    const base = resolveGiftBackendBase();
    if (typeof window !== 'undefined' && !Capacitor.isNativePlatform()) {
      const origin = window.location.origin.replace(/\/$/, '');
      if (origin === base) return trimmed;
    }
    return `${base}${trimmed}`;
  }
  return trimmed;
}

export function normalizeDeployedAssetRuntimeUrl(url: string): string {
  if (!url) return '';
  const trimmed = String(url).trim();
  if (!trimmed) return '';
  const firestoreNormalized = normalizeFirestoreGiftAssetUrl(trimmed);
  if (firestoreNormalized) {
    return firestoreNormalized;
  }
  if (trimmed.startsWith('gs://')) {
    return convertGsUrlToHttps(trimmed);
  }
  const absAssetMatch = trimmed.match(
    /^https?:\/\/[^/]+(\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\/.+)$/i
  );
  if (absAssetMatch && absAssetMatch[1]) {
    return resolveBundledAssetPath(absAssetMatch[1]);
  }
  if (/^\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\//i.test(trimmed)) {
    return resolveBundledAssetPath(trimmed);
  }
  if (trimmed.startsWith('/uploads/')) {
    return resolveUploadedMediaRuntimeUrl(trimmed);
  }
  return trimmed;
}

/**
 * Normalizes a gift asset URL before writing to Firestore.
 * - Bundled `/assets/...` files ALWAYS stay portable relative `/assets/...` paths (NEVER baked
 *   with ephemeral `ais-dev-*.run.app`, `ais-pre-*.run.app`, or `localhost` origins).
 * - External CDN/Firebase Storage/R2 HTTPS URLs and Firestore virtual asset URIs are preserved cleanly.
 */
function toFirestorePublicAssetUrl(url: string, preferAbsoluteHttps = false): string {
  const trimmed = String(url || '').trim();
  if (!trimmed || !isHttpOrAssetUrl(trimmed)) return '';

  const firestoreNormalized = normalizeFirestoreGiftAssetUrl(trimmed);
  if (firestoreNormalized) {
    return firestoreNormalized.slice(0, 2048);
  }
  if (trimmed.startsWith('gs://')) {
    return convertGsUrlToHttps(trimmed).slice(0, 2048);
  }

  // Strip any host from bundled `/assets/...` URLs so every deployment resolves its own local copy
  const bundledMatch = trimmed.match(
    /^https?:\/\/[^/]+(\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\/.+)$/i
  );
  const portable = bundledMatch && bundledMatch[1] ? bundledMatch[1] : trimmed;

  if (/^\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\//i.test(portable)) {
    return portable.slice(0, 2048);
  }

  if (
    preferAbsoluteHttps &&
    portable.startsWith('/') &&
    typeof window !== 'undefined' &&
    typeof window.location?.origin === 'string' &&
    /^https:\/\//i.test(window.location.origin) &&
    !isEphemeralPreviewOrigin(window.location.origin)
  ) {
    return `${window.location.origin}${portable}`.slice(0, 2048);
  }
  return portable.slice(0, 2048);
}

function isStaticRasterImageUrl(url: string): boolean {
  if (!url) return false;
  if (isFirestoreGiftAssetUrl(url)) return false;
  let clean = url;
  try {
    clean = decodeURIComponent(url.split('?')[0] || url).toLowerCase();
  } catch {
    clean = (url.split('?')[0] || url).toLowerCase();
  }
  return (
    /\.(png|jpe?g|webp|bmp|ico|avif)$/.test(clean) ||
    url.startsWith('data:image/png') ||
    url.startsWith('data:image/jpeg') ||
    url.startsWith('data:image/webp')
  );
}

function inferAnimationFormatFromUrl(url: string): AdvancedGiftFormat | undefined {
  if (!url) return undefined;
  const lowerRaw = url.trim().toLowerCase();
  if (lowerRaw.startsWith('data:video/webm')) return 'webm';
  if (lowerRaw.startsWith('data:video/mp4')) return 'mp4';
  if (lowerRaw.startsWith('data:video/quicktime')) return 'mov';
  if (lowerRaw.startsWith('data:image/gif')) return 'gif';
  if (lowerRaw.startsWith('data:image/svg+xml')) return 'svg';
  if (lowerRaw.startsWith('data:application/') && lowerRaw.includes('svga')) return 'svga';

  let decoded = url;
  try {
    decoded = decodeURIComponent(url);
  } catch {
    decoded = url;
  }
  const cleanPath = decoded.split('?')[0].split('#')[0].toLowerCase();
  if (cleanPath.endsWith('.webm') || cleanPath.includes('.webm/')) return 'webm';
  if (cleanPath.endsWith('.svga') || cleanPath.includes('.svga/')) return 'svga';
  if (cleanPath.endsWith('.mp4') || cleanPath.includes('.mp4/')) return 'mp4';
  if (cleanPath.endsWith('.mov') || cleanPath.includes('.mov/')) return 'mov';
  if (cleanPath.endsWith('.gif') || cleanPath.includes('.gif/')) return 'gif';
  if (cleanPath.endsWith('.svg') || cleanPath.includes('.svg/')) return 'svg';
  return undefined;
}

function pickFirstValidUrl(candidates: unknown[], excludeStaticImages = false): string {
  let ephemeralFallback = '';
  for (const candidate of candidates) {
    if (!isHttpOrAssetUrl(candidate)) continue;
    const trimmed = normalizeDeployedAssetRuntimeUrl(candidate.trim());
    if (!trimmed) continue;
    if (excludeStaticImages && isStaticRasterImageUrl(trimmed)) continue;
    // Prefer persistent URLs (Firebase Storage, CDN, Firestore asset, bundled /assets) over ephemeral preview origins
    if (isEphemeralPreviewOrigin(trimmed)) {
      if (!ephemeralFallback) ephemeralFallback = trimmed;
      continue;
    }
    return trimmed;
  }
  return ephemeralFallback;
}

function pickFirstAssetId(candidates: unknown[]): string {
  for (const candidate of candidates) {
    if (typeof candidate !== 'string') continue;
    const trimmed = candidate.trim();
    if (!trimmed) continue;
    const parsedFromUri = parseFirestoreGiftAssetId(trimmed);
    if (parsedFromUri) return parsedFromUri;
    // Reject HTTP/data/filesystem strings from assetId fields
    if (
      trimmed.startsWith('http://') ||
      trimmed.startsWith('https://') ||
      trimmed.startsWith('data:') ||
      trimmed.startsWith('gs://') ||
      trimmed.startsWith('/') ||
      /^[a-zA-Z]:[\\/]/.test(trimmed)
    ) {
      continue;
    }
    return trimmed;
  }
  return '';
}

function sanitizeEmojiIcon(rawIcon: unknown, fallback = '🎁'): string {
  if (typeof rawIcon !== 'string') return fallback;
  const trimmed = rawIcon.trim();
  if (!trimmed || isHttpOrAssetUrl(rawIcon)) return fallback;
  return trimmed.slice(0, 16);
}

function computeGiftTier(coins: number): GiftRarityTier {
  if (coins >= 20_000) return 'mythic';
  if (coins >= 5_000) return 'legendary';
  if (coins >= 1_000) return 'epic';
  if (coins >= 100) return 'rare';
  return 'common';
}

function timestampToIsoAndMs(value: any, fallbackMs: number): { iso: string; ms: number } {
  if (value && typeof value.toDate === 'function') {
    const d = value.toDate();
    return { iso: d.toISOString(), ms: d.getTime() };
  }
  if (typeof value === 'string' && value.trim()) {
    const parsed = Date.parse(value);
    if (Number.isFinite(parsed)) {
      return { iso: new Date(parsed).toISOString(), ms: parsed };
    }
  }
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    return { iso: new Date(value).toISOString(), ms: value };
  }
  return { iso: new Date(fallbackMs).toISOString(), ms: fallbackMs };
}

function normalizeStatusValue(raw: Record<string, any>): AdvancedGiftStatus {
  const rawStr = String(raw.status || '').toLowerCase().trim();
  if (rawStr === 'draft') return 'draft';
  if (rawStr === 'processing') return 'processing';
  if (
    rawStr === 'disabled' ||
    rawStr === 'paused' ||
    rawStr === 'inactive' ||
    rawStr === 'hidden' ||
    rawStr === 'archived'
  ) {
    return 'disabled';
  }
  if (
    raw.show === false ||
    raw.isActive === false ||
    raw.active === false ||
    raw.enabled === false ||
    raw.visible === false ||
    raw.isVisible === false ||
    raw.published === false
  ) {
    return 'disabled';
  }
  return 'published';
}

export const ALPHA_MATE_TEST_GIFT_ID = 'test_gift_alpha_mate_10000';
export const UPLOADED_TEST_WEBM_URL = '/assets/aistudio/alpha_mate_gift_5666_a950c836.webm';
export const SAMPLE_TRANSPARENT_SVG_URL = '/assets/gifts/sample_alpha_crown.svg';

/**
 * Real ffprobe-verified metadata for the uploaded Alpha Mate WebM test gift
 * (`public/assets/aistudio/alpha_mate_gift_5666_a950c836.webm`).
 */
export const UPLOADED_WEBM_VERIFIED_ANALYSIS: GiftMediaAnalysis = {
  format: 'webm',
  container: 'matroska,webm',
  codec: 'vp9 (Profile 0)',
  pixFmt: 'yuv420p',
  width: 478,
  height: 850,
  fps: 24,
  durationSec: 10.08,
  fileSizeBytes: 1797309,
  hasAlpha: false,
  hasAudio: true,
  audioCodec: 'opus',
  transparencyStatus: 'opaque_no_alpha',
  recommendedMode: 'semi_transparent',
  androidWebViewCompatible: true,
  warnings: [
    'Verified via ffprobe: codec VP9 (Profile 0), 478x850 @ 24fps, Opus stereo audio, pixel format yuv420p (no embedded alpha channel / alpha_mode=0).',
    'In Transparent Mode, opaque yuv420p frames cannot drop their background automatically — switch between Transparent, Semi-Transparent, and Overlay/Background modes to verify behavior, or upload a VP9 Alpha (yuva420p) WebM / SVG for true alpha cutouts.',
  ],
};

/**
 * Default clearly-marked 10,000-coin Test Gift bound directly to the uploaded WebM asset.
 */
export const DEFAULT_ALPHA_MATE_TEST_GIFT_CONFIG: UnifiedGiftConfig = {
  id: ALPHA_MATE_TEST_GIFT_ID,
  schemaVersion: UNIFIED_GIFT_SCHEMA_VERSION,
  giftKind: 'animated',
  name: 'Alpha Mate Test Gift',
  description:
    'TEST GIFT (10,000 Coins) — Full-screen edge-feathered WebM animation that merges seamlessly into the live room with zero rectangular borders.',
  category: 'Test & Showcase',
  coins: 10000,
  tier: 'legendary',
  icon: '🎬',
  thumbnailUrl: SAMPLE_TRANSPARENT_SVG_URL,
  previewImageUrl: SAMPLE_TRANSPARENT_SVG_URL,
  originalFileUrl: UPLOADED_TEST_WEBM_URL,
  optimizedFileUrl: UPLOADED_TEST_WEBM_URL,
  animationUrl: UPLOADED_TEST_WEBM_URL,
  format: 'webm',
  animationType: 'dragon',
  displayMode: 'semi_transparent',
  transparencyStatus: 'opaque_no_alpha',
  opacity: 90,
  durationMs: 10080,
  loop: false,
  playbackSpeed: 1,
  position: 'fullscreen',
  scale: 1,
  priority: 1,
  enableParticles: true,
  enableSound: true,
  edgeFeather: true,
  blendMode: 'normal',
  status: 'published',
  isActive: true,
  show: true,
  conversionStatus: 'not_needed',
  conversionMessage:
    'Real uploaded WebM (VP9 + Opus, 478x850, 24fps, 10.08s) verified with ffprobe — Seamless Edge-Merge enabled.',
  analysis: UPLOADED_WEBM_VERIFIED_ANALYSIS,
  isTestGift: true,
  createdAt: '2026-01-01T00:00:00.000Z',
  createdAtMs: 1735689600000,
  updatedAt: '2026-01-01T00:00:00.000Z',
  updatedAtMs: 1735689600000,
  createdBy: 'system_test_catalog',
  sourceCollection: 'default',
  needsSchemaSync: true,
};

/**
 * Single authoritative normalizer for BOTH static sticker gifts and animated gifts
 * across canonical `/gifts` (v2 & legacy) and legacy `/advancedGifts` documents.
 */
export function normalizeUnifiedGiftDoc(
  id: string,
  raw: Record<string, any>,
  sourceCollection: 'gifts' | 'advancedGifts' | 'giftCatalog' = 'gifts'
): UnifiedGiftConfig {
  const coins = Math.max(
    1,
    Math.min(10_000_000, Math.floor(Number(raw.coins ?? raw.costInCoins ?? raw.price ?? 100) || 100))
  );
  const animationType: GiftAnimationType = VALID_ANIMATION_TYPES.includes(raw.animationType)
    ? raw.animationType
    : coins >= 10_000
    ? 'dragon'
    : coins >= 1_000
    ? 'crown'
    : 'sparkle';

  const nestedAnimation = raw.animation && typeof raw.animation === 'object' ? raw.animation : undefined;
  const nestedMedia = raw.media && typeof raw.media === 'object' ? raw.media : undefined;
  const nestedAssets = raw.assets && typeof raw.assets === 'object' ? raw.assets : undefined;
  const nestedAnimAsset =
    raw.animationAsset && typeof raw.animationAsset === 'object' ? raw.animationAsset : undefined;
  const nestedMediaAsset =
    raw.mediaAsset && typeof raw.mediaAsset === 'object' ? raw.mediaAsset : undefined;
  const nestedThumbAsset =
    raw.thumbnailAsset && typeof raw.thumbnailAsset === 'object' ? raw.thumbnailAsset : undefined;
  const nestedThumbObj =
    raw.thumbnail && typeof raw.thumbnail === 'object' ? raw.thumbnail : undefined;

  const rawFormat = String(
    raw.format ||
      raw.animationFormat ||
      raw.mediaType ||
      raw.fileType ||
      raw.animationMimeType ||
      raw.mimeType ||
      raw.contentType ||
      nestedAnimation?.format ||
      nestedAnimation?.mimeType ||
      nestedMedia?.format ||
      nestedMedia?.mimeType ||
      nestedAnimAsset?.format ||
      nestedAnimAsset?.mimeType ||
      raw.analysis?.format ||
      ''
  )
    .toLowerCase()
    .split(';')[0]
    .trim();

  const rawFileNameHint = String(
    raw.animationFileName ||
      raw.fileName ||
      raw.filename ||
      raw.originalFileName ||
      nestedAnimation?.fileName ||
      nestedMedia?.fileName ||
      nestedAnimAsset?.fileName ||
      ''
  ).trim();

  // 0. Extract Firestore `gift_media_assets` document IDs (when Admin Panel stores chunked assets in Firestore)
  const thumbnailAssetId = pickFirstAssetId([
    raw.thumbnailAssetId,
    raw.iconAssetId,
    raw.previewAssetId,
    raw.imageAssetId,
    raw.pngAssetId,
    raw.thumbAssetId,
    raw.thumbnailMediaId,
    raw.iconMediaId,
    raw.previewMediaId,
    raw.thumbnailMediaAssetId,
    raw.iconMediaAssetId,
    nestedAssets?.thumbnailAssetId,
    nestedAssets?.iconAssetId,
    nestedAssets?.previewAssetId,
    nestedMedia?.thumbnailAssetId,
    nestedThumbAsset?.id,
    nestedThumbAsset?.assetId,
    nestedThumbObj?.assetId,
    parseFirestoreGiftAssetId(raw.thumbnailUrl),
    parseFirestoreGiftAssetId(raw.previewImageUrl),
    parseFirestoreGiftAssetId(raw.iconUrl),
  ]);
  const thumbnailFirestoreUrl = thumbnailAssetId ? toFirestoreGiftAssetUrl(thumbnailAssetId) : '';

  const animationAssetId = pickFirstAssetId([
    raw.animationAssetId,
    raw.mediaAssetId,
    raw.giftMediaAssetId,
    raw.videoAssetId,
    raw.webmAssetId,
    raw.svgaAssetId,
    raw.mp4AssetId,
    raw.animationMediaId,
    raw.animationMediaAssetId,
    raw.animationChunkAssetId,
    raw.animationChunkId,
    raw.fileAssetId,
    raw.storageAssetId,
    raw.assetId,
    raw.mediaId,
    nestedAnimation?.assetId,
    nestedAnimation?.mediaAssetId,
    nestedAnimation?.id,
    nestedMedia?.animationAssetId,
    nestedMedia?.assetId,
    nestedMedia?.mediaAssetId,
    nestedAssets?.animationAssetId,
    nestedAssets?.mediaAssetId,
    nestedAssets?.videoAssetId,
    nestedAssets?.webmAssetId,
    nestedAssets?.svgaAssetId,
    nestedAnimAsset?.id,
    nestedAnimAsset?.assetId,
    nestedMediaAsset?.id,
    nestedMediaAsset?.assetId,
    parseFirestoreGiftAssetId(raw.optimizedFileUrl),
    parseFirestoreGiftAssetId(raw.animationUrl),
    parseFirestoreGiftAssetId(raw.videoUrl),
    parseFirestoreGiftAssetId(raw.mediaUrl),
    parseFirestoreGiftAssetId(raw.fileUrl),
    parseFirestoreGiftAssetId(raw.originalFileUrl),
  ]);
  const animationFirestoreUrl = animationAssetId ? toFirestoreGiftAssetUrl(animationAssetId) : '';

  // 1. Extract the Gift Box icon thumbnail (PNG/WebP/SVG/Firestore asset)
  const rawIconIsUrl = isHttpOrAssetUrl(raw.icon) ? raw.icon.trim() : '';
  const pngThumbnailUrl = pickFirstValidUrl([
    raw.thumbnailUrl,
    raw.previewImageUrl,
    raw.iconUrl,
    raw.imageUrl,
    raw.pngUrl,
    raw.iconImageUrl,
    raw.iconImage,
    raw.staticIconUrl,
    raw.cardImageUrl,
    raw.previewUrl,
    typeof raw.thumbnail === 'string' ? raw.thumbnail : '',
    raw.image,
    raw.photoUrl,
    raw.photoURL,
    raw.coverUrl,
    nestedAssets?.thumbnailUrl,
    nestedAssets?.iconUrl,
    nestedAssets?.previewImageUrl,
    nestedMedia?.thumbnailUrl,
    nestedThumbObj?.url,
    nestedThumbAsset?.url,
    convertStoragePathToHttps(raw.thumbnailStoragePath || raw.thumbnailPath || raw.iconStoragePath),
    thumbnailFirestoreUrl,
    rawIconIsUrl,
    rawFormat === 'png' || rawFormat === 'static' ? raw.assetUrl : '',
    rawFormat === 'png' || rawFormat === 'static' ? raw.fileUrl : '',
  ]);

  // 2. Extract playable animation URL (never mistake a static PNG thumbnail for a video)
  const animationAssetUrl = pickFirstValidUrl(
    [
      raw.optimizedFileUrl,
      raw.animationUrl,
      raw.webmUrl,
      raw.videoUrl,
      raw.svgaUrl,
      raw.svgaFileUrl,
      raw.mp4Url,
      raw.movUrl,
      raw.gifUrl,
      raw.lottieUrl,
      raw.animationFileUrl,
      raw.animationAssetUrl,
      raw.animationSrc,
      raw.videoSrc,
      raw.playbackUrl,
      raw.fullscreenUrl,
      raw.fullScreenUrl,
      raw.effectUrl,
      raw.giftVideoUrl,
      raw.mediaUrl,
      raw.assetUrl,
      raw.downloadUrl,
      raw.fileUrl,
      raw.originalFileUrl,
      nestedAnimation?.optimizedFileUrl,
      nestedAnimation?.url,
      nestedAnimation?.downloadUrl,
      nestedAnimation?.fileUrl,
      nestedMedia?.animationUrl,
      nestedMedia?.videoUrl,
      nestedMedia?.url,
      nestedAssets?.optimizedFileUrl,
      nestedAssets?.animationUrl,
      nestedAssets?.videoUrl,
      nestedAssets?.webmUrl,
      nestedAssets?.svgaUrl,
      nestedAnimAsset?.url,
      nestedMediaAsset?.url,
      convertStoragePathToHttps(
        raw.animationStoragePath || raw.animationPath || raw.videoStoragePath || raw.storagePath || raw.filePath
      ),
      animationFirestoreUrl,
    ],
    rawFormat !== 'png' && raw.animationFormat !== 'png'
  );

  // 3. Determine explicit giftKind ('animated' vs 'static') & playable format
  const inferredFromUrl =
    inferAnimationFormatFromUrl(animationAssetUrl) || inferAnimationFormatFromUrl(rawFileNameHint);
  const explicitAnimatedFormat: AdvancedGiftFormat | undefined =
    FORMAT_ALIASES[rawFormat] ||
    inferredFromUrl ||
    (animationAssetUrl && (rawFormat === 'video' || rawFormat === 'animation' || rawFormat === 'animated')
      ? 'webm'
      : undefined) ||
    (animationAssetUrl && !isStaticRasterImageUrl(animationAssetUrl) ? 'webm' : undefined);

  const giftKind: UnifiedGiftKind =
    raw.giftKind === 'static' && !animationAssetUrl
      ? 'static'
      : animationAssetUrl && explicitAnimatedFormat
      ? 'animated'
      : 'static';

  const format: AdvancedGiftFormat = explicitAnimatedFormat || 'webm';
  const isVideoLike = giftKind === 'animated' && (format === 'webm' || format === 'mp4' || format === 'mov');

  const rawDurationMs = Number(raw.durationMs);
  const rawDurationSec = Number(raw.duration ?? raw.analysis?.durationSec);
  const durationValue =
    Number.isFinite(rawDurationMs) && rawDurationMs > 0
      ? rawDurationMs
      : Number.isFinite(rawDurationSec) && rawDurationSec > 0
      ? rawDurationSec * 1000
      : isVideoLike
      ? 10_000
      : 4_000;
  const durationMs = Math.min(60_000, Math.max(1_500, Math.round(durationValue)));

  const modeRaw = String(raw.displayMode || raw.animationMode || '').toLowerCase();
  const displayMode: GiftDisplayMode =
    modeRaw === 'overlay_background' || modeRaw.includes('overlay') || modeRaw.includes('background')
      ? 'overlay_background'
      : modeRaw === 'transparent' || (modeRaw.includes('transparent') && !modeRaw.includes('semi'))
      ? 'transparent'
      : giftKind === 'animated' && (format === 'svga' || format === 'svg')
      ? 'transparent'
      : 'semi_transparent';

  const transparencyStatus =
    raw.transparencyStatus === 'alpha_verified' ||
    raw.transparencyStatus === 'alpha_limited_gif' ||
    raw.transparencyStatus === 'opaque_no_alpha'
      ? raw.transparencyStatus
      : giftKind === 'animated' && (format === 'svga' || format === 'svg')
      ? 'alpha_verified'
      : giftKind === 'animated'
      ? 'opaque_no_alpha'
      : 'unknown';

  const rawOpacityNum = Number(raw.opacity);
  const opacity = Number.isFinite(rawOpacityNum)
    ? Math.min(100, Math.max(0, Math.round(rawOpacityNum)))
    : 92;
  const rawVolumeNum = Number(raw.volume);
  const volume = Number.isFinite(rawVolumeNum)
    ? Math.min(100, Math.max(0, Math.round(rawVolumeNum)))
    : 100;
  const playbackSpeed = Math.min(2, Math.max(0.5, Number(raw.playbackSpeed ?? 1) || 1));
  const scale = Math.min(1.5, Math.max(0.4, Number(raw.scale ?? 1) || 1));
  const rawOrderNum = Number(raw.displayOrder ?? raw.order ?? raw.priority);
  const displayOrder = Number.isFinite(rawOrderNum)
    ? Math.min(10_000, Math.max(0, Math.round(rawOrderNum)))
    : 50;
  const priority = Math.min(100, Math.max(1, Math.round(Number(raw.priority ?? raw.order ?? displayOrder) || 50)));
  const status = normalizeStatusValue(raw);
  const isActive = status === 'published';

  const fallbackNow = Date.now();
  const createdTs = timestampToIsoAndMs(raw.createdAt ?? raw.createdAtMs, Number(raw.createdAtMs) || fallbackNow);
  const updatedTs = timestampToIsoAndMs(raw.updatedAt ?? raw.updatedAtMs, Number(raw.updatedAtMs) || createdTs.ms);

  const chromaKeyEnabled =
    typeof raw.chromaKeyEnabled === 'boolean' ? raw.chromaKeyEnabled : undefined;
  const chromaKeyAutoDetect =
    typeof raw.chromaKeyAutoDetect === 'boolean' ? raw.chromaKeyAutoDetect : undefined;
  const chromaKeyColor =
    typeof raw.chromaKeyColor === 'string' && /^#[0-9a-f]{3,6}$/i.test(raw.chromaKeyColor.trim())
      ? raw.chromaKeyColor.trim()
      : undefined;
  const rawChromaSim = Number(raw.chromaKeySimilarity);
  const chromaKeySimilarity = Number.isFinite(rawChromaSim)
    ? Math.min(0.65, Math.max(0.05, Number(rawChromaSim.toFixed(3))))
    : undefined;
  const rawChromaSmooth = Number(raw.chromaKeySmoothness);
  const chromaKeySmoothness = Number.isFinite(rawChromaSmooth)
    ? Math.min(0.35, Math.max(0.01, Number(rawChromaSmooth.toFixed(3))))
    : undefined;
  const rawChromaSpill = Number(raw.chromaKeySpill);
  const chromaKeySpill = Number.isFinite(rawChromaSpill)
    ? Math.min(1, Math.max(0, Number(rawChromaSpill.toFixed(3))))
    : undefined;

  const edgeFeather =
    typeof raw.edgeFeather === 'boolean'
      ? raw.edgeFeather
      : isVideoLike && transparencyStatus !== 'alpha_verified' && chromaKeyEnabled !== true;
  const blendMode =
    raw.blendMode === 'screen' || raw.blendMode === 'lighten' ? raw.blendMode : 'normal';

  const needsSchemaSync =
    sourceCollection !== UNIFIED_GIFTS_COLLECTION ||
    Number(raw.schemaVersion) !== UNIFIED_GIFT_SCHEMA_VERSION ||
    (raw.giftKind !== 'static' && raw.giftKind !== 'animated') ||
    typeof raw.priority !== 'number' ||
    typeof raw.isActive !== 'boolean' ||
    typeof raw.show !== 'boolean' ||
    typeof raw.createdAtMs !== 'number' ||
    typeof raw.updatedAtMs !== 'number' ||
    !['draft', 'processing', 'published', 'disabled', 'Active', 'Paused'].includes(String(raw.status || ''));

  const normalizedOptimizedUrl =
    giftKind === 'animated' && typeof raw.optimizedFileUrl === 'string' && isHttpOrAssetUrl(raw.optimizedFileUrl)
      ? normalizeDeployedAssetRuntimeUrl(raw.optimizedFileUrl)
      : giftKind === 'animated'
      ? animationAssetUrl
      : undefined;

  const normalizedOriginalUrl =
    giftKind === 'animated' && typeof raw.originalFileUrl === 'string' && isHttpOrAssetUrl(raw.originalFileUrl)
      ? normalizeDeployedAssetRuntimeUrl(raw.originalFileUrl)
      : giftKind === 'animated'
      ? animationAssetUrl
      : '';

  return {
    id,
    schemaVersion: Number(raw.schemaVersion) || 1,
    giftKind,
    name: String(raw.name || 'Unnamed Gift').trim().slice(0, 100) || 'Unnamed Gift',
    description: String(raw.description || '').slice(0, 500),
    category: String(raw.category || (giftKind === 'animated' ? 'VIP & Special' : 'Stickers')).trim().slice(0, 64) || 'General',
    coins,
    tier: computeGiftTier(coins),
    icon: sanitizeEmojiIcon(raw.icon, giftKind === 'animated' ? '🎬' : '🎁'),
    thumbnailUrl: pngThumbnailUrl || undefined,
    previewImageUrl: pngThumbnailUrl || undefined,
    thumbnailAssetId: thumbnailAssetId || undefined,
    originalFileUrl: normalizedOriginalUrl,
    optimizedFileUrl: normalizedOptimizedUrl,
    animationUrl: giftKind === 'animated' ? animationAssetUrl : '',
    animationAssetId: animationAssetId || undefined,
    format,
    animationType,
    displayMode,
    transparencyStatus,
    opacity,
    volume,
    durationMs,
    loop: Boolean(raw.loop),
    playbackSpeed,
    position:
      raw.position === 'top' || raw.position === 'bottom' || raw.position === 'center'
        ? raw.position
        : 'fullscreen',
    scale,
    priority,
    displayOrder,
    enableParticles: raw.enableParticles !== false,
    enableSound: raw.enableSound !== false,
    edgeFeather,
    blendMode,
    chromaKeyEnabled,
    chromaKeyAutoDetect,
    chromaKeyColor,
    chromaKeySimilarity,
    chromaKeySmoothness,
    chromaKeySpill,
    status,
    isActive,
    show: isActive,
    conversionStatus:
      raw.conversionStatus === 'pending' ||
      raw.conversionStatus === 'converting' ||
      raw.conversionStatus === 'completed' ||
      raw.conversionStatus === 'failed' ||
      raw.conversionStatus === 'unsupported'
        ? raw.conversionStatus
        : 'not_needed',
    conversionMessage: typeof raw.conversionMessage === 'string' ? raw.conversionMessage.slice(0, 500) : undefined,
    analysis: raw.analysis && typeof raw.analysis === 'object' ? (raw.analysis as GiftMediaAnalysis) : undefined,
    isTestGift: Boolean(raw.isTestGift || id === ALPHA_MATE_TEST_GIFT_ID),
    createdAt: createdTs.iso,
    createdAtMs: createdTs.ms,
    updatedAt: updatedTs.iso,
    updatedAtMs: updatedTs.ms,
    createdBy: typeof raw.createdBy === 'string' ? raw.createdBy.slice(0, 128) : undefined,
    catalogResetVersion: Math.max(0, Math.floor(Number(raw.catalogResetVersion) || 0)),
    sourceCollection,
    needsSchemaSync,
  };
}

/**
 * Converts a UnifiedGiftConfig (static OR animated) into the runtime `Gift` model
 * consumed by PartyRoomsScreen, LiveStreamScreen, MomentsScreen, and GiftAnimationOverlay.
 */
export function unifiedGiftToGift(config: UnifiedGiftConfig): Gift {
  const coins = Math.max(1, Math.floor(config.coins));
  const tier = config.tier || computeGiftTier(coins);
  const playableAnimUrl = config.optimizedFileUrl || config.animationUrl || config.originalFileUrl || '';
  const isAnimated = (config.giftKind ?? (playableAnimUrl ? 'animated' : 'static')) === 'animated' && Boolean(playableAnimUrl);

  return {
    id: config.id,
    name: config.name,
    icon: config.icon || (isAnimated ? (config.format === 'svg' ? '✨' : config.format === 'gif' ? '🎞️' : '🎬') : '🎁'),
    coins,
    costInCoins: coins,
    animationType: config.animationType || (coins >= 10_000 ? 'dragon' : coins >= 1_000 ? 'crown' : 'sparkle'),
    thumbnailUrl: config.thumbnailUrl || config.previewImageUrl || undefined,
    tier,
    durationMs: config.durationMs,
    opacity: config.opacity ?? 100,
    volume: config.volume ?? 100,
    displayOrder: config.displayOrder ?? config.priority ?? 50,
    triggersScreenShake: coins >= 5_000,
    description: config.description || '',
    priority: config.displayOrder ?? config.priority,
    isTestGift: Boolean(config.isTestGift),
    advancedConfig: isAnimated ? config : undefined,
    adminCatalog: true,
    catalogVisible: config.status === 'published',
  };
}

/** Backward-compatible alias for components importing `advancedGiftConfigToGift`. */
export const advancedGiftConfigToGift = unifiedGiftToGift;

/** Backward-compatible alias for normalizing a legacy `/gifts` document directly to `Gift`. */
export function normalizeAdminCatalogGift(id: string, raw: Record<string, any>): Gift {
  return unifiedGiftToGift(normalizeUnifiedGiftDoc(id, raw, 'gifts'));
}

/**
 * Converts ANY runtime Gift into an editable `UnifiedGiftConfig` draft for Admin Gift Studio.
 */
export function catalogGiftToAdvancedDraft(gift: Gift): UnifiedGiftConfig {
  if (gift.advancedConfig) {
    return {
      ...gift.advancedConfig,
      id: gift.id,
      schemaVersion: gift.advancedConfig.schemaVersion || UNIFIED_GIFT_SCHEMA_VERSION,
      giftKind: 'animated',
      name: gift.name || gift.advancedConfig.name,
      coins: gift.costInCoins ?? gift.coins ?? gift.advancedConfig.coins,
      thumbnailUrl: gift.thumbnailUrl || gift.advancedConfig.thumbnailUrl,
      previewImageUrl: gift.thumbnailUrl || gift.advancedConfig.previewImageUrl,
      opacity: gift.opacity ?? gift.advancedConfig.opacity ?? 92,
      volume: gift.volume ?? gift.advancedConfig.volume ?? 100,
      displayOrder: gift.displayOrder ?? gift.advancedConfig.displayOrder ?? gift.priority ?? 50,
      status: gift.catalogVisible === false ? 'disabled' : gift.advancedConfig.status || 'published',
    };
  }
  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const coins = Math.max(1, Math.floor(gift.costInCoins ?? gift.coins ?? 100));
  return {
    id: gift.id,
    schemaVersion: UNIFIED_GIFT_SCHEMA_VERSION,
    giftKind: 'static',
    name: gift.name || 'Gift',
    description: gift.description || '',
    category: 'Stickers',
    coins,
    tier: computeGiftTier(coins),
    icon: gift.icon || '🎁',
    thumbnailUrl: gift.thumbnailUrl || '',
    previewImageUrl: gift.thumbnailUrl || '',
    originalFileUrl: '',
    optimizedFileUrl: undefined,
    animationUrl: '',
    format: 'webm',
    animationType: gift.animationType || 'sparkle',
    displayMode: 'semi_transparent',
    transparencyStatus: 'unknown',
    opacity: gift.opacity ?? 92,
    volume: gift.volume ?? 100,
    durationMs: Math.max(1500, Number(gift.durationMs) || 4000),
    loop: false,
    playbackSpeed: 1,
    position: 'fullscreen',
    scale: 1,
    priority: Math.max(1, Math.min(100, Number(gift.priority) || 50)),
    displayOrder: gift.displayOrder ?? gift.priority ?? 50,
    enableParticles: true,
    enableSound: (gift.volume ?? 100) > 0,
    edgeFeather: false,
    blendMode: 'normal',
    status: gift.catalogVisible === false ? 'disabled' : 'published',
    isActive: gift.catalogVisible !== false,
    show: gift.catalogVisible !== false,
    conversionStatus: 'not_needed',
    isTestGift: Boolean(gift.isTestGift),
    createdAt: nowIso,
    createdAtMs: nowMs,
    updatedAt: nowIso,
    updatedAtMs: nowMs,
  };
}

function computeSyncStats(gifts: UnifiedGiftConfig[]): UnifiedGiftCatalogSyncStats {
  let animatedCount = 0;
  let staticCount = 0;
  let publishedCount = 0;
  let draftOrPausedCount = 0;
  let legacyCount = 0;
  let unindexedCount = 0;

  for (const g of gifts) {
    const hasAnim = (g.giftKind === 'animated') && Boolean(g.optimizedFileUrl || g.animationUrl || g.originalFileUrl);
    if (hasAnim) animatedCount += 1;
    else staticCount += 1;

    if (g.status === 'published') publishedCount += 1;
    else draftOrPausedCount += 1;

    if (g.sourceCollection === 'advancedGifts') legacyCount += 1;
    if (g.needsSchemaSync && g.sourceCollection !== 'default') unindexedCount += 1;
  }

  return {
    total: gifts.length,
    animatedCount,
    staticCount,
    publishedCount,
    draftOrPausedCount,
    legacyCount,
    unindexedCount,
  };
}

function sortUnifiedGifts(list: UnifiedGiftConfig[]): UnifiedGiftConfig[] {
  return [...list].sort((a, b) => {
    if (a.isTestGift && !b.isTestGift) return -1;
    if (!a.isTestGift && b.isTestGift) return 1;
    const oDiff = (a.displayOrder ?? a.priority ?? 50) - (b.displayOrder ?? b.priority ?? 50);
    if (oDiff !== 0) return oDiff;
    return (b.createdAtMs || 0) - (a.createdAtMs || 0);
  });
}

/**
 * Hardcoded code-gift auto-seeding is permanently disabled (v1.5.4+).
 * All gifts are created and edited exclusively via the In-App Admin Gifting Console.
 */
export async function syncAlphaMate10GiftsToFirestoreIfAdmin(
  _canonicalById?: Map<string, UnifiedGiftConfig>
): Promise<{ syncedCount: number; skipped: boolean }> {
  return { syncedCount: 0, skipped: true };
}

/**
 * Deletes gift documents across `/gifts`, `/advancedGifts`, and `/giftCatalog`,
 * clears the local on-device gift media cache, and marks `gift_catalog_meta/reset_v155_zero`.
 * - When `onlyPreResetVersion` is true (automatic v1.5.5 zero-reset / stale guard), deletes ALL
 *   legacy & old admin-added docs whose `catalogResetVersion < GIFT_CATALOG_RESET_VERSION` while
 *   preserving any brand-new gifts added AFTER the reset.
 * - When `onlyPreResetVersion` is false (explicit Admin "Clear All Gifts" action), deletes EVERY
 *   gift document across all collections.
 * Preserves all gift categories, rules, and criteria untouched.
 */
export async function clearAllFirestoreGiftsForAdmin(options?: {
  onlyPreResetVersion?: boolean;
}): Promise<{
  deletedCount: number;
}> {
  const currentUser = auth.currentUser;
  const email = currentUser?.email?.toLowerCase() || '';
  if (!currentUser || !OFFICIAL_ADMIN_EMAILS.has(email) || currentUser.emailVerified !== true) {
    throw new Error('Only authorized Super Admin accounts can clear all gifts.');
  }

  const onlyPreReset = Boolean(options?.onlyPreResetVersion);
  const targetCollections = [
    UNIFIED_GIFTS_COLLECTION,
    LEGACY_ADVANCED_GIFTS_COLLECTION,
    LEGACY_GIFT_CATALOG_COLLECTION,
  ];

  let deletedCount = 0;

  for (const colName of targetCollections) {
    try {
      const snap = await getDocs(collection(db, colName));
      const docs = onlyPreReset
        ? snap.docs.filter((d) => !isGiftAllowedAfterCatalogReset(d.data() as Record<string, any>))
        : snap.docs;
      for (let i = 0; i < docs.length; i += 400) {
        const chunk = docs.slice(i, i + 400);
        const batch = writeBatch(db);
        for (const d of chunk) {
          batch.delete(d.ref);
          deletedCount += 1;
        }
        await batch.commit();
      }
    } catch (err) {
      console.warn(`[UnifiedGiftCatalog] Clear collection ${colName} skipped/partial:`, err);
    }
  }

  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();
  await Promise.all([
    setDoc(
      doc(db, 'gift_catalog_meta', GIFT_RESET_V155_META_DOC_ID),
      {
        resetCompleted: true,
        resetVersion: GIFT_CATALOG_RESET_VERSION,
        version: '1.5.5',
        deletedCount,
        resetAt: nowIso,
        resetAtMs: nowMs,
        resetBy: email,
      },
      { merge: true }
    ),
    setDoc(
      doc(db, 'gift_catalog_meta', GIFT_RESET_V154_META_DOC_ID),
      {
        resetCompleted: true,
        version: '1.5.5',
        deletedCount,
        resetAt: nowIso,
        resetBy: email,
      },
      { merge: true }
    ),
  ]);

  await clearGiftMediaCache().catch(() => {});

  return { deletedCount };
}

/**
 * Automatic idempotent v1.5.5 full-zero cleanup & anti-reseed guard for Official Super Admin:
 * 1) On first run (`gift_catalog_meta/reset_v155_zero` missing), physically deletes EVERY pre-v2
 *    code-seeded AND old admin-added gift from `/gifts`, `/advancedGifts`, and `/giftCatalog`.
 * 2) Even after completion, if an older Play Store v1.5.3 APK re-seeds legacy pre-v2 docs,
 *    silently purges only those stale pre-v2 docs while keeping all newly added v2 gifts safe.
 */
async function runGiftZeroResetV155IfAdmin(forceStalePurge = false): Promise<void> {
  const currentUser = auth.currentUser;
  const email = currentUser?.email?.toLowerCase() || '';
  if (!currentUser || !OFFICIAL_ADMIN_EMAILS.has(email) || currentUser.emailVerified !== true) {
    return;
  }
  if (giftResetV155InFlight) return;
  if (!forceStalePurge && giftResetV155CompletedForUid === currentUser.uid) {
    return;
  }
  const nowMs = Date.now();
  if (forceStalePurge && nowMs - lastStalePurgeAtMs < 15_000) {
    return;
  }

  giftResetV155InFlight = true;
  try {
    if (!forceStalePurge) {
      const metaRef = doc(db, 'gift_catalog_meta', GIFT_RESET_V155_META_DOC_ID);
      const metaSnap = await getDoc(metaRef);
      if (
        metaSnap.exists() &&
        metaSnap.data()?.resetCompleted === true &&
        Number(metaSnap.data()?.resetVersion || 0) >= GIFT_CATALOG_RESET_VERSION
      ) {
        giftResetV155CompletedForUid = currentUser.uid;
        return;
      }
    }

    lastStalePurgeAtMs = Date.now();
    await clearAllFirestoreGiftsForAdmin({ onlyPreResetVersion: true });
    giftResetV155CompletedForUid = currentUser.uid;
  } catch (err) {
    console.warn('[UnifiedGiftCatalog] Automatic v1.5.5 zero-gift reset deferred:', err);
  } finally {
    giftResetV155InFlight = false;
  }
}

/**
 * SINGLE UNIFIED REAL-TIME GIFT CATALOG SUBSCRIPTION (`/gifts` canonical collection).
 * - Zero hardcoded gifts in code: Firestore `/gifts` (v1.5.5+ `catalogResetVersion >= 2`) is the sole source of truth.
 * - Immediately shows 0 gifts across Web, AI Studio Preview, and Android until Admin adds fresh gifts.
 * - Never overwrites Admin-added or Admin-edited animations with code defaults.
 * - Keeps all gift categories, sending criteria, and animation playback intact.
 */
export function subscribeToUnifiedGiftCatalog(
  onUpdate: (payload: {
    gifts: UnifiedGiftConfig[];
    initialized: boolean;
    stats: UnifiedGiftCatalogSyncStats;
  }) => void,
  onError?: (error: Error) => void
): () => void {
  // Purge any leftover IndexedDB / CacheStorage / localStorage gift media once per device on v1.5.5+
  if (typeof window !== 'undefined') {
    try {
      if (window.localStorage.getItem(LOCAL_GIFT_CACHE_RESET_V2_KEY) !== '1') {
        window.localStorage.setItem(LOCAL_GIFT_CACHE_RESET_V2_KEY, '1');
        void clearGiftMediaCache().catch(() => {});
      }
    } catch {
      // ignore storage errors
    }
  }

  let canonicalById = new Map<string, UnifiedGiftConfig>();
  let legacyById = new Map<string, UnifiedGiftConfig>();
  let giftCatalogById = new Map<string, UnifiedGiftConfig>();
  let catalogReady = false;
  let explicitlyInitialized = false;
  let resetV155Completed = false;
  let disposed = false;
  let deferredAdminSyncTimer: ReturnType<typeof setTimeout> | undefined;

  const scheduleAdminZeroReset = (hasStalePreResetDocs: boolean) => {
    if (disposed || !catalogReady) return;
    if (resetV155Completed && !hasStalePreResetDocs) return;
    if (deferredAdminSyncTimer !== undefined) {
      clearTimeout(deferredAdminSyncTimer);
    }
    deferredAdminSyncTimer = setTimeout(() => {
      deferredAdminSyncTimer = undefined;
      if (disposed || !catalogReady) return;
      void runGiftZeroResetV155IfAdmin(hasStalePreResetDocs);
    }, 800);
  };

  const emit = () => {
    if (disposed) return;
    const merged = new Map<string, UnifiedGiftConfig>();
    let hasStalePreResetDocs = false;

    // 1. Admin Panel `/giftCatalog` records (ONLY post-reset v2+ gifts)
    giftCatalogById.forEach((catDoc, id) => {
      if (!isGiftAllowedAfterCatalogReset(catDoc)) {
        hasStalePreResetDocs = true;
        return;
      }
      if (!merged.has(id) || catDoc.giftKind === 'animated') {
        merged.set(id, catDoc);
      }
    });

    // 2. `/advancedGifts` records (ONLY post-reset v2+ gifts)
    legacyById.forEach((legacyDoc, id) => {
      if (!isGiftAllowedAfterCatalogReset(legacyDoc)) {
        hasStalePreResetDocs = true;
        return;
      }
      if (!merged.has(id) || legacyDoc.giftKind === 'animated') {
        merged.set(id, legacyDoc);
      }
    });

    // 3. Canonical `/gifts` records ALWAYS take full authoritative precedence (ONLY post-reset v2+ gifts)
    canonicalById.forEach((docItem, id) => {
      if (!isGiftAllowedAfterCatalogReset(docItem)) {
        hasStalePreResetDocs = true;
        return;
      }
      const legacyMatch = legacyById.get(id) || giftCatalogById.get(id);
      const validLegacyMatch = legacyMatch && isGiftAllowedAfterCatalogReset(legacyMatch) ? legacyMatch : undefined;

      if (
        validLegacyMatch &&
        docItem.giftKind === 'static' &&
        validLegacyMatch.giftKind === 'animated'
      ) {
        merged.set(id, {
          ...validLegacyMatch,
          name: docItem.name || validLegacyMatch.name,
          coins: docItem.coins || validLegacyMatch.coins,
          thumbnailUrl: docItem.thumbnailUrl || validLegacyMatch.thumbnailUrl,
          previewImageUrl: docItem.thumbnailUrl || validLegacyMatch.previewImageUrl,
          status: docItem.status,
          isActive: docItem.isActive,
          show: docItem.show,
          catalogResetVersion: GIFT_CATALOG_RESET_VERSION,
          needsSchemaSync: true,
        });
      } else {
        merged.set(id, docItem);
      }
    });

    const sorted = sortUnifiedGifts(Array.from(merged.values()));
    if (sorted.length > 0) {
      preloadGiftAnimationAssets(sorted, 14);
    }
    onUpdate({
      gifts: sorted,
      initialized: explicitlyInitialized || resetV155Completed || catalogReady,
      stats: computeSyncStats(sorted),
    });

    if (catalogReady && (!resetV155Completed || hasStalePreResetDocs)) {
      scheduleAdminZeroReset(hasStalePreResetDocs);
    }
  };

  // Emit empty catalog immediately until Firestore snapshot arrives
  emit();

  let unsubscribeCatalog: (() => void) | null = null;
  let unsubscribeAdvanced: (() => void) | null = null;
  let unsubscribeGiftCatalog: (() => void) | null = null;
  let unsubscribeMeta: (() => void) | null = null;
  let unsubscribeResetMeta: (() => void) | null = null;
  let activeUid: string | null = null;
  let retriedAfterTokenRefresh = false;

  const detachFirestoreListeners = () => {
    unsubscribeCatalog?.();
    unsubscribeCatalog = null;
    unsubscribeAdvanced?.();
    unsubscribeAdvanced = null;
    unsubscribeGiftCatalog?.();
    unsubscribeGiftCatalog = null;
    unsubscribeMeta?.();
    unsubscribeMeta = null;
    unsubscribeResetMeta?.();
    unsubscribeResetMeta = null;
  };

  const attachFirestoreListeners = () => {
    if (disposed || !auth.currentUser) return;
    detachFirestoreListeners();

    // Canonical `/gifts` real-time listener
    unsubscribeCatalog = onSnapshot(
      collection(db, UNIFIED_GIFTS_COLLECTION),
      (snapshot) => {
        if (disposed) return;
        const next = new Map<string, UnifiedGiftConfig>();
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          if (!data) return;
          next.set(docSnap.id, normalizeUnifiedGiftDoc(docSnap.id, data as Record<string, any>, 'gifts'));
        });
        canonicalById = next;
        catalogReady = true;
        emit();
      },
      (error) => {
        if (disposed) return;
        const code = (error as any)?.code;
        if (code === 'permission-denied') {
          const currentUser = auth.currentUser;
          if (!currentUser) {
            detachFirestoreListeners();
            return;
          }
          if (!retriedAfterTokenRefresh) {
            retriedAfterTokenRefresh = true;
            currentUser
              .getIdToken(true)
              .then(() => {
                if (!disposed && auth.currentUser) {
                  attachFirestoreListeners();
                }
              })
              .catch(() => {
                if (!disposed) emit();
              });
            return;
          }
        }
        console.warn('[UnifiedGiftCatalog] /gifts listener warning:', error?.message || error);
        onError?.(error instanceof Error ? error : new Error(String(error)));
        emit();
      }
    );

    // Catalog meta seed marker listener
    unsubscribeMeta = onSnapshot(
      doc(db, 'gift_catalog_meta', 'default_seed'),
      (snapshot) => {
        if (disposed) return;
        explicitlyInitialized = snapshot.exists() && snapshot.data()?.initialized === true;
        emit();
      },
      () => {
        // Optional meta document; ignore when missing or restricted
      }
    );

    // One-time v1.5.5 clean zero-gift catalog reset marker listener
    unsubscribeResetMeta = onSnapshot(
      doc(db, 'gift_catalog_meta', GIFT_RESET_V155_META_DOC_ID),
      (snapshot) => {
        if (disposed) return;
        resetV155Completed =
          snapshot.exists() &&
          snapshot.data()?.resetCompleted === true &&
          Number(snapshot.data()?.resetVersion || 0) >= GIFT_CATALOG_RESET_VERSION;
        emit();
      },
      () => {
        // Ignore when restricted
      }
    );

    // Real-time listener on `/advancedGifts` so Admin-added advanced gifts appear & update immediately
    unsubscribeAdvanced = onSnapshot(
      collection(db, LEGACY_ADVANCED_GIFTS_COLLECTION),
      (snap) => {
        if (disposed) return;
        const nextLegacy = new Map<string, UnifiedGiftConfig>();
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          if (!data) return;
          nextLegacy.set(
            docSnap.id,
            normalizeUnifiedGiftDoc(docSnap.id, data as Record<string, any>, 'advancedGifts')
          );
        });
        legacyById = nextLegacy;
        emit();
      },
      () => {
        // Optional legacy collection; ignore when empty or restricted
      }
    );

    // Real-time listener on `/giftCatalog` (shared Admin Panel catalog collection)
    unsubscribeGiftCatalog = onSnapshot(
      collection(db, LEGACY_GIFT_CATALOG_COLLECTION),
      (snap) => {
        if (disposed) return;
        const nextCat = new Map<string, UnifiedGiftConfig>();
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          if (!data) return;
          nextCat.set(
            docSnap.id,
            normalizeUnifiedGiftDoc(docSnap.id, data as Record<string, any>, 'giftCatalog')
          );
        });
        giftCatalogById = nextCat;
        emit();
      },
      () => {
        // Optional shared catalog collection; ignore when empty or restricted
      }
    );
  };

  // Attach Firestore gift catalog listeners only once Firebase Auth has a valid ID token,
  // preventing `Fetching auth token failed: auth/network-request-failed` on offline/flaky boot.
  let tokenBindEpoch = 0;
  let tokenRetryTimer: ReturnType<typeof setTimeout> | null = null;
  const clearTokenRetry = () => {
    if (tokenRetryTimer) {
      clearTimeout(tokenRetryTimer);
      tokenRetryTimer = null;
    }
  };

  const ensureTokenAndAttach = (user: NonNullable<typeof auth.currentUser>) => {
    const epoch = ++tokenBindEpoch;
    clearTokenRetry();
    void ensureFreshFirebaseAuthToken(user, { maxAttempts: 2 }).then((token) => {
      if (disposed || epoch !== tokenBindEpoch || auth.currentUser?.uid !== user.uid) return;
      if (!token) {
        tokenRetryTimer = setTimeout(() => {
          tokenRetryTimer = null;
          if (!disposed && epoch === tokenBindEpoch && auth.currentUser?.uid === user.uid) {
            ensureTokenAndAttach(user);
          }
        }, 8000);
        return;
      }
      if (!unsubscribeCatalog) {
        attachFirestoreListeners();
      }
    });
  };

  const handleOnlineRecovery = () => {
    if (disposed || unsubscribeCatalog || !auth.currentUser) return;
    ensureTokenAndAttach(auth.currentUser);
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('online', handleOnlineRecovery);
  }

  const unsubscribeAuthSync = auth.onAuthStateChanged((user) => {
    if (disposed) return;
    if (!user) {
      activeUid = null;
      retriedAfterTokenRefresh = false;
      tokenBindEpoch += 1;
      clearTokenRetry();
      detachFirestoreListeners();
      emit();
      return;
    }
    if (activeUid !== user.uid || !unsubscribeCatalog) {
      activeUid = user.uid;
      retriedAfterTokenRefresh = false;
      ensureTokenAndAttach(user);
    }
    if (catalogReady && !resetV155Completed) {
      scheduleAdminZeroReset(false);
    }
  });

  if (auth.currentUser) {
    activeUid = auth.currentUser.uid;
    ensureTokenAndAttach(auth.currentUser);
  }

  return () => {
    clearTokenRetry();
    if (typeof window !== 'undefined') {
      window.removeEventListener('online', handleOnlineRecovery);
    }
    disposed = true;
    if (deferredAdminSyncTimer !== undefined) {
      clearTimeout(deferredAdminSyncTimer);
      deferredAdminSyncTimer = undefined;
    }
    detachFirestoreListeners();
    unsubscribeAuthSync();
  };
}

/**
 * Indexed Firestore query helper backed by composite indexes in `firestore.indexes.json`
 * on the canonical `/gifts` collection.
 */
export async function queryUnifiedGiftsIndexed(options: {
  onlyPublished?: boolean;
  giftKind?: UnifiedGiftKind;
  category?: string;
}): Promise<UnifiedGiftConfig[]> {
  const constraints: QueryConstraint[] = [];
  if (options.onlyPublished) {
    constraints.push(where('isActive', '==', true));
  }
  if (options.giftKind) {
    constraints.push(where('giftKind', '==', options.giftKind));
  }
  if (options.category) {
    constraints.push(where('category', '==', options.category));
  }
  constraints.push(orderBy('priority', 'asc'));

  try {
    const snap = await getDocs(query(collection(db, UNIFIED_GIFTS_COLLECTION), ...constraints));
    return snap.docs
      .map((d) => normalizeUnifiedGiftDoc(d.id, d.data() as Record<string, any>, 'gifts'))
      .filter(isGiftAllowedAfterCatalogReset);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, UNIFIED_GIFTS_COLLECTION);
    return [];
  }
}

/** Backward-compatible wrapper around `subscribeToUnifiedGiftCatalog`. */
export function subscribeToAdminGiftCatalog(
  onUpdate: (gifts: Gift[], initialized: boolean) => void,
  onError?: (error: Error) => void
): () => void {
  return subscribeToUnifiedGiftCatalog(
    ({ gifts, initialized }) => onUpdate(gifts.map(unifiedGiftToGift), initialized),
    onError
  );
}

/** Backward-compatible wrapper around `subscribeToUnifiedGiftCatalog`. */
export function subscribeToAdvancedGifts(
  onUpdate: (gifts: AdvancedGiftConfig[]) => void
): () => void {
  return subscribeToUnifiedGiftCatalog(({ gifts }) => onUpdate(gifts));
}

/**
 * Runtime browser / Android WebView format capability checker.
 */
export interface DeviceFormatCapabilities {
  webmVp9: boolean;
  webmVp8: boolean;
  svgaAnimation: boolean;
  mp4H264: boolean;
  movQuickTime: boolean;
  svgAnimation: boolean;
  gifAnimation: boolean;
  isAndroidWebView: boolean;
}

export function detectDeviceGiftCapabilities(): DeviceFormatCapabilities {
  if (typeof document === 'undefined') {
    return {
      webmVp9: true,
      webmVp8: true,
      svgaAnimation: true,
      mp4H264: true,
      movQuickTime: false,
      svgAnimation: true,
      gifAnimation: true,
      isAndroidWebView: false,
    };
  }
  const video = document.createElement('video');
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  const isAndroidWebView = /Android/i.test(ua) && (/; wv\)/i.test(ua) || /Capacitor/i.test(ua));
  return {
    webmVp9: Boolean(
      video.canPlayType('video/webm; codecs="vp9, opus"') || video.canPlayType('video/webm; codecs="vp9"')
    ),
    webmVp8: Boolean(video.canPlayType('video/webm; codecs="vp8"')),
    svgaAnimation: typeof HTMLCanvasElement !== 'undefined',
    mp4H264: Boolean(video.canPlayType('video/mp4; codecs="avc1.42E01E"')),
    movQuickTime: Boolean(video.canPlayType('video/quicktime')),
    svgAnimation: true,
    gifAnimation: true,
    isAndroidWebView,
  };
}

/**
 * Lightweight preloader cache for frequently used published gift animations & thumbnails.
 */
const preloadedAssetUrls = new Set<string>();

export function preloadGiftAnimationAssets(configs: UnifiedGiftConfig[], maxPreload = 14): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const published = configs
    .filter((g) => g.status === 'published')
    .sort((a, b) => (a.priority || 50) - (b.priority || 50))
    .slice(0, maxPreload);

  for (const gift of published) {
    if (
      gift.thumbnailUrl &&
      !isFirestoreGiftAssetUrl(gift.thumbnailUrl) &&
      !preloadedAssetUrls.has(gift.thumbnailUrl)
    ) {
      preloadedAssetUrls.add(gift.thumbnailUrl);
      const thumb = new Image();
      thumb.decoding = 'async';
      thumb.src = gift.thumbnailUrl;
    }
    const url = gift.optimizedFileUrl || gift.animationUrl;
    if (!url || isFirestoreGiftAssetUrl(url) || preloadedAssetUrls.has(url)) continue;
    if (gift.format === 'svg' || gift.format === 'gif') {
      preloadedAssetUrls.add(url);
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
    }
  }
}

/**
 * Resolves the best playable URL for a given UnifiedGiftConfig on the current device.
 */
export function resolvePlayableGiftUrl(config: AdvancedGiftConfig): {
  url: string;
  effectiveFormat: AdvancedGiftFormat;
  usedOptimized: boolean;
} {
  const assetFallbackUrl = config.animationAssetId
    ? toFirestoreGiftAssetUrl(config.animationAssetId)
    : '';

  if (config.optimizedFileUrl && config.conversionStatus === 'completed') {
    const normalizedOpt = normalizeDeployedAssetRuntimeUrl(config.optimizedFileUrl);
    if (normalizedOpt && !isEphemeralPreviewOrigin(normalizedOpt)) {
      const effectiveFormat: AdvancedGiftFormat =
        inferAnimationFormatFromUrl(normalizedOpt) || config.format;
      return {
        url: normalizedOpt,
        effectiveFormat,
        usedOptimized: true,
      };
    }
  }

  const candidateUrl = normalizeDeployedAssetRuntimeUrl(
    config.animationUrl || config.optimizedFileUrl || config.originalFileUrl || assetFallbackUrl || ''
  );
  const rawUrl =
    candidateUrl && !isEphemeralPreviewOrigin(candidateUrl)
      ? candidateUrl
      : assetFallbackUrl || candidateUrl;

  const inferredFormat: AdvancedGiftFormat =
    inferAnimationFormatFromUrl(rawUrl) || config.format;
  return {
    url: rawUrl,
    effectiveFormat: inferredFormat,
    usedOptimized: false,
  };
}

/**
 * Resolves any incoming gift event (from Firestore or WebSocket) against the live Admin catalog
 * so every viewer on Web & Android APK always receives the Admin's saved `advancedConfig`.
 */
export function resolveGiftWithOfficialCatalog(
  incoming: {
    id?: string;
    name?: string;
    icon?: string;
    coins?: number;
    costInCoins?: number;
    gift?: Gift;
  },
  catalogGifts: Gift[]
): Gift {
  const targetId = String(incoming.id || incoming.gift?.id || '').trim();
  const targetName = String(incoming.name || incoming.gift?.name || '').trim().toLowerCase();

  const fromCatalog = catalogGifts.find(
    (g) =>
      (targetId && g.id === targetId) ||
      (targetName && g.name.trim().toLowerCase() === targetName)
  );
  if (fromCatalog?.advancedConfig) {
    return fromCatalog;
  }

  // Preserve Admin-added gift animation config already attached on the incoming WebSocket/event payload
  if (incoming.gift?.advancedConfig) {
    const cfg = incoming.gift.advancedConfig;
    const hasPlayableUrl = Boolean(
      cfg.animationUrl || cfg.optimizedFileUrl || cfg.originalFileUrl || cfg.animationAssetId
    );
    if (hasPlayableUrl) {
      return incoming.gift;
    }
  }

  if (fromCatalog) return fromCatalog;
  if (incoming.gift) return incoming.gift;

  const fallbackCoins = Math.max(1, Number(incoming.costInCoins ?? incoming.coins) || 100);
  return {
    id: targetId || `gift_${Date.now()}`,
    name: String(incoming.name || 'Gift'),
    icon: String(incoming.icon || '🎁'),
    coins: fallbackCoins,
    costInCoins: fallbackCoins,
    animationType: fallbackCoins >= 10_000 ? 'dragon' : fallbackCoins >= 1_000 ? 'crown' : 'sparkle',
    description: '',
  };
}

/**
 * Priority queue helper: inserts a queued gift event sorted by priority desc, then timestamp asc.
 */
export function enqueueByPriority<T extends { id: string; gift: Gift; timestamp: number }>(
  queue: T[],
  incoming: T,
  maxQueueSize = 18
): T[] {
  if (queue.some((item) => item.id === incoming.id)) return queue;
  const next = [...queue, incoming];
  next.sort((a, b) => {
    const pA =
      a.gift.advancedConfig?.priority ??
      a.gift.priority ??
      (a.gift.coins >= 10000 ? 90 : a.gift.coins >= 1000 ? 60 : 20);
    const pB =
      b.gift.advancedConfig?.priority ??
      b.gift.priority ??
      (b.gift.coins >= 10000 ? 90 : b.gift.coins >= 1000 ? 60 : 20);
    if (pB !== pA) return pB - pA;
    return a.timestamp - b.timestamp;
  });
  return next.slice(0, maxQueueSize);
}

/**
 * Strip undefined values recursively before writing to Firestore.
 */
function stripUndefinedDeep<T>(input: T): T {
  if (Array.isArray(input)) {
    return input.map((v) => stripUndefinedDeep(v)) as unknown as T;
  }
  if (input && typeof input === 'object') {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(input as Record<string, any>)) {
      if (v !== undefined) {
        out[k] = stripUndefinedDeep(v);
      }
    }
    return out as T;
  }
  return input;
}

function sanitizeSafeGiftId(rawId: string): string {
  const cleaned = String(rawId || '')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 128);
  return cleaned || `gift_${Date.now().toString(36)}`;
}

/**
 * Constructs a strictly validated, schema-v2 Firestore payload matching `firebase-blueprint.json`
 * (`UnifiedGift`) and `firestore.rules` (`isValidUnifiedGift`) for BOTH static and animated gifts.
 */
export function buildUnifiedGiftFirestorePayload(
  config: UnifiedGiftConfig,
  options?: {
    useActiveStatusLabel?: boolean;
    resolveAbsoluteHttpsUrls?: boolean;
  }
): {
  safeId: string;
  payload: Record<string, any>;
  normalizedClientConfig: UnifiedGiftConfig;
} {
  const safeId = sanitizeSafeGiftId(config.id);
  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const preferAbsoluteHttps = Boolean(options?.resolveAbsoluteHttpsUrls);

  const rawAnimUrl = toFirestorePublicAssetUrl(
    config.optimizedFileUrl || config.animationUrl || config.originalFileUrl || '',
    preferAbsoluteHttps
  );
  const requestedStatic = config.giftKind === 'static';
  const hasPlayableAnim = !requestedStatic && Boolean(rawAnimUrl);
  const giftKind: UnifiedGiftKind = hasPlayableAnim ? 'animated' : 'static';

  const safeCoins = Math.max(1, Math.min(10_000_000, Math.floor(Number(config.coins) || 100)));
  const rawDisplayOrder = Number(config.displayOrder ?? config.priority);
  const safeDisplayOrder = Number.isFinite(rawDisplayOrder)
    ? Math.max(0, Math.min(10_000, Math.round(rawDisplayOrder)))
    : 50;
  const safePriority = Math.max(1, Math.min(100, Math.round(Number(config.priority ?? safeDisplayOrder) || 50)));
  const safeDurationMs = Math.min(
    60_000,
    Math.max(500, Math.round(Number(config.durationMs) || (giftKind === 'animated' ? 10_000 : 4_000)))
  );
  const rawOpacity = Number(config.opacity);
  const safeOpacity = Number.isFinite(rawOpacity)
    ? Math.min(100, Math.max(0, Math.round(rawOpacity)))
    : 92;
  const rawVolume = Number(config.volume);
  const safeVolume = Number.isFinite(rawVolume)
    ? Math.min(100, Math.max(0, Math.round(rawVolume)))
    : 100;
  const safePlaybackSpeed = Math.min(2, Math.max(0.5, Number(config.playbackSpeed ?? 1) || 1));
  const safeScale = Math.min(1.5, Math.max(0.4, Number(config.scale ?? 1) || 1));
  const safeStatus: AdvancedGiftStatus = ['draft', 'processing', 'published', 'disabled'].includes(config.status)
    ? config.status
    : 'published';
  const isActive = safeStatus === 'published';
  const persistedStatus = options?.useActiveStatusLabel
    ? isActive
      ? 'Active'
      : 'Paused'
    : safeStatus;
  const tier = computeGiftTier(safeCoins);

  const safeThumb = toFirestorePublicAssetUrl(
    config.thumbnailUrl || config.previewImageUrl || '',
    preferAbsoluteHttps
  );
  const safeAnimFormat: AdvancedGiftFormat =
    inferAnimationFormatFromUrl(rawAnimUrl) ||
    (['png', 'webm', 'svga', 'mov', 'mp4', 'svg', 'gif'].includes(config.format) ? config.format : 'webm');

  const safeAnimType: GiftAnimationType = VALID_ANIMATION_TYPES.includes(config.animationType as GiftAnimationType)
    ? (config.animationType as GiftAnimationType)
    : safeCoins >= 10_000
    ? 'dragon'
    : safeCoins >= 1_000
    ? 'crown'
    : 'sparkle';

  const safeCategory =
    String(config.category || (giftKind === 'animated' ? 'VIP & Special' : 'Stickers'))
      .trim()
      .slice(0, 64) || 'General';
  const safeName = String(config.name || 'Gift').trim().slice(0, 100) || 'Gift';
  const safeDescription = String(config.description || '').slice(0, 500);
  const safeIcon = sanitizeEmojiIcon(config.icon, giftKind === 'animated' ? '🎬' : '🎁').slice(0, 32);

  const createdTs = timestampToIsoAndMs(config.createdAt || config.createdAtMs, config.createdAtMs || nowMs);
  const createdBy = String(config.createdBy || auth.currentUser?.uid || 'official_admin').slice(0, 128);
  const resolvedOriginalAnimUrl =
    giftKind === 'animated'
      ? toFirestorePublicAssetUrl(config.originalFileUrl || rawAnimUrl, preferAbsoluteHttps)
      : '';
  const resolvedOptimizedAnimUrl =
    giftKind === 'animated'
      ? toFirestorePublicAssetUrl(config.optimizedFileUrl || rawAnimUrl, preferAbsoluteHttps)
      : '';

  const payload = stripUndefinedDeep({
    id: safeId,
    schemaVersion: UNIFIED_GIFT_SCHEMA_VERSION,
    giftKind,
    name: safeName,
    description: safeDescription,
    category: safeCategory,
    coins: safeCoins,
    costInCoins: safeCoins,
    price: safeCoins,
    tier,
    icon: safeIcon,
    thumbnailUrl: safeThumb,
    previewImageUrl: safeThumb,
    iconUrl: safeThumb,
    imageUrl: safeThumb,
    thumbnailAssetId: config.thumbnailAssetId || undefined,
    format: giftKind === 'animated' ? safeAnimFormat : 'static',
    animationFormat: giftKind === 'animated' ? safeAnimFormat : 'static',
    animationType: safeAnimType,
    originalFileUrl: resolvedOriginalAnimUrl,
    optimizedFileUrl: resolvedOptimizedAnimUrl,
    animationUrl: giftKind === 'animated' ? rawAnimUrl : '',
    animationAssetId: giftKind === 'animated' ? config.animationAssetId || undefined : undefined,
    videoUrl:
      giftKind === 'animated' && (safeAnimFormat === 'webm' || safeAnimFormat === 'mp4' || safeAnimFormat === 'mov')
        ? rawAnimUrl
        : undefined,
    webmUrl: giftKind === 'animated' && safeAnimFormat === 'webm' ? rawAnimUrl : undefined,
    svgaUrl: giftKind === 'animated' && safeAnimFormat === 'svga' ? rawAnimUrl : undefined,
    displayMode: ['transparent', 'semi_transparent', 'overlay_background'].includes(config.displayMode)
      ? config.displayMode
      : 'semi_transparent',
    transparencyStatus: ['alpha_verified', 'alpha_limited_gif', 'opaque_no_alpha', 'unknown'].includes(
      config.transparencyStatus
    )
      ? config.transparencyStatus
      : 'unknown',
    opacity: safeOpacity,
    volume: safeVolume,
    durationMs: safeDurationMs,
    loop: Boolean(config.loop),
    playbackSpeed: safePlaybackSpeed,
    position: ['center', 'top', 'bottom', 'fullscreen'].includes(config.position) ? config.position : 'fullscreen',
    scale: safeScale,
    priority: safePriority,
    displayOrder: safeDisplayOrder,
    order: safeDisplayOrder,
    enableParticles: config.enableParticles !== false,
    enableSound: config.enableSound !== false && safeVolume > 0,
    edgeFeather: config.chromaKeyEnabled ? false : Boolean(config.edgeFeather),
    blendMode: config.blendMode === 'screen' || config.blendMode === 'lighten' ? config.blendMode : 'normal',
    chromaKeyEnabled: typeof config.chromaKeyEnabled === 'boolean' ? config.chromaKeyEnabled : undefined,
    chromaKeyAutoDetect:
      typeof config.chromaKeyAutoDetect === 'boolean' ? config.chromaKeyAutoDetect : undefined,
    chromaKeyColor:
      typeof config.chromaKeyColor === 'string' && /^#[0-9a-f]{3,6}$/i.test(config.chromaKeyColor.trim())
        ? config.chromaKeyColor.trim()
        : undefined,
    chromaKeySimilarity: Number.isFinite(Number(config.chromaKeySimilarity))
      ? Math.min(0.65, Math.max(0.05, Number(Number(config.chromaKeySimilarity).toFixed(3))))
      : undefined,
    chromaKeySmoothness: Number.isFinite(Number(config.chromaKeySmoothness))
      ? Math.min(0.35, Math.max(0.01, Number(Number(config.chromaKeySmoothness).toFixed(3))))
      : undefined,
    chromaKeySpill: Number.isFinite(Number(config.chromaKeySpill))
      ? Math.min(1, Math.max(0, Number(Number(config.chromaKeySpill).toFixed(3))))
      : undefined,
    status: persistedStatus,
    isActive,
    show: isActive,
    conversionStatus: ['not_needed', 'pending', 'converting', 'completed', 'failed', 'unsupported'].includes(
      config.conversionStatus
    )
      ? config.conversionStatus
      : 'not_needed',
    conversionMessage: config.conversionMessage ? String(config.conversionMessage).slice(0, 500) : undefined,
    analysis: giftKind === 'animated' && config.analysis ? config.analysis : undefined,
    isTestGift: Boolean(config.isTestGift || safeId === ALPHA_MATE_TEST_GIFT_ID),
    createdAt: createdTs.iso,
    createdAtMs: createdTs.ms,
    updatedAt: nowIso,
    updatedAtMs: nowMs,
    createdBy,
    catalogResetVersion: GIFT_CATALOG_RESET_VERSION,
  });

  const normalizedClientConfig: UnifiedGiftConfig = {
    ...normalizeUnifiedGiftDoc(safeId, payload, 'gifts'),
    needsSchemaSync: false,
    sourceCollection: 'gifts',
  };

  return { safeId, payload, normalizedClientConfig };
}

/**
 * Writes a gift (static OR animated) exclusively into the single canonical `/gifts/{id}` collection
 * using the unified v2 schema, and removes any legacy `/advancedGifts/{id}` duplicate if present.
 */
export async function saveUnifiedGiftToFirestore(config: UnifiedGiftConfig): Promise<UnifiedGiftConfig> {
  const { safeId, payload, normalizedClientConfig } = buildUnifiedGiftFirestorePayload(config);

  try {
    await setDoc(doc(db, UNIFIED_GIFTS_COLLECTION, safeId), payload, { merge: false });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${UNIFIED_GIFTS_COLLECTION}/${safeId}`);
  }

  // Clean up any deprecated `/advancedGifts/{id}` duplicate so `/gifts` remains the single source of truth
  try {
    await deleteDoc(doc(db, LEGACY_ADVANCED_GIFTS_COLLECTION, safeId));
  } catch {
    // Ignore when legacy doc does not exist
  }

  return normalizedClientConfig;
}

/** Backward-compatible alias for saving to the unified `/gifts` collection. */
export async function saveAdvancedGiftToFirestore(config: AdvancedGiftConfig): Promise<void> {
  await saveUnifiedGiftToFirestore(config);
}

/**
 * Deletes a gift from `/gifts/{id}` (and cleans up any deprecated `/advancedGifts/{id}` copy).
 */
export async function deleteUnifiedGiftFromFirestore(giftId: string): Promise<void> {
  const safeId = sanitizeSafeGiftId(giftId);
  const errors: unknown[] = [];

  try {
    await deleteDoc(doc(db, UNIFIED_GIFTS_COLLECTION, safeId));
  } catch (error: any) {
    if (error?.code !== 'not-found') errors.push(error);
  }

  try {
    await deleteDoc(doc(db, LEGACY_ADVANCED_GIFTS_COLLECTION, safeId));
  } catch (error: any) {
    if (error?.code !== 'not-found') errors.push(error);
  }

  if (errors.length === 2) {
    handleFirestoreError(errors[0], OperationType.DELETE, `${UNIFIED_GIFTS_COLLECTION}/${safeId}`);
  }
}

/** Backward-compatible alias for deleting from the unified `/gifts` collection. */
export const deleteAdvancedGiftFromFirestore = deleteUnifiedGiftFromFirestore;

/**
 * One-click Admin migration & schema indexing utility:
 * Upgrades all legacy `/advancedGifts` documents and pre-v2 `/gifts` documents into the single
 * canonical schema-v2 `/gifts/{id}` collection with all indexed fields populated, removes legacy
 * duplicates from `/advancedGifts`, and updates `gift_catalog_meta/default_seed`.
 */
export async function migrateLegacyGiftsToUnifiedCatalog(
  items: UnifiedGiftConfig[]
): Promise<{
  migratedCount: number;
  normalizedCount: number;
  cleanedLegacyCount: number;
}> {
  const targets = items.filter((item) => item.needsSchemaSync);
  if (targets.length === 0) {
    return { migratedCount: 0, normalizedCount: 0, cleanedLegacyCount: 0 };
  }

  let migratedCount = 0;
  let normalizedCount = 0;
  let cleanedLegacyCount = 0;

  // Firestore writeBatch supports up to 500 ops; keep chunks <= 150 gifts (max 300 ops/batch)
  const CHUNK_SIZE = 150;
  for (let i = 0; i < targets.length; i += CHUNK_SIZE) {
    const chunk = targets.slice(i, i + CHUNK_SIZE);
    const batch = writeBatch(db);

    for (const item of chunk) {
      const { safeId, payload } = buildUnifiedGiftFirestorePayload(item);
      batch.set(doc(db, UNIFIED_GIFTS_COLLECTION, safeId), payload, { merge: false });
      if (item.sourceCollection === 'advancedGifts') {
        batch.delete(doc(db, LEGACY_ADVANCED_GIFTS_COLLECTION, safeId));
        migratedCount += 1;
        cleanedLegacyCount += 1;
      } else {
        normalizedCount += 1;
      }
    }

    if (i + CHUNK_SIZE >= targets.length) {
      batch.set(
        doc(db, 'gift_catalog_meta', 'default_seed'),
        {
          initialized: true,
          schemaVersion: UNIFIED_GIFT_SCHEMA_VERSION,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    }

    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, UNIFIED_GIFTS_COLLECTION);
    }
  }

  return { migratedCount, normalizedCount, cleanedLegacyCount };
}

async function getBearerHeaders(): Promise<Record<string, string>> {
  const token = await auth.currentUser?.getIdToken().catch(() => null);
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function uploadAdminGiftFile(
  file: File,
  uploadKind: 'animation' | 'thumbnail' = 'animation'
): Promise<{
  success: boolean;
  fileUrl?: string;
  originalFileUrl?: string;
  format?: AdvancedGiftFormat;
  fileSizeBytes?: number;
  analysis?: GiftMediaAnalysis;
  error?: string;
}> {
  const apiBase = resolveGiftBackendBase();
  const authHeaders = await getBearerHeaders();
  const res = await fetch(`${apiBase}/api/admin/gifts/upload`, {
    method: 'POST',
    headers: {
      ...authHeaders,
      'Content-Type': file.type || 'application/octet-stream',
      'X-File-Name': encodeURIComponent(file.name),
      'X-Upload-Kind': uploadKind,
    },
    body: file,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.success) {
    return { success: false, error: data?.error || `Upload failed (${res.status})` };
  }
  return {
    ...data,
    fileUrl: data.fileUrl ? resolveUploadedMediaRuntimeUrl(data.fileUrl) : undefined,
    originalFileUrl: data.originalFileUrl ? resolveUploadedMediaRuntimeUrl(data.originalFileUrl) : undefined,
  };
}

export async function probeAdminLocalGiftFile(fileUrl: string): Promise<{
  success: boolean;
  format?: AdvancedGiftFormat;
  analysis?: GiftMediaAnalysis;
  error?: string;
}> {
  const apiBase = resolveGiftBackendBase();
  const authHeaders = await getBearerHeaders();
  const res = await fetch(`${apiBase}/api/admin/gifts/probe-local`, {
    method: 'POST',
    headers: {
      ...authHeaders,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ fileUrl }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.success) {
    return { success: false, error: data?.error || `Probe failed (${res.status})` };
  }
  return data;
}

export async function convertAdminGiftToWebm(sourceFileUrl: string): Promise<{
  success: boolean;
  originalFileUrl?: string;
  optimizedFileUrl?: string;
  preservedAlpha?: boolean;
  conversionStatus?: 'completed' | 'failed';
  analysis?: GiftMediaAnalysis;
  warnings?: string[];
  error?: string;
}> {
  const apiBase = resolveGiftBackendBase();
  const authHeaders = await getBearerHeaders();
  const res = await fetch(`${apiBase}/api/admin/gifts/convert`, {
    method: 'POST',
    headers: {
      ...authHeaders,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ sourceFileUrl }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.success) {
    return { success: false, conversionStatus: 'failed', error: data?.error || `Conversion failed (${res.status})` };
  }
  return {
    ...data,
    originalFileUrl: data.originalFileUrl ? resolveUploadedMediaRuntimeUrl(data.originalFileUrl) : undefined,
    optimizedFileUrl: data.optimizedFileUrl ? resolveUploadedMediaRuntimeUrl(data.optimizedFileUrl) : undefined,
  };
}

export async function validateGiftSendOnServer(params: {
  giftId: string;
  unitCoins: number;
  quantity: number;
  roomType: 'live' | 'party';
  roomId: string;
  recipientId: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    const apiBase = resolveGiftBackendBase();
    const authHeaders = await getBearerHeaders();
    if (!authHeaders.Authorization) return { success: true };
    const res = await fetch(`${apiBase}/api/gifts/validate-send`, {
      method: 'POST',
      headers: {
        ...authHeaders,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.success) {
      return { success: false, error: data?.error || 'Gift validation rejected by server.' };
    }
    return { success: true };
  } catch {
    // Allow graceful Firestore transaction validation when backend is unreachable
    return { success: true };
  }
}
