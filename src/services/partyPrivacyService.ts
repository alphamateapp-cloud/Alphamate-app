import { Capacitor } from '@capacitor/core';
import { auth } from './firebase';

const ACCESS_TOKEN_STORAGE_PREFIX = 'alphamate_party_access_v1:';
const memoryAccessTokens = new Map<string, { token: string; expiresAt: number; passwordVersion?: number }>();

export function resolvePartyApiBase(): string {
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

export function resolvePartyMediaUrl(url?: string | null): string {
  const trimmed = String(url || '').trim();
  if (!trimmed) return '';
  if (/^(https?:|blob:|data:)/i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/uploads/party-backgrounds/')) {
    const base = resolvePartyApiBase();
    if (typeof window !== 'undefined' && !Capacitor.isNativePlatform()) {
      const origin = window.location.origin.replace(/\/$/, '');
      if (origin === base) return trimmed;
    }
    return `${base}${trimmed}`;
  }
  return trimmed;
}

export function setPartyRoomAccessToken(
  roomId: string,
  token: string,
  expiresAt?: number,
  passwordVersion?: number
): void {
  if (!roomId || !token) return;
  const entry = {
    token,
    expiresAt: typeof expiresAt === 'number' && expiresAt > Date.now() ? expiresAt : Date.now() + 10 * 60 * 60 * 1000,
    passwordVersion,
  };
  memoryAccessTokens.set(roomId, entry);
  try {
    sessionStorage.setItem(`${ACCESS_TOKEN_STORAGE_PREFIX}${roomId}`, JSON.stringify(entry));
  } catch {
    // ignore storage quota errors
  }
}

export function getPartyRoomAccessToken(roomId?: string | null, expectedPasswordVersion?: number): string | undefined {
  if (!roomId) return undefined;
  let entry = memoryAccessTokens.get(roomId);
  if (!entry) {
    try {
      const raw = sessionStorage.getItem(`${ACCESS_TOKEN_STORAGE_PREFIX}${roomId}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.token === 'string') {
          entry = parsed;
          memoryAccessTokens.set(roomId, parsed);
        }
      }
    } catch {
      // ignore
    }
  }
  if (!entry) return undefined;
  if (entry.expiresAt && Date.now() > entry.expiresAt) {
    clearPartyRoomAccessToken(roomId);
    return undefined;
  }
  if (
    typeof expectedPasswordVersion === 'number' &&
    expectedPasswordVersion > 0 &&
    typeof entry.passwordVersion === 'number' &&
    entry.passwordVersion !== expectedPasswordVersion
  ) {
    clearPartyRoomAccessToken(roomId);
    return undefined;
  }
  return entry.token;
}

export function clearPartyRoomAccessToken(roomId?: string | null): void {
  if (!roomId) return;
  memoryAccessTokens.delete(roomId);
  try {
    sessionStorage.removeItem(`${ACCESS_TOKEN_STORAGE_PREFIX}${roomId}`);
  } catch {
    // ignore
  }
}

async function fetchWithAuthFallback<T = any>(
  path: string,
  init: RequestInit & { headers?: Record<string, string> }
): Promise<{ ok: boolean; status: number; data: T }> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Authentication required. Please sign in first.');
  }
  const idToken = await user.getIdToken();
  const primaryBase = resolvePartyApiBase();
  const fallbackBase = 'https://api.alphamate.app';
  const candidates =
    !Capacitor.isNativePlatform() && primaryBase !== fallbackBase ? [primaryBase, fallbackBase] : [primaryBase];

  let lastErr: any = null;
  for (let i = 0; i < candidates.length; i++) {
    const base = candidates[i];
    try {
      const res = await fetch(`${base}${path}`, {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          ...(init.headers || {}),
          Authorization: `Bearer ${idToken}`,
        },
      });
      const text = await res.text().catch(() => '');
      let data: any = {};
      if (text) {
        try {
          data = JSON.parse(text);
        } catch {
          data = {};
        }
      }
      if (res.status === 404 && i + 1 < candidates.length && !data?.code) {
        continue;
      }
      return { ok: res.ok, status: res.status, data };
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('Network error communicating with Party Room server.');
}

export async function configurePartyRoomPrivacy(params: {
  roomId: string;
  isPrivate: boolean;
  password?: string;
}): Promise<{
  success: boolean;
  isPrivate: boolean;
  passwordVersion: number;
  error?: string;
}> {
  const { roomId, isPrivate, password } = params;
  const { ok, data } = await fetchWithAuthFallback(
    `/api/party/rooms/${encodeURIComponent(roomId)}/privacy`,
    {
      method: 'POST',
      body: JSON.stringify({
        isPrivate: Boolean(isPrivate),
        ...(isPrivate && typeof password === 'string' && password.trim() ? { password: password.trim() } : {}),
      }),
    }
  );
  if (!ok || !data?.success) {
    return {
      success: false,
      isPrivate: Boolean(isPrivate),
      passwordVersion: 0,
      error: data?.error || 'Could not update room privacy settings.',
    };
  }
  return {
    success: true,
    isPrivate: Boolean(data.isPrivate),
    passwordVersion: Number(data.passwordVersion) || 0,
  };
}

export async function verifyPartyRoomPassword(
  roomId: string,
  password: string
): Promise<{
  success: boolean;
  accessToken?: string;
  expiresAt?: number;
  passwordVersion?: number;
  error?: string;
  retryAfterSeconds?: number;
}> {
  const { ok, data } = await fetchWithAuthFallback(
    `/api/party/rooms/${encodeURIComponent(roomId)}/verify-password`,
    {
      method: 'POST',
      body: JSON.stringify({ password }),
    }
  );
  if (!ok || !data?.success) {
    return {
      success: false,
      error: data?.error || 'Incorrect room password.',
      retryAfterSeconds: typeof data?.retryAfterSeconds === 'number' ? data.retryAfterSeconds : undefined,
    };
  }
  if (data.accessToken) {
    setPartyRoomAccessToken(roomId, data.accessToken, data.expiresAt, data.passwordVersion);
  }
  return {
    success: true,
    accessToken: data.accessToken,
    expiresAt: data.expiresAt,
    passwordVersion: data.passwordVersion,
  };
}

export async function checkPartyRoomAccess(roomId: string): Promise<{
  hasAccess: boolean;
  isPrivate: boolean;
  isHost?: boolean;
  passwordVersion?: number;
}> {
  const existingToken = getPartyRoomAccessToken(roomId);
  try {
    const { ok, data } = await fetchWithAuthFallback(
      `/api/party/rooms/${encodeURIComponent(roomId)}/access-check`,
      {
        method: 'GET',
        headers: existingToken ? { 'x-party-access-token': existingToken } : {},
      }
    );
    if (ok && data?.success) {
      return {
        hasAccess: Boolean(data.hasAccess),
        isPrivate: Boolean(data.isPrivate),
        isHost: Boolean(data.isHost),
        passwordVersion: Number(data.passwordVersion) || 0,
      };
    }
  } catch {
    // fallback to local token state if network check fails
  }
  return {
    hasAccess: Boolean(existingToken),
    isPrivate: true,
  };
}

/**
 * Compress a gallery image to a bandwidth-friendly max 1280px WebP/JPEG data URL
 * so all Party Room participants load the synced background fast on mobile networks.
 */
async function compressGalleryImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawDataUrl) {
        reject(new Error('Empty image data.'));
        return;
      }
      // Preserve animated GIFs up to 5MB without flattening to canvas
      if (file.type === 'image/gif' && file.size <= 5 * 1024 * 1024) {
        resolve(rawDataUrl);
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(rawDataUrl);
      img.onload = () => {
        try {
          const maxDim = 1280;
          let width = img.naturalWidth || img.width || 720;
          let height = img.naturalHeight || img.height || 1280;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.max(1, Math.round(width * ratio));
            height = Math.max(1, Math.round(height * ratio));
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(rawDataUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          let encoded = canvas.toDataURL('image/webp', 0.82);
          if (!encoded.startsWith('data:image/webp')) {
            encoded = canvas.toDataURL('image/jpeg', 0.84);
          }
          resolve(encoded);
        } catch {
          resolve(rawDataUrl);
        }
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Upload a compressed Party Room gallery background to the Alpha Mate backend
 * so every participant (current, late joiners, rejoiners) receives the exact same URL.
 */
export async function uploadPartyBackgroundToBackend(file: File, roomId?: string): Promise<string> {
  const dataUrl = await compressGalleryImageToDataUrl(file);
  const { ok, data } = await fetchWithAuthFallback('/api/party/backgrounds/upload', {
    method: 'POST',
    body: JSON.stringify({
      roomId: roomId || undefined,
      dataUrl,
    }),
  });
  if (!ok || !data?.success || !data?.url) {
    throw new Error(data?.error || 'Unable to upload background image to server.');
  }
  return resolvePartyMediaUrl(String(data.url));
}
