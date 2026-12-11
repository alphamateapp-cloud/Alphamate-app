import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db, handleSnapshotListenerError, OperationType } from './firebase';
import { VIRTUAL_GIFT_DATABASE } from './virtual-gift-database';
import {
  catalogGiftToAdvancedDraft,
  saveUnifiedGiftToFirestore,
  deleteUnifiedGiftFromFirestore,
} from './giftAnimationEngine';
import type { UnifiedGiftConfig, GiftMediaAnalysis } from '../types';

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
];

const SUPER_ADMIN_EMAIL_SET = new Set(SUPER_ADMIN_ALLOWED_EMAILS.map((e) => e.toLowerCase()));

export function isAuthorizedSuperAdminEmail(email?: string | null): boolean {
  const normalized = String(email || '').trim().toLowerCase();
  return Boolean(normalized) && SUPER_ADMIN_EMAIL_SET.has(normalized);
}

export function isCurrentAuthUserSuperAdmin(fallbackEmail?: string | null): boolean {
  const fbUser = auth.currentUser;
  if (fbUser?.email) {
    return isAuthorizedSuperAdminEmail(fbUser.email);
  }
  return isAuthorizedSuperAdminEmail(fallbackEmail);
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
  globalAnnouncement: string;
  announcementActive: boolean;
  giftDefaultOpacity: number;
  giftDefaultVolume: number;
  updatedAt?: string;
}

export interface SuperAdminFeatureFlags {
  liveStreaming: boolean;
  partyRooms: boolean;
  pkBattles: boolean;
  momentsReels: boolean;
  giftStore: boolean;
  agencySystem: boolean;
  dailyRewards: boolean;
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
  minSupportedVersion: '1.4.4',
  globalAnnouncement: '',
  announcementActive: false,
  giftDefaultOpacity: 95,
  giftDefaultVolume: 100,
};

export const DEFAULT_FEATURE_FLAGS: SuperAdminFeatureFlags = {
  liveStreaming: true,
  partyRooms: true,
  pkBattles: true,
  momentsReels: true,
  giftStore: true,
  agencySystem: true,
  dailyRewards: true,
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
    const res = await fetch('/api/super-admin/status', {
      method: 'GET',
      headers,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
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
  const headers = await getBearerAuthHeaders({
    'Content-Type': file.type || 'application/octet-stream',
    'x-file-name': encodeURIComponent(file.name),
    'x-media-purpose': options.purpose || 'general',
    'x-media-label': (options.label || file.name).slice(0, 120),
  });

  const result = await new Promise<any>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/super-admin/media/upload', true);
    Object.entries(headers).forEach(([k, v]) => xhr.setRequestHeader(k, v));

    xhr.upload.onprogress = (evt) => {
      if (evt.lengthComputable && onProgress) {
        const pct = Math.min(99, Math.round((evt.loaded / evt.total) * 100));
        onProgress(pct);
      }
    };

    xhr.onload = () => {
      try {
        const parsed = JSON.parse(xhr.responseText || '{}');
        if (xhr.status >= 200 && xhr.status < 300 && parsed.success) {
          if (onProgress) onProgress(100);
          resolve(parsed);
        } else {
          reject(new Error(parsed?.error || `Upload failed (${xhr.status})`));
        }
      } catch {
        reject(new Error(`Upload failed with status ${xhr.status}`));
      }
    };

    xhr.onerror = () => reject(new Error('Network error during media upload.'));
    xhr.send(file);
  });

  // Mirror asset metadata into Firestore so cross-device Media Library stays synced
  if (result?.asset?.id) {
    setDoc(
      doc(db, 'super_admin_media', result.asset.id),
      {
        ...result.asset,
        updatedAtServer: serverTimestamp(),
      },
      { merge: true }
    ).catch((err) => console.warn('[SuperAdmin] Media Firestore mirror warning:', err?.message));
  }

  return result;
}

export async function listSuperAdminMedia(): Promise<{
  assets: SuperAdminMediaAsset[];
  total: number;
  totalBytes: number;
}> {
  const headers = await getBearerAuthHeaders();
  const res = await fetch('/api/super-admin/media', { method: 'GET', headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data?.error || 'Failed to load media library.');
  }
  return {
    assets: Array.isArray(data.assets) ? data.assets : [],
    total: Number(data.total) || 0,
    totalBytes: Number(data.totalBytes) || 0,
  };
}

export async function replaceSuperAdminMedia(
  assetId: string,
  file: File,
  onProgress?: (percent: number) => void
): Promise<{ asset: SuperAdminMediaAsset; oldUrl?: string; fileUrl: string }> {
  const headers = await getBearerAuthHeaders({
    'Content-Type': file.type || 'application/octet-stream',
    'x-file-name': encodeURIComponent(file.name),
  });

  const result = await new Promise<any>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', `/api/super-admin/media/${encodeURIComponent(assetId)}/replace`, true);
    Object.entries(headers).forEach(([k, v]) => xhr.setRequestHeader(k, v));

    xhr.upload.onprogress = (evt) => {
      if (evt.lengthComputable && onProgress) {
        onProgress(Math.min(99, Math.round((evt.loaded / evt.total) * 100)));
      }
    };
    xhr.onload = () => {
      try {
        const parsed = JSON.parse(xhr.responseText || '{}');
        if (xhr.status >= 200 && xhr.status < 300 && parsed.success) {
          if (onProgress) onProgress(100);
          resolve(parsed);
        } else {
          reject(new Error(parsed?.error || `Replace failed (${xhr.status})`));
        }
      } catch {
        reject(new Error(`Replace failed with status ${xhr.status}`));
      }
    };
    xhr.onerror = () => reject(new Error('Network error while replacing media file.'));
    xhr.send(file);
  });

  if (result?.asset?.id) {
    setDoc(
      doc(db, 'super_admin_media', result.asset.id),
      { ...result.asset, updatedAtServer: serverTimestamp() },
      { merge: true }
    ).catch(() => {});
  }

  return result;
}

export async function deleteSuperAdminMedia(assetId: string): Promise<void> {
  const headers = await getBearerAuthHeaders();
  const res = await fetch(`/api/super-admin/media/${encodeURIComponent(assetId)}`, {
    method: 'DELETE',
    headers,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data?.error || 'Failed to delete media asset.');
  }
  deleteDoc(doc(db, 'super_admin_media', assetId)).catch(() => {});
}

export async function cleanupUnusedSuperAdminMedia(
  usedUrls: string[]
): Promise<{ deletedCount: number; freedBytes: number; deletedIds: string[] }> {
  const headers = await getBearerAuthHeaders({ 'Content-Type': 'application/json' });
  const res = await fetch('/api/super-admin/media/cleanup-unused', {
    method: 'POST',
    headers,
    body: JSON.stringify({ usedUrls }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data?.error || 'Unused media cleanup failed.');
  }
  const deletedIds: string[] = Array.isArray(data.deletedIds) ? data.deletedIds : [];
  deletedIds.forEach((id) => {
    deleteDoc(doc(db, 'super_admin_media', id)).catch(() => {});
  });
  return {
    deletedCount: Number(data.deletedCount) || 0,
    freedBytes: Number(data.freedBytes) || 0,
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
  const headers = await getBearerAuthHeaders({ 'Content-Type': 'application/json' });
  const res = await fetch('/api/super-admin/gifts/validate', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    return { valid: false, error: data?.error || 'Gift validation failed.' };
  }
  return { valid: true, sanitized: data.sanitized };
}

export async function broadcastSuperAdminConfigUpdate(
  scope: string,
  action: string,
  entityId?: string
): Promise<void> {
  try {
    const headers = await getBearerAuthHeaders({ 'Content-Type': 'application/json' });
    await fetch('/api/super-admin/broadcast', {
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
 * Merges Firestore unified gifts with existing built-in Virtual Gift Catalog
 * WITHOUT changing or resetting ANY existing gift IDs.
 * Firestore documents ALWAYS take precedence when an ID exists in both.
 */
export function mergeAllManageableGifts(firestoreGifts: UnifiedGiftConfig[]): UnifiedGiftConfig[] {
  const byId = new Map<string, UnifiedGiftConfig>();

  // 1. Seed with existing built-in catalog gifts (read-only defaults until edited)
  for (const vg of VIRTUAL_GIFT_DATABASE) {
    const draft = catalogGiftToAdvancedDraft(vg);
    draft.category = (vg as any).category || draft.category || 'Popular';
    draft.displayOrder = draft.displayOrder ?? vg.priority ?? 100;
    byId.set(draft.id, draft);
  }

  // 2. Overlay all Firestore canonical gifts (preserves every custom & edited gift)
  for (const fg of firestoreGifts) {
    byId.set(fg.id, fg);
  }

  return Array.from(byId.values()).sort((a, b) => {
    const orderA = a.displayOrder ?? a.priority ?? 50;
    const orderB = b.displayOrder ?? b.priority ?? 50;
    if (orderA !== orderB) return orderA - orderB;
    return (a.coins || 0) - (b.coins || 0);
  });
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

export function formatBytesCompact(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
