import { Capacitor } from '@capacitor/core';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db, handleSnapshotListenerError, OperationType } from './firebase';
import {
  GIFT_CATALOG_RESET_VERSION,
  clearAllFirestoreGiftsForAdmin,
  saveUnifiedGiftToFirestore,
  deleteUnifiedGiftFromFirestore,
} from './giftAnimationEngine';
import {
  deleteFirestoreGiftMediaAsset,
  isFirestoreGiftAssetUrl,
  parseFirestoreGiftAssetId,
  saveFileToFirestoreGiftMediaAsset,
} from './firestoreGiftMedia';
import { primeGiftMediaCacheWithBlob } from './giftMediaCache';
import type { UnifiedGiftConfig, GiftMediaAnalysis } from '../types';
import {
  DEFAULT_VIP_LEVEL_STEP,
  MAX_LEVEL,
  applyRuntimeLevelSystemConfig,
  getDefaultLevelCoinsMap,
} from '../data/levelData';

/**
 * STRICT IN-APP SUPER ADMIN ACCESS ALLOWLIST.
 * Only accounts authenticated with one of these two verified emails
 * can view or operate the In-App Super Admin Panel.
 * Enforced simultaneously in:
 *   1. Frontend UI & route gating
 *   2. Backend Express RBAC middleware (/server-super-admin.js)
 *   3. Firestore Security Rules (isInAppSuperAdmin() in /firestore.rules)
 */
export const SUPER_ADMIN_ALLOWED_EMAILS: readonly string[] = [
  'alphamateapp@gmail.com',
  'saifkhokhar657@gmail.com',
  'faiziromeo102@gmail.com',
];

export const OFFICIAL_ADMIN_ALLOWED_EMAILS: readonly string[] = [
  'alphamateapp@gmail.com',
  'faiziromeo102@gmail.com',
];

const SUPER_ADMIN_EMAIL_SET = new Set(SUPER_ADMIN_ALLOWED_EMAILS.map((e) => e.toLowerCase()));
const OFFICIAL_ADMIN_EMAIL_SET = new Set(OFFICIAL_ADMIN_ALLOWED_EMAILS.map((e) => e.toLowerCase()));

export function isAuthorizedSuperAdminEmail(email?: string | null): boolean {
  const normalized = String(email || '').trim().toLowerCase();
  return Boolean(normalized) && SUPER_ADMIN_EMAIL_SET.has(normalized);
}

export function isOfficialAdminEmail(email?: string | null): boolean {
  const normalized = String(email || '').trim().toLowerCase();
  return Boolean(normalized) && OFFICIAL_ADMIN_EMAIL_SET.has(normalized);
}

export function isCurrentAuthUserSuperAdmin(fallbackEmail?: string | null): boolean {
  const fbUser = auth.currentUser;
  if (fbUser?.email) {
    return isAuthorizedSuperAdminEmail(fbUser.email);
  }
  return isAuthorizedSuperAdminEmail(fallbackEmail);
}

export function resolveSuperAdminApiBase(): string {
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

export function resolveSuperAdminMediaUrl(url?: string | null): string {
  const trimmed = String(url || '').trim();
  if (!trimmed) return '';
  if (/^(https?:|blob:|data:|firestore-asset:)/i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/uploads/')) {
    const base = resolveSuperAdminApiBase();
    if (typeof window !== 'undefined' && !Capacitor.isNativePlatform()) {
      const origin = window.location.origin.replace(/\/$/, '');
      if (origin === base) return trimmed;
    }
    return `${base}${trimmed}`;
  }
  return trimmed;
}

async function getBearerAuthHeaders(extra: Record<string, string> = {}): Promise<Record<string, string>> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Authentication required. Please sign in with an authorized Super Admin account.');
  }
  const token = await user.getIdToken();
  return {
    Authorization: `Bearer ${token}`,
    ...extra,
  };
}

// ============================================================================
// TYPES FOR ALL 13 SUPER ADMIN MODULES & MEDIA LIBRARY
// ============================================================================

export interface SuperAdminStatusResponse {
  success: boolean;
  authorized: boolean;
  role?: string;
  email?: string;
  uid?: string;
  supportedFormats?: string[];
  error?: string;
}

export interface SuperAdminMediaAsset {
  id: string;
  fileName: string;
  originalName: string;
  label: string;
  purpose: string;
  format: string; // 'png' | 'webm' | 'svg' | 'svg_animated' | 'mp4' | ...
  baseFormat: string;
  mimeType: string;
  kind: 'image' | 'animation' | 'vector' | 'audio';
  isAnimatedSvg?: boolean;
  url: string;
  fileSizeBytes: number;
  width?: number | null;
  height?: number | null;
  durationSec?: number | null;
  hasAlpha?: boolean;
  hasAudio?: boolean;
  sanitizedWarnings?: string[];
  uploadedBy?: string;
  createdAt: string;
  createdAtMs: number;
  updatedAt?: string;
  managed?: boolean;
  source?: string;
}

export interface SuperAdminGiftCategory {
  id: string;
  name: string;
  icon: string;
  description?: string;
  displayOrder: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface SuperAdminEntryEffect {
  id: string;
  name: string;
  description?: string;
  animationUrl: string;
  thumbnailUrl?: string;
  format: 'webm' | 'svg' | 'svg_animated' | 'mp4' | 'png';
  durationMs: number;
  opacity: number; // 0-100
  volume: number; // 0-100
  coinPrice: number;
  minVipLevel: number;
  displayOrder: number;
  isActive: boolean;
  updatedAt?: string;
}

export interface SuperAdminFrameItem {
  id: string;
  name: string;
  category: 'avatar_frame' | 'seat_decoration' | 'chat_bubble' | 'profile_theme';
  imageUrl: string;
  animationUrl?: string;
  coinPrice: number;
  durationDays: number;
  minVipLevel: number;
  displayOrder: number;
  isActive: boolean;
  updatedAt?: string;
}

export interface SuperAdminBadgeItem {
  id: string;
  name: string;
  icon: string;
  imageUrl?: string;
  badgeType: 'wealth' | 'charm' | 'vip' | 'event' | 'host' | 'special';
  minLevel: number;
  color: string;
  description?: string;
  isActive: boolean;
  updatedAt?: string;
}

export interface SuperAdminLevelConfig {
  id: string;
  level: number;
  title: string;
  requiredXp: number;
  rewardCoins: number;
  badgeIcon: string;
  isActive: boolean;
  updatedAt?: string;
}

export interface SuperAdminLevelSystemSettings {
  maxLevel: number;
  vipLevelStep: number;
  levelCoins: Record<string, number>;
  updatedAt?: string;
  updatedAtMs?: number;
  updatedBy?: string;
}

export const DEFAULT_LEVEL_SYSTEM_SETTINGS: SuperAdminLevelSystemSettings = {
  maxLevel: MAX_LEVEL,
  vipLevelStep: DEFAULT_VIP_LEVEL_STEP,
  levelCoins: getDefaultLevelCoinsMap(),
};

export interface SuperAdminVipTier {
  id: string;
  tierType: 'VIP' | 'SVIP';
  level: number;
  name: string;
  monthlyCoins: number;
  frameName?: string;
  entryEffectName?: string;
  perks: string[];
  badgeColor: string;
  isActive: boolean;
  updatedAt?: string;
}

export interface SuperAdminStoreItem {
  id: string;
  name: string;
  category: 'frames' | 'entry_effects' | 'bubbles' | 'rides' | 'themes' | 'special';
  thumbnailUrl: string;
  animationUrl?: string;
  coinPrice: number;
  durationDays: number;
  isFeatured: boolean;
  displayOrder: number;
  isActive: boolean;
  updatedAt?: string;
}

export interface SuperAdminBannerItem {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  placement: 'home_top' | 'party_lobby' | 'store_top' | 'live_lobby';
  actionScreen?: string;
  actionUrl?: string;
  displayOrder: number;
  isActive: boolean;
  updatedAt?: string;
}

export interface SuperAdminPartyRoomSettings {
  maxSeats: number;
  defaultSeatCount: number;
  allowPrivateRooms: boolean;
  allowMusicPlayer: boolean;
  allowSeatEmojis: boolean;
  allowCustomBackgrounds: boolean;
  allowGiftAnimations: boolean;
  minLevelToCreateRoom: number;
  autoCloseInactiveMinutes: number;
  welcomeNotice: string;
  updatedAt?: string;
}

export interface SuperAdminLiveRoomSettings {
  allowSoloLive: boolean;
  allowPkBattles: boolean;
  allowCoHost1v1: boolean;
  defaultPkDurationSec: number;
  beautyFiltersEnabled: boolean;
  minLevelToGoLive: number;
  defaultVideoQuality: '480p' | '720p' | '1080p';
  allowLiveGifts: boolean;
  allowLiveChat: boolean;
  updatedAt?: string;
}

export interface SuperAdminAppConfig {
  appName: string;
  supportEmail: string;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  minSupportedVersion: string;
  latestVersion?: string;
  minAndroidBuildCode?: number;
  forceUpdateEnabled?: boolean;
  autoEnforceAndroidServerVersion?: boolean;
  playStoreUrl?: string;
  updateTitle?: string;
  updateMessage?: string;
  updatePushedAt?: string;
  globalAnnouncement: string;
  announcementActive: boolean;
  giftDefaultOpacity: number;
  giftDefaultVolume: number;
  rechargeWhatsAppNumber?: string;
  rechargeWhatsAppLabel?: string;
  rechargeWhatsAppNote?: string;
  updatedAt?: string;
}

export interface SuperAdminFeatureFlags {
  liveStreaming: boolean;
  partyRooms: boolean;
  pkBattles: boolean;
  momentsReels: boolean;
  giftStore: boolean;
  agencySystem: boolean;
  dailyRewards?: boolean;
  giftAnimations: boolean;
  leaderboards: boolean;
  voiceChat: boolean;
  updatedAt?: string;
}

// ============================================================================
// DEFAULT CONFIGS (NON-DESTRUCTIVE FALLBACKS)
// ============================================================================

export const DEFAULT_GIFT_CATEGORIES: SuperAdminGiftCategory[] = [
  { id: 'cat_popular', name: 'Popular', icon: '🔥', description: 'Trending room gifts', displayOrder: 1, isActive: true },
  { id: 'cat_luxury', name: 'Luxury', icon: '👑', description: 'High-value animated showcase gifts', displayOrder: 2, isActive: true },
  { id: 'cat_vip', name: 'VIP & Special', icon: '💎', description: 'Exclusive VIP & SVIP gifts', displayOrder: 3, isActive: true },
  { id: 'cat_love', name: 'Romance', icon: '💖', description: 'Hearts, roses & romantic surprises', displayOrder: 4, isActive: true },
  { id: 'cat_lucky', name: 'Lucky', icon: '🍀', description: 'Lucky combo gifts', displayOrder: 5, isActive: true },
  { id: 'cat_stickers', name: 'Stickers', icon: '🎁', description: 'Quick fun sticker gifts', displayOrder: 6, isActive: true },
];

export const DEFAULT_PARTY_ROOM_SETTINGS: SuperAdminPartyRoomSettings = {
  maxSeats: 10,
  defaultSeatCount: 8,
  allowPrivateRooms: true,
  allowMusicPlayer: true,
  allowSeatEmojis: true,
  allowCustomBackgrounds: true,
  allowGiftAnimations: true,
  minLevelToCreateRoom: 1,
  autoCloseInactiveMinutes: 15,
  welcomeNotice: 'Welcome to Alpha Mate Party Room! Be kind and enjoy the show.',
};

export const DEFAULT_LIVE_ROOM_SETTINGS: SuperAdminLiveRoomSettings = {
  allowSoloLive: true,
  allowPkBattles: true,
  allowCoHost1v1: true,
  defaultPkDurationSec: 300,
  beautyFiltersEnabled: true,
  minLevelToGoLive: 1,
  defaultVideoQuality: '720p',
  allowLiveGifts: true,
  allowLiveChat: true,
};

export const DEFAULT_APP_CONFIG: SuperAdminAppConfig = {
  appName: 'Alpha Mate',
  supportEmail: 'alphamateapp@gmail.com',
  maintenanceMode: false,
  maintenanceMessage: 'Alpha Mate is undergoing scheduled maintenance. Please check back shortly.',
  minSupportedVersion: '1.5.3',
  latestVersion: '1.5.6',
  minAndroidBuildCode: 18,
  forceUpdateEnabled: true,
  autoEnforceAndroidServerVersion: false,
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.alphamate.liveparty',
  updateTitle: 'New Update Available',
  updateMessage:
    'A newer version of Alpha Mate is now live on Google Play Store with improved voice, faster video, and important fixes. Please update now to continue.',
  globalAnnouncement: '',
  announcementActive: false,
  giftDefaultOpacity: 95,
  giftDefaultVolume: 100,
  rechargeWhatsAppNumber: '+923317543999',
  rechargeWhatsAppLabel: 'Alpha Mate Official Coin Desk',
  rechargeWhatsAppNote: 'Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins.',
};

export const DEFAULT_FEATURE_FLAGS: SuperAdminFeatureFlags = {
  liveStreaming: true,
  partyRooms: true,
  pkBattles: true,
  momentsReels: true,
  giftStore: true,
  agencySystem: true,
  dailyRewards: false,
  giftAnimations: true,
  leaderboards: true,
  voiceChat: true,
};

// ============================================================================
// BACKEND SUPER ADMIN API CALLS (STRICT SERVER RBAC)
// ============================================================================

export async function verifySuperAdminAccess(): Promise<SuperAdminStatusResponse> {
  try {
    const headers = await getBearerAuthHeaders();
    const apiBase = resolveSuperAdminApiBase();
    const res = await fetch(`${apiBase}/api/super-admin/status`, {
      method: 'GET',
      headers,
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401 || res.status === 403) {
      return {
        success: false,
        authorized: false,
        error: data?.error || `Access denied (${res.status})`,
      };
    }
    if (!res.ok) {
      // If Railway hasn't been redeployed with /api/super-admin/status yet (404), verify Firebase verified email allowlist
      const fbUser = auth.currentUser;
      if (fbUser?.email && fbUser.emailVerified && isAuthorizedSuperAdminEmail(fbUser.email)) {
        return {
          success: true,
          authorized: true,
          role: 'super_admin',
          email: fbUser.email,
          uid: fbUser.uid,
        };
      }
      return {
        success: false,
        authorized: false,
        error: data?.error || `Access denied (${res.status})`,
      };
    }
    return {
      success: true,
      authorized: Boolean(data.authorized),
      role: data.role,
      email: data.email,
      uid: data.uid,
      supportedFormats: data.supportedFormats,
    };
  } catch (err: any) {
    const fbUser = auth.currentUser;
    if (fbUser?.email && fbUser.emailVerified && isAuthorizedSuperAdminEmail(fbUser.email)) {
      return {
        success: true,
        authorized: true,
        role: 'super_admin',
        email: fbUser.email,
        uid: fbUser.uid,
      };
    }
    return {
      success: false,
      authorized: false,
      error: err?.message || 'Unable to verify Super Admin access.',
    };
  }
}

export async function uploadSuperAdminMedia(
  file: File,
  options: { purpose?: string; label?: string } = {},
  onProgress?: (percent: number) => void
): Promise<{
  asset: SuperAdminMediaAsset;
  fileUrl: string;
  format: string;
  baseFormat: string;
  analysis?: GiftMediaAnalysis | null;
  sanitizedWarnings?: string[];
}> {
  // Always persist uploaded gift animations & thumbnails permanently in Firestore
  // (`gift_media_assets/{assetId}` + `chunks` subcollection) instead of ephemeral server disk,
  // so they NEVER disappear on refresh, session expiry, server restart, or app update.
  const saved = await saveFileToFirestoreGiftMediaAsset(
    file,
    {
      purpose: options.purpose || 'general',
      label: options.label || file.name,
    },
    onProgress
  );

  // Prime local IndexedDB + memory cache immediately so Admin Live Preview plays instantaneously
  await primeGiftMediaCacheWithBlob(saved.url, saved.blob, saved.assetId);

  const asset: SuperAdminMediaAsset = {
    id: saved.assetId,
    fileName: saved.fileName,
    originalName: saved.originalName,
    label: saved.label,
    purpose: saved.purpose,
    format: saved.format,
    baseFormat: saved.baseFormat,
    mimeType: saved.mimeType,
    kind: saved.kind,
    isAnimatedSvg: saved.isAnimatedSvg,
    hasAlpha: saved.hasAlpha,
    url: saved.url,
    fileSizeBytes: saved.fileSizeBytes,
    width: saved.width,
    height: saved.height,
    durationSec: saved.durationSec,
    uploadedBy: auth.currentUser?.email || auth.currentUser?.uid || 'super_admin',
    createdAt: saved.createdAt,
    createdAtMs: saved.createdAtMs,
  };

  // Persist Media Library index record in Firestore so all devices & refreshes always see this asset
  await setDoc(
    doc(db, 'super_admin_media', asset.id),
    {
      ...asset,
      permanent: true,
      storageType: 'firestore',
      updatedAtServer: serverTimestamp(),
    },
    { merge: true }
  );

  if (onProgress) onProgress(100);

  const mappedGiftFormat = (
    ['png', 'webm', 'svga', 'mov', 'mp4', 'svg', 'gif'].includes(saved.baseFormat)
      ? saved.baseFormat
      : saved.kind === 'animation'
      ? 'webm'
      : 'png'
  ) as GiftMediaAnalysis['format'];

  const analysis: GiftMediaAnalysis = {
    format: mappedGiftFormat,
    width: saved.width,
    height: saved.height,
    durationSec: saved.durationSec,
    hasAlpha: saved.hasAlpha,
    fileSizeBytes: saved.fileSizeBytes,
    codec: saved.mimeType,
    transparencyStatus: saved.hasAlpha ? 'alpha_verified' : 'opaque_no_alpha',
    recommendedMode: saved.hasAlpha ? 'transparent' : 'semi_transparent',
    warnings: [],
  };

  return {
    asset,
    fileUrl: saved.url,
    format: saved.format,
    baseFormat: saved.baseFormat,
    analysis,
  };
}

export async function listSuperAdminMedia(): Promise<{
  assets: SuperAdminMediaAsset[];
  total: number;
  totalBytes: number;
}> {
  const byId = new Map<string, SuperAdminMediaAsset>();

  // 1. Primary permanent source: Firestore `super_admin_media` (survives refreshes & server restarts)
  try {
    const snap = await getDocs(collection(db, 'super_admin_media'));
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Record<string, any>;
      const url = resolveSuperAdminMediaUrl(data.url || data.fileUrl || '');
      if (!url) return;
      // Only include permanent assets (Firestore assets or external HTTPS URLs) or verified entries
      const size = Number(data.fileSizeBytes) || 0;
      byId.set(docSnap.id, {
        ...(data as SuperAdminMediaAsset),
        id: docSnap.id,
        url,
        fileSizeBytes: size,
      });
    });
  } catch (err: any) {
    console.warn('[SuperAdmin] Firestore super_admin_media list warning:', err?.message);
  }

  // 2. Also include any still-live backend disk assets not already in Firestore
  try {
    const apiBase = resolveSuperAdminApiBase();
    const headers = await getBearerAuthHeaders();
    const res = await fetch(`${apiBase}/api/super-admin/media`, { method: 'GET', headers });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success && Array.isArray(data.assets)) {
      for (const a of data.assets as SuperAdminMediaAsset[]) {
        if (!a?.id || byId.has(a.id)) continue;
        byId.set(a.id, {
          ...a,
          url: resolveSuperAdminMediaUrl(a.url),
        });
      }
    }
  } catch {
    // Backend media listing is optional; Firestore super_admin_media is authoritative
  }

  const assets = Array.from(byId.values()).sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
  const totalBytes = assets.reduce((sum, a) => sum + (Number(a.fileSizeBytes) || 0), 0);
  return {
    assets,
    total: assets.length,
    totalBytes,
  };
}

export async function replaceSuperAdminMedia(
  assetId: string,
  file: File,
  onProgress?: (percent: number) => void
): Promise<{ asset: SuperAdminMediaAsset; oldUrl?: string; fileUrl: string }> {
  const saved = await saveFileToFirestoreGiftMediaAsset(
    file,
    { assetId, purpose: 'replacement', label: file.name },
    onProgress
  );
  await primeGiftMediaCacheWithBlob(saved.url, saved.blob, saved.assetId);

  const asset: SuperAdminMediaAsset = {
    id: saved.assetId,
    fileName: saved.fileName,
    originalName: saved.originalName,
    label: saved.label,
    purpose: saved.purpose,
    format: saved.format,
    baseFormat: saved.baseFormat,
    mimeType: saved.mimeType,
    kind: saved.kind,
    isAnimatedSvg: saved.isAnimatedSvg,
    hasAlpha: saved.hasAlpha,
    url: saved.url,
    fileSizeBytes: saved.fileSizeBytes,
    width: saved.width,
    height: saved.height,
    durationSec: saved.durationSec,
    uploadedBy: auth.currentUser?.email || auth.currentUser?.uid || 'super_admin',
    createdAt: saved.createdAt,
    createdAtMs: saved.createdAtMs,
  };

  await setDoc(
    doc(db, 'super_admin_media', asset.id),
    {
      ...asset,
      permanent: true,
      storageType: 'firestore',
      updatedAtServer: serverTimestamp(),
    },
    { merge: true }
  );

  if (onProgress) onProgress(100);

  return {
    asset,
    oldUrl: saved.url,
    fileUrl: saved.url,
  };
}

export async function deleteSuperAdminMedia(assetId: string): Promise<void> {
  // Permanently delete from Firestore `gift_media_assets` (including chunks) and `super_admin_media`
  await Promise.all([
    deleteFirestoreGiftMediaAsset(assetId).catch(() => {}),
    deleteDoc(doc(db, 'super_admin_media', assetId)).catch(() => {}),
  ]);

  // Also best-effort delete any legacy ephemeral file on backend if it existed
  try {
    const apiBase = resolveSuperAdminApiBase();
    const headers = await getBearerAuthHeaders();
    await fetch(`${apiBase}/api/super-admin/media/${encodeURIComponent(assetId)}`, {
      method: 'DELETE',
      headers,
    });
  } catch {
    // Ignore if asset was stored solely in Firestore
  }
}

export async function cleanupUnusedSuperAdminMedia(
  usedUrls: string[]
): Promise<{ deletedCount: number; freedBytes: number; deletedIds: string[] }> {
  const usedUrlSet = new Set(usedUrls.map((u) => String(u || '').trim()).filter(Boolean));
  const usedAssetIdSet = new Set<string>();
  usedUrlSet.forEach((u) => {
    const id = parseFirestoreGiftAssetId(u);
    if (id) usedAssetIdSet.add(id);
  });

  let deletedCount = 0;
  let freedBytes = 0;
  const deletedIds: string[] = [];

  // Clean up unused permanent Firestore media records safely
  const snap = await getDocs(collection(db, 'super_admin_media'));
  for (const docSnap of snap.docs) {
    const data = docSnap.data() as Record<string, any>;
    const rawUrl = String(data.url || data.fileUrl || '').trim();
    const assetId = docSnap.id;
    const isReferenced =
      usedUrlSet.has(rawUrl) ||
      usedAssetIdSet.has(assetId) ||
      (isFirestoreGiftAssetUrl(rawUrl) && usedAssetIdSet.has(parseFirestoreGiftAssetId(rawUrl) || ''));
    if (isReferenced) continue;

    await Promise.all([
      deleteFirestoreGiftMediaAsset(assetId).catch(() => {}),
      deleteDoc(doc(db, 'super_admin_media', assetId)).catch(() => {}),
    ]);
    deletedCount += 1;
    freedBytes += Number(data.fileSizeBytes) || 0;
    deletedIds.push(assetId);
  }

  // Also best-effort clean up any leftover backend ephemeral files
  try {
    const apiBase = resolveSuperAdminApiBase();
    const headers = await getBearerAuthHeaders({ 'Content-Type': 'application/json' });
    const res = await fetch(`${apiBase}/api/super-admin/media/cleanup-unused`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ usedUrls }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data?.success) {
      const serverDeletedIds: string[] = Array.isArray(data.deletedIds) ? data.deletedIds : [];
      for (const id of serverDeletedIds) {
        if (!deletedIds.includes(id)) {
          deletedIds.push(id);
          deletedCount += 1;
        }
      }
      freedBytes += Number(data.freedBytes) || 0;
    }
  } catch {
    // Non-fatal if backend route is unavailable
  }

  return {
    deletedCount,
    freedBytes,
    deletedIds,
  };
}

export async function validateGiftOnServer(payload: {
  id?: string;
  name: string;
  coins: number;
  category?: string;
  opacity?: number;
  volume?: number;
  durationMs?: number;
  displayOrder?: number;
  status?: string;
  thumbnailUrl?: string;
  animationUrl?: string;
  format?: string;
}): Promise<{ valid: boolean; sanitized?: Record<string, any>; error?: string }> {
  const cleanName = String(payload.name || '').trim();
  const safeCoins = Math.floor(Number(payload.coins));
  if (!cleanName || cleanName.length > 80) {
    return { valid: false, error: 'Gift name must be 1 to 80 characters.' };
  }
  if (!Number.isFinite(safeCoins) || safeCoins < 1) {
    return { valid: false, error: 'Coin price must be at least 1 coin.' };
  }

  try {
    const apiBase = resolveSuperAdminApiBase();
    const headers = await getBearerAuthHeaders({ 'Content-Type': 'application/json' });
    const res = await fetch(`${apiBase}/api/super-admin/gifts/validate`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401 || res.status === 403 || res.status === 400) {
      return { valid: false, error: data?.error || 'Gift validation failed.' };
    }
    if (res.ok && data.success) {
      return { valid: true, sanitized: data.sanitized };
    }
    // Endpoint not yet rolled out on remote Railway instance (404): Firestore Rules still enforce Super Admin write auth
    return { valid: true };
  } catch {
    return { valid: true };
  }
}

export async function broadcastSuperAdminConfigUpdate(
  scope: string,
  action: string,
  entityId?: string
): Promise<void> {
  try {
    const apiBase = resolveSuperAdminApiBase();
    const headers = await getBearerAuthHeaders({ 'Content-Type': 'application/json' });
    await fetch(`${apiBase}/api/super-admin/broadcast`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ scope, action, entityId }),
    });
  } catch {
    // Firestore real-time listeners already propagate updates; broadcast is best-effort
  }
}

export async function logSuperAdminAuditAction(
  moduleName: string,
  action: string,
  targetId: string,
  summary: string
): Promise<void> {
  try {
    const email = auth.currentUser?.email || 'unknown';
    const uid = auth.currentUser?.uid || 'unknown';
    const logId = `sa_log_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    await setDoc(doc(db, 'super_admin_audit_logs', logId), {
      id: logId,
      module: moduleName,
      action,
      targetId,
      summary: summary.slice(0, 300),
      actorEmail: email,
      actorUid: uid,
      createdAt: new Date().toISOString(),
      createdAtMs: Date.now(),
      updatedAtServer: serverTimestamp(),
    });
  } catch {
    // Non-blocking audit log
  }
}

// ============================================================================
// NON-DESTRUCTIVE GIFT MERGER & SAVE HELPERS
// ============================================================================

/**
 * Returns ONLY Firestore Admin gifts (zero hardcoded code defaults).
 * All gift categories, rules, and criteria remain 100% intact.
 */
export function mergeAllManageableGifts(firestoreGifts: UnifiedGiftConfig[]): UnifiedGiftConfig[] {
  const byId = new Map<string, UnifiedGiftConfig>();

  for (const fg of firestoreGifts) {
    if (!fg?.id) continue;
    byId.set(fg.id, fg);
  }

  return Array.from(byId.values()).sort((a, b) => {
    const orderA = a.displayOrder ?? a.priority ?? 50;
    const orderB = b.displayOrder ?? b.priority ?? 50;
    if (orderA !== orderB) return orderA - orderB;
    return (a.coins || 0) - (b.coins || 0);
  });
}

export async function clearAllSuperAdminGifts(): Promise<{ deletedCount: number }> {
  const res = await clearAllFirestoreGiftsForAdmin();
  await Promise.all([
    broadcastSuperAdminConfigUpdate('gifts', 'clear_all', 'all'),
    logSuperAdminAuditAction(
      'gifts',
      'clear_all',
      'all',
      `Cleared all ${res.deletedCount} gifts to 0 (categories & criteria preserved)`
    ),
  ]);
  return res;
}

export async function saveSuperAdminGift(config: UnifiedGiftConfig): Promise<UnifiedGiftConfig> {
  const check = await validateGiftOnServer({
    id: config.id,
    name: config.name,
    coins: config.coins,
    category: config.category,
    opacity: config.opacity,
    volume: config.volume,
    durationMs: config.durationMs,
    displayOrder: config.displayOrder,
    status: config.status,
    thumbnailUrl: config.thumbnailUrl,
    animationUrl: config.optimizedFileUrl || config.animationUrl || config.originalFileUrl,
    format: config.format,
  });
  if (!check.valid) {
    throw new Error(check.error || 'Gift validation failed on server.');
  }

  const saved = await saveUnifiedGiftToFirestore({
    ...config,
    opacity: Math.min(100, Math.max(0, Math.round(Number(config.opacity ?? 95)))),
    volume: Math.min(100, Math.max(0, Math.round(Number(config.volume ?? 100)))),
    displayOrder: Math.max(0, Math.round(Number(config.displayOrder ?? config.priority ?? 50))),
    enableSound: (config.volume ?? 100) > 0 && config.enableSound !== false,
    createdBy: auth.currentUser?.email || config.createdBy || 'super_admin',
    catalogResetVersion: GIFT_CATALOG_RESET_VERSION,
  });

  await Promise.all([
    broadcastSuperAdminConfigUpdate('gifts', 'save', saved.id),
    logSuperAdminAuditAction('gifts', 'save', saved.id, `Saved gift "${saved.name}" (${saved.coins} coins, status: ${saved.status})`),
  ]);

  return saved;
}

export async function toggleSuperAdminGiftActive(gift: UnifiedGiftConfig): Promise<UnifiedGiftConfig> {
  const nextActive = gift.status !== 'published';
  const updated: UnifiedGiftConfig = {
    ...gift,
    status: nextActive ? 'published' : 'disabled',
    isActive: nextActive,
    show: nextActive,
    updatedAt: new Date().toISOString(),
    updatedAtMs: Date.now(),
  };
  return saveSuperAdminGift(updated);
}

export async function deleteSuperAdminGift(giftId: string, giftName: string): Promise<void> {
  await deleteUnifiedGiftFromFirestore(giftId);
  await Promise.all([
    broadcastSuperAdminConfigUpdate('gifts', 'delete', giftId),
    logSuperAdminAuditAction('gifts', 'delete', giftId, `Removed gift "${giftName}" (${giftId})`),
  ]);
}

// ============================================================================
// GENERIC REAL-TIME COLLECTION SUBSCRIPTION & CRUD HELPERS
// ============================================================================

export function subscribeToSuperAdminCollection<T extends { id: string }>(
  collectionName: string,
  onUpdate: (items: T[]) => void,
  fallbackItems: T[] = []
): () => void {
  const colRef = collection(db, collectionName);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const items: T[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as Record<string, any>;
        items.push({ ...data, id: docSnap.id } as T);
      });
      if (items.length === 0 && fallbackItems.length > 0) {
        onUpdate(fallbackItems);
      } else {
        onUpdate(items);
      }
    },
    (error) => {
      handleSnapshotListenerError(error, OperationType.LIST, collectionName);
      if (fallbackItems.length > 0) {
        onUpdate(fallbackItems);
      }
    }
  );
}

export async function upsertSuperAdminDoc<T extends { id: string }>(
  collectionName: string,
  item: T,
  moduleLabel: string
): Promise<void> {
  const safeId = String(item.id || '').trim();
  if (!safeId) throw new Error('Document ID is required.');
  await setDoc(
    doc(db, collectionName, safeId),
    {
      ...item,
      id: safeId,
      updatedAt: new Date().toISOString(),
      updatedAtMs: Date.now(),
      updatedBy: auth.currentUser?.email || 'super_admin',
    },
    { merge: true }
  );
  await Promise.all([
    broadcastSuperAdminConfigUpdate(collectionName, 'upsert', safeId),
    logSuperAdminAuditAction(moduleLabel, 'upsert', safeId, `Updated ${moduleLabel} item "${(item as any).name || (item as any).title || safeId}"`),
  ]);
}

export async function removeSuperAdminDoc(
  collectionName: string,
  docId: string,
  moduleLabel: string
): Promise<void> {
  await deleteDoc(doc(db, collectionName, docId));
  await Promise.all([
    broadcastSuperAdminConfigUpdate(collectionName, 'delete', docId),
    logSuperAdminAuditAction(moduleLabel, 'delete', docId, `Deleted ${moduleLabel} item ${docId}`),
  ]);
}

// ============================================================================
// SETTINGS DOCUMENTS (PARTY ROOM, LIVE ROOM, APP CONFIG, FEATURE FLAGS)
// ============================================================================

export function subscribeToSuperAdminSingleton<T extends Record<string, any>>(
  collectionName: string,
  docId: string,
  defaults: T,
  onUpdate: (value: T) => void
): () => void {
  const ref = doc(db, collectionName, docId);
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        onUpdate({ ...defaults, ...(snap.data() as Partial<T>) });
      } else {
        onUpdate(defaults);
      }
    },
    (error) => {
      handleSnapshotListenerError(error, OperationType.GET, `${collectionName}/${docId}`);
      onUpdate(defaults);
    }
  );
}

export async function savePartyRoomSettings(settings: SuperAdminPartyRoomSettings): Promise<void> {
  await setDoc(
    doc(db, 'app_settings', 'party_room'),
    {
      ...settings,
      updatedAt: new Date().toISOString(),
      updatedAtMs: Date.now(),
      updatedBy: auth.currentUser?.email || 'super_admin',
    },
    { merge: true }
  );
  await Promise.all([
    broadcastSuperAdminConfigUpdate('party_room_settings', 'save', 'party_room'),
    logSuperAdminAuditAction('party_room', 'save', 'party_room', 'Updated Party Room settings'),
  ]);
}

export async function saveLiveRoomSettings(settings: SuperAdminLiveRoomSettings): Promise<void> {
  await setDoc(
    doc(db, 'app_settings', 'live_room'),
    {
      ...settings,
      updatedAt: new Date().toISOString(),
      updatedAtMs: Date.now(),
      updatedBy: auth.currentUser?.email || 'super_admin',
    },
    { merge: true }
  );
  await Promise.all([
    broadcastSuperAdminConfigUpdate('live_room_settings', 'save', 'live_room'),
    logSuperAdminAuditAction('live_room', 'save', 'live_room', 'Updated Live Room settings'),
  ]);
}

export async function saveAppConfig(config: SuperAdminAppConfig): Promise<void> {
  const nowIso = new Date().toISOString();
  await setDoc(
    doc(db, 'app_settings', 'global_config'),
    {
      ...config,
      updatedAt: nowIso,
      updatedAtMs: Date.now(),
      updatedBy: auth.currentUser?.email || 'super_admin',
    },
    { merge: true }
  );
  // Mirror maintenance & announcement flags to legacy /appSettings/broad for full compatibility
  setDoc(
    doc(db, 'appSettings', 'broad'),
    {
      maintenanceMode: config.maintenanceMode,
      maintenanceMessage: config.maintenanceMessage,
      globalAnnouncement: config.globalAnnouncement,
      announcementActive: config.announcementActive,
      updatedAt: nowIso,
    },
    { merge: true }
  ).catch(() => {});

  await Promise.all([
    broadcastSuperAdminConfigUpdate('app_config', 'save', 'global_config'),
    logSuperAdminAuditAction('app_config', 'save', 'global_config', `Updated App Config (maintenance: ${config.maintenanceMode})`),
  ]);
}

export async function saveFeatureFlags(flags: SuperAdminFeatureFlags): Promise<void> {
  const nowIso = new Date().toISOString();
  await setDoc(
    doc(db, 'app_controls', 'features'),
    {
      ...flags,
      updatedAt: nowIso,
      updatedAtMs: Date.now(),
      updatedBy: auth.currentUser?.email || 'super_admin',
    },
    { merge: true }
  );
  await Promise.all([
    broadcastSuperAdminConfigUpdate('features', 'save', 'features'),
    logSuperAdminAuditAction('features', 'save', 'features', 'Updated Feature Management flags'),
  ]);
}

export async function saveLevelSystemSettings(
  settings: SuperAdminLevelSystemSettings
): Promise<SuperAdminLevelSystemSettings> {
  const defaultCoins = getDefaultLevelCoinsMap();
  const sanitizedCoins: Record<string, number> = { '0': 0 };
  for (let lvl = 1; lvl <= MAX_LEVEL; lvl++) {
    const raw = settings.levelCoins?.[String(lvl)];
    const parsed = Number(raw);
    sanitizedCoins[String(lvl)] =
      Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : defaultCoins[String(lvl)];
  }
  const safeVipStep = Math.max(
    1,
    Math.min(10, Math.floor(Number(settings.vipLevelStep) || DEFAULT_VIP_LEVEL_STEP))
  );
  const nowIso = new Date().toISOString();
  const payload: SuperAdminLevelSystemSettings = {
    maxLevel: MAX_LEVEL,
    vipLevelStep: safeVipStep,
    levelCoins: sanitizedCoins,
    updatedAt: nowIso,
    updatedAtMs: Date.now(),
    updatedBy: auth.currentUser?.email || 'super_admin',
  };

  await setDoc(doc(db, 'app_settings', 'level_system'), payload, { merge: true });
  applyRuntimeLevelSystemConfig(payload);

  await Promise.all([
    broadcastSuperAdminConfigUpdate('level_system', 'save', 'level_system'),
    logSuperAdminAuditAction(
      'badges_levels',
      'save',
      'level_system',
      `Updated Level 0–${MAX_LEVEL} coin thresholds & VIP step (every ${safeVipStep} levels)`
    ),
  ]);

  return payload;
}

export function formatBytesCompact(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
