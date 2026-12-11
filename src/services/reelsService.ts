/**
 * Alpha Mate Reels & Moments Service (v1.4.4)
 * Integrates Cloudflare R2 video storage via proxy/Worker API, backend photo/thumbnail uploads,
 * Cloud Firestore indexing for Video / Photo / Text posts, and resilient Moments recovery.
 */

import {
  collection,
  doc,
  addDoc,
  deleteDoc,
  updateDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  increment,
  getDocs,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { auth, db, handleFirestoreError, handleSnapshotListenerError, OperationType } from './firebase';

const ENV_WORKER_URL = ((import.meta as any).env?.VITE_CLOUDFLARE_WORKER_URL || '').trim().replace(/\/$/, '');
const ENV_RAILWAY_URL =
  ((import.meta as any).env?.VITE_RAILWAY_API_URL || '').trim().replace(/\/$/, '') ||
  'https://api.alphamate.app';
export const WORKER_API_BASE = ENV_WORKER_URL || 'https://alpha-mate-reels-api.alphamateapp.workers.dev';
export const MAX_VIDEO_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB
export const R2_MEDIA_DOMAIN =
  ((import.meta as any).env?.VITE_R2_MEDIA_DOMAIN || '').trim().replace(/\/$/, '') || 'https://media.alphamate.app';

const CACHED_REELS_STORAGE_KEY = 'alphamate_cached_reels_v1';

export const SUPPORTED_VIDEO_FORMATS = [
  'video/mp4',
  'video/webm',
  'video/quicktime', // MOV
  'video/x-m4v',
  'video/x-matroska',
];

function isNativeCapacitorRuntime(): boolean {
  if (typeof window === 'undefined') return false;
  const cap = (window as any).Capacitor;
  if (cap?.isNativePlatform?.()) return true;
  return window.location.protocol === 'capacitor:' || window.location.protocol === 'file:';
}

function getReelUploadEndpoints(): string[] {
  const directWorkerUrl = `${WORKER_API_BASE}/upload`;
  const railwayProxyUrl =
    ENV_RAILWAY_URL && /^https?:\/\//i.test(ENV_RAILWAY_URL) ? `${ENV_RAILWAY_URL}/api/reels/upload` : null;

  if (isNativeCapacitorRuntime()) {
    // On Android/iOS Capacitor WebView (origin https://localhost), the Cloudflare Worker does NOT
    // return Access-Control-Allow-Origin for https://localhost, so falling through to directWorkerUrl
    // always fails with a misleading CORS error. Always route through our CORS-enabled Railway API proxy.
    return railwayProxyUrl ? [railwayProxyUrl] : [directWorkerUrl];
  }

  const host = typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '';
  const isCustomDirectDomain = host === 'alphamate.app' || host === 'www.alphamate.app';
  const sameOriginProxyUrl = '/api/reels/upload';

  if (isCustomDirectDomain) {
    return [sameOriginProxyUrl, ...(railwayProxyUrl ? [railwayProxyUrl] : []), directWorkerUrl];
  }

  // On AI Studio preview, localhost, or hosted web, prefer the same-origin Express proxy first,
  // then Railway API proxy (both support CORS and chunked streaming to R2).
  return [
    sameOriginProxyUrl,
    ...(railwayProxyUrl && railwayProxyUrl !== `${window?.location?.origin}/api/reels/upload`
      ? [railwayProxyUrl]
      : []),
  ];
}

function getMomentPhotoUploadEndpoints(kind: 'photo' | 'thumbnail' = 'photo'): string[] {
  const routePath = kind === 'thumbnail' ? '/api/reels/upload-thumbnail' : '/api/reels/upload-photo';
  const railwayUrl =
    ENV_RAILWAY_URL && /^https?:\/\//i.test(ENV_RAILWAY_URL) ? `${ENV_RAILWAY_URL}${routePath}` : null;

  if (isNativeCapacitorRuntime()) {
    return railwayUrl ? [railwayUrl] : [routePath];
  }

  const sameOriginUrl = routePath;
  return [
    sameOriginUrl,
    ...(railwayUrl && railwayUrl !== `${window?.location?.origin}${routePath}` ? [railwayUrl] : []),
  ];
}

function getReelDeleteEndpoints(videoKey: string): string[] {
  const encodedKey = encodeURIComponent(videoKey);
  const directWorkerUrl = `${WORKER_API_BASE}/reels/${encodedKey}`;
  const sameOriginProxyUrl = `/api/reels/${encodedKey}`;
  const railwayProxyUrl =
    ENV_RAILWAY_URL && /^https?:\/\//i.test(ENV_RAILWAY_URL) ? `${ENV_RAILWAY_URL}/api/reels/${encodedKey}` : null;

  if (isNativeCapacitorRuntime()) {
    return railwayProxyUrl ? [railwayProxyUrl] : [directWorkerUrl];
  }

  const host = typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '';
  if (host === 'alphamate.app' || host === 'www.alphamate.app') {
    return [sameOriginProxyUrl, ...(railwayProxyUrl ? [railwayProxyUrl] : []), directWorkerUrl];
  }

  return [sameOriginProxyUrl, ...(railwayProxyUrl ? [railwayProxyUrl] : [])];
}

function normalizeVideoMimeType(file: Blob | File, mimeType: string): string {
  const baseMime = (mimeType || (file as File)?.type || '').split(';')[0].trim().toLowerCase();
  if (SUPPORTED_VIDEO_FORMATS.includes(baseMime)) {
    return mimeType && mimeType.toLowerCase().startsWith(baseMime) ? mimeType : baseMime;
  }

  const fileName = ((file as File)?.name || '').toLowerCase();
  if (fileName.endsWith('.webm')) return 'video/webm';
  if (fileName.endsWith('.mov')) return 'video/quicktime';
  if (fileName.endsWith('.m4v')) return 'video/x-m4v';
  if (fileName.endsWith('.mkv')) return 'video/x-matroska';
  if (
    fileName.endsWith('.3gp') ||
    baseMime === 'video/3gpp' ||
    baseMime === 'video/3gpp2' ||
    baseMime.startsWith('video/') ||
    baseMime === '' ||
    baseMime === 'application/octet-stream'
  ) {
    return 'video/mp4';
  }
  return baseMime;
}

/**
 * Repair broken, relative, or missing Moments media URLs non-destructively.
 */
export function repairReelMediaUrl(rawUrl?: string, videoKey?: string): string {
  let url = String(rawUrl || '').trim();
  const key = String(videoKey || '').trim().replace(/^\/+/, '');

  if (!url && key && !key.startsWith('photo_') && !key.startsWith('text_')) {
    url = `${R2_MEDIA_DOMAIN}/${key}`;
  }

  if (!url) return '';

  // Upgrade insecure http:// URLs on our media/API domains to https://
  if (/^http:\/\/(media\.alphamate\.app|api\.alphamate\.app|alphamate\.app)/i.test(url)) {
    url = url.replace(/^http:\/\//i, 'https://');
  }

  // Resolve relative backend upload paths on native Capacitor WebView
  if (url.startsWith('/uploads/') && isNativeCapacitorRuntime() && ENV_RAILWAY_URL) {
    url = `${ENV_RAILWAY_URL}${url}`;
  }

  // Handle bare R2 object keys stored directly inside videoUrl
  if (!/^https?:\/\//i.test(url) && !url.startsWith('/') && !url.startsWith('data:') && !url.startsWith('blob:')) {
    url = `${R2_MEDIA_DOMAIN}/${url.replace(/^\/+/, '')}`;
  }

  return url;
}

export interface ReelCreatorInfo {
  id: string;
  uniqueId?: string;
  displayName: string;
  username: string;
  avatar: string;
  level?: number;
  vipTier?: number;
  isVerified?: boolean;
  isAccountVerified?: boolean;
}

export interface Reel {
  id: string;
  uid: string;
  videoKey: string;
  videoUrl: string;
  caption: string;
  title?: string;
  tags?: string[];
  thumbnailUrl?: string;
  createdAt?: any;
  updatedAt?: any;
  likesCount: number;
  commentsCount: number;
  viewsCount: number;
  sharesCount: number;
  musicTitle?: string;
  musicArtist?: string;
  musicUrl?: string;
  visibility: 'public' | 'private' | 'friends';
  status: 'active' | 'archived' | 'deleted';
  postType?: 'video' | 'photo' | 'text' | 'post';
  photoUrls?: string[];
  attachedPhotoUrl?: string;
  textContent?: string;
  isTextOnPhoto?: boolean;
  backgroundColor?: string;
  fontStyle?: 'sans' | 'serif' | 'script' | 'neon';
  creator: ReelCreatorInfo;
  isLiked?: boolean;
}

export interface UploadReelInput {
  videoFile: Blob | File;
  mimeType: string;
  title: string;
  caption: string;
  tags: string[];
  thumbnailUrl?: string;
  musicTitle?: string;
  musicArtist?: string;
  musicUrl?: string;
  visibility?: 'public' | 'private' | 'friends';
  creator: ReelCreatorInfo;
  onProgress?: (percent: number, stage?: string) => void;
}

export interface PublishPhotoPostInput {
  photoDataUrls: string[];
  title: string;
  caption: string;
  textContent?: string;
  isTextOnPhoto?: boolean;
  fontStyle?: 'sans' | 'serif' | 'script' | 'neon';
  musicTitle?: string;
  musicArtist?: string;
  musicUrl?: string;
  tags: string[];
  visibility?: 'public' | 'private' | 'friends';
  creator: ReelCreatorInfo;
  onProgress?: (percent: number, stage?: string) => void;
}

export interface PublishTextPostInput {
  title: string;
  caption: string;
  textContent: string;
  backgroundColor?: string;
  fontStyle?: 'sans' | 'serif' | 'script' | 'neon';
  musicTitle?: string;
  musicArtist?: string;
  musicUrl?: string;
  tags: string[];
  visibility?: 'public' | 'private' | 'friends';
  creator: ReelCreatorInfo;
  onProgress?: (percent: number, stage?: string) => void;
}

export interface R2UploadResult {
  success: boolean;
  videoKey: string;
  videoUrl: string;
  size: number;
  contentType: string;
  uid: string;
  createdAt: string;
}

/**
 * Get a fresh Firebase ID token for authenticated API requests
 */
export async function getFreshIdToken(forceRefresh = false): Promise<string> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('You must be signed in with Firebase to perform this action.');
  }
  return await currentUser.getIdToken(forceRefresh);
}

/**
 * Validate video file size and format before initiating upload
 */
export function validateVideoFile(file: Blob | File, mimeType: string): { valid: boolean; error?: string } {
  if (!file) {
    return { valid: false, error: 'No video file provided.' };
  }

  if (file.size === 0) {
    return { valid: false, error: 'Selected video file is empty.' };
  }

  if (file.size > MAX_VIDEO_SIZE_BYTES) {
    const sizeInMB = (file.size / (1024 * 1024)).toFixed(1);
    return {
      valid: false,
      error: `Video size (${sizeInMB} MB) exceeds maximum allowed limit of 100 MB.`,
    };
  }

  const normalizedMime = normalizeVideoMimeType(file, mimeType).split(';')[0].trim().toLowerCase();
  const isVideo = normalizedMime.startsWith('video/') || SUPPORTED_VIDEO_FORMATS.includes(normalizedMime);

  if (!isVideo) {
    return {
      valid: false,
      error: `Unsupported video format (${mimeType}). Supported formats: MP4, WebM, MOV.`,
    };
  }

  return { valid: true };
}

/**
 * Extract a real JPEG thumbnail frame from a local video Blob/File using an offscreen video+canvas.
 * Returns null safely if the device browser cannot decode the codec locally.
 */
export async function extractVideoThumbnailBlob(file: Blob | File): Promise<string | null> {
  if (typeof document === 'undefined' || !file) return null;
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const video = document.createElement('video');
    let settled = false;

    const cleanup = (result: string | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        video.pause();
        video.removeAttribute('src');
        video.load();
      } catch {
        // ignore
      }
      URL.revokeObjectURL(objectUrl);
      resolve(result);
    };

    const timer = setTimeout(() => cleanup(null), 5500);

    const captureFrame = () => {
      try {
        const vw = video.videoWidth || 480;
        const vh = video.videoHeight || 854;
        const maxDim = 640;
        const scale = Math.min(1, maxDim / Math.max(vw, vh));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(160, Math.round(vw * scale));
        canvas.height = Math.max(160, Math.round(vh * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) return cleanup(null);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.72);
        cleanup(dataUrl && dataUrl.startsWith('data:image/jpeg') ? dataUrl : null);
      } catch {
        cleanup(null);
      }
    };

    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';

    video.onloadeddata = () => {
      try {
        const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
        const targetTime = dur > 1.2 ? Math.min(0.6, dur * 0.2) : 0;
        if (targetTime > 0.05) {
          video.currentTime = targetTime;
        } else {
          captureFrame();
        }
      } catch {
        captureFrame();
      }
    };
    video.onseeked = captureFrame;
    video.onerror = () => cleanup(null);
    video.src = objectUrl;
  });
}

/**
 * Upload a compressed Moment photo or video thumbnail to our authenticated backend storage endpoint.
 */
export async function uploadMomentPhotoToBackend(
  dataUrl: string,
  kind: 'photo' | 'thumbnail' = 'photo'
): Promise<string> {
  const trimmed = String(dataUrl || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  const idToken = await getFreshIdToken(false);
  const endpoints = getMomentPhotoUploadEndpoints(kind);
  let lastError: Error | null = null;

  for (const endpoint of endpoints) {
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        const tokenToUse = attempt === 1 ? idToken : await getFreshIdToken(true);
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${tokenToUse}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ dataUrl: trimmed }),
        });

        if (res.status === 401 && attempt === 1) {
          continue;
        }
        if (res.status === 404 || res.status === 405 || res.status === 502 || res.status === 503) {
          lastError = new Error(`Photo upload endpoint unavailable (${res.status})`);
          break;
        }
        const json = await res.json().catch(() => null);
        if (!res.ok) {
          throw new Error(json?.error || `Image upload failed (HTTP ${res.status})`);
        }
        const uploadedUrl = repairReelMediaUrl(json?.url || json?.photoUrl || json?.thumbnailUrl || '');
        if (uploadedUrl) {
          return uploadedUrl;
        }
        throw new Error('Server did not return an uploaded image URL.');
      } catch (err: any) {
        lastError = err instanceof Error ? err : new Error(String(err));
        if (attempt < 2) {
          await new Promise((r) => setTimeout(r, 500));
        }
      }
    }
  }

  // For non-critical video thumbnails, do not block video publishing if thumbnail upload fails
  if (kind === 'thumbnail') {
    console.warn('Video thumbnail upload fallback:', lastError?.message);
    return '';
  }

  throw new Error(
    lastError?.message || 'Unable to upload photo right now. Please check your internet connection and retry.'
  );
}

class RetryableUploadEndpointError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RetryableUploadEndpointError';
  }
}

class ChunkEndpointUnsupportedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ChunkEndpointUnsupportedError';
  }
}

// 1.5 MB chunks maximize reliability on 4G/5G mobile networks while staying well under 400 chunks for 100 MB
const CHUNK_UPLOAD_THRESHOLD_BYTES = 1.5 * 1024 * 1024;
const UPLOAD_CHUNK_SIZE_BYTES = 1.5 * 1024 * 1024;

function sendSingleXhrRequest(
  uploadUrl: string,
  payload: Blob | File,
  extraHeaders: Record<string, string>,
  idToken: string,
  timeoutMs: number,
  onLoadedBytes?: (loaded: number, total: number) => void
): Promise<{ status: number; responseText: string }> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', uploadUrl, true);
    xhr.timeout = timeoutMs;

    xhr.setRequestHeader('Authorization', `Bearer ${idToken}`);
    for (const [k, v] of Object.entries(extraHeaders)) {
      xhr.setRequestHeader(k, v);
    }

    if (xhr.upload && onLoadedBytes) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && event.total > 0) {
          onLoadedBytes(event.loaded, event.total);
        }
      };
    }

    xhr.onload = () => {
      resolve({ status: xhr.status, responseText: xhr.responseText });
    };

    xhr.onerror = () => {
      reject(
        new RetryableUploadEndpointError(
          'Network connection interrupted while reaching video upload server. Please check your internet and retry.'
        )
      );
    };

    xhr.ontimeout = () => {
      reject(
        new RetryableUploadEndpointError(
          'Upload timed out on slow connection. Please retry.'
        )
      );
    };

    xhr.send(payload);
  });
}

function normalizeR2UploadPayload(
  payload: any,
  fallbackContentType = 'video/mp4'
): R2UploadResult | null {
  if (!payload || typeof payload !== 'object') return null;
  const candidate =
    payload.result && typeof payload.result === 'object'
      ? payload.result
      : payload.data && typeof payload.data === 'object'
      ? payload.data
      : payload;

  let videoUrl = String(candidate.videoUrl || candidate.url || payload.videoUrl || payload.url || '').trim();
  let videoKey = String(
    candidate.videoKey ||
      candidate.key ||
      candidate.objectKey ||
      candidate.video_key ||
      payload.videoKey ||
      payload.key ||
      payload.objectKey ||
      ''
  ).trim();

  if (!videoKey && videoUrl) {
    try {
      const parsed = new URL(videoUrl);
      videoKey = parsed.pathname.replace(/^\/+/, '');
    } catch {
      // ignore invalid URL
    }
  }

  if (!videoKey) return null;

  videoUrl = repairReelMediaUrl(videoUrl, videoKey);

  return {
    success: true,
    videoKey,
    videoUrl,
    size: Number(candidate.size ?? payload.size ?? 0),
    contentType: String(candidate.contentType || payload.contentType || fallbackContentType),
    uid: String(candidate.uid || payload.uid || auth.currentUser?.uid || ''),
    createdAt: String(candidate.createdAt || payload.createdAt || new Date().toISOString()),
  };
}

function parseUploadResponse(
  status: number,
  responseText: string,
  fallbackContentType = 'video/mp4'
): R2UploadResult {
  let responseJson: any = null;
  try {
    responseJson = JSON.parse(responseText);
  } catch {
    // response might not be JSON
  }

  if (status >= 200 && status < 300) {
    const normalized = normalizeR2UploadPayload(responseJson, fallbackContentType);
    if (normalized) {
      return normalized;
    }
    throw new RetryableUploadEndpointError(
      responseJson?.error || `Incomplete upload response from Reels API (HTTP ${status})`
    );
  }

  if (status === 404 || status === 405 || status === 502 || status === 503 || status === 504) {
    throw new RetryableUploadEndpointError(
      responseJson?.error || `Upload server temporarily unavailable (${status}). Retrying...`
    );
  }
  if (status === 401) {
    throw new Error('Firebase authentication failed or session expired. Please re-login.');
  }
  if (status === 403) {
    throw new Error(responseJson?.error || 'Upload permission denied. Please refresh your login session.');
  }
  if (status === 413) {
    throw new Error('Server-side check: Video exceeds the 100 MB file size limit.');
  }
  if (status === 415) {
    throw new Error(`Reels API rejected format: ${responseJson?.error || 'Unsupported video format.'}`);
  }

  throw new Error(responseJson?.error || `Upload failed with HTTP status ${status}`);
}

async function sendVideoViaXhr(
  uploadUrl: string,
  file: Blob | File,
  contentType: string,
  initialToken: string,
  onProgress?: (percent: number, stage?: string) => void
): Promise<R2UploadResult> {
  let idToken = initialToken;
  let lastErr: any = null;

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      onProgress?.(5, attempt > 1 ? 'Retrying upload...' : 'Uploading video...');
      const { status, responseText } = await sendSingleXhrRequest(
        uploadUrl,
        file,
        { 'Content-Type': contentType },
        idToken,
        240_000,
        (loaded, total) => {
          const percent = Math.min(95, Math.max(5, Math.round((loaded / total) * 95)));
          onProgress?.(percent, 'Uploading video to Cloudflare R2...');
        }
      );

      if (status === 401 && attempt === 1) {
        idToken = await getFreshIdToken(true);
        continue;
      }

      const result = parseUploadResponse(status, responseText, contentType);
      onProgress?.(98, 'Finalizing video...');
      return result;
    } catch (err: any) {
      lastErr = err;
      if (err instanceof RetryableUploadEndpointError && attempt < 2) {
        await new Promise((r) => setTimeout(r, 900));
        continue;
      }
      throw err;
    }
  }

  throw lastErr;
}

async function uploadViaChunkedProxy(
  proxyUploadUrl: string,
  file: Blob | File,
  contentType: string,
  initialToken: string,
  onProgress?: (percent: number, stage?: string) => void
): Promise<R2UploadResult> {
  const basePrefix = proxyUploadUrl.replace(/\/upload$/, '');
  const chunkUrl = `${basePrefix}/upload-chunk`;
  const completeUrl = `${basePrefix}/upload-complete`;
  const uploadId = `reel_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
  const totalChunks = Math.ceil(file.size / UPLOAD_CHUNK_SIZE_BYTES);
  let idToken = initialToken;

  let uploadedBaseBytes = 0;
  for (let chunkIndex = 0; chunkIndex < totalChunks; chunkIndex += 1) {
    const start = chunkIndex * UPLOAD_CHUNK_SIZE_BYTES;
    const end = Math.min(file.size, start + UPLOAD_CHUNK_SIZE_BYTES);
    const rawChunkSlice = file.slice(start, end);
    let chunkPayload: Blob = rawChunkSlice;
    try {
      const chunkBuffer = await rawChunkSlice.arrayBuffer();
      chunkPayload = new Blob([chunkBuffer], { type: 'application/octet-stream' });
    } catch {
      chunkPayload = rawChunkSlice;
    }

    let attempt = 0;
    while (true) {
      attempt += 1;
      try {
        const { status, responseText } = await sendSingleXhrRequest(
          chunkUrl,
          chunkPayload,
          {
            'Content-Type': 'application/octet-stream',
            'X-Upload-Id': uploadId,
            'X-Chunk-Index': String(chunkIndex),
          },
          idToken,
          90_000,
          (loaded) => {
            const overall = uploadedBaseBytes + loaded;
            const pct = Math.min(86, Math.max(4, Math.round((overall / file.size) * 86)));
            onProgress?.(pct, `Uploading video (${chunkIndex + 1}/${totalChunks})...`);
          }
        );

        if (status === 404 || status === 405) {
          throw new ChunkEndpointUnsupportedError('Chunked upload route not supported on this endpoint');
        }
        if (status === 401 && attempt === 1) {
          idToken = await getFreshIdToken(true);
          continue;
        }
        if (status === 401) {
          throw new Error('Firebase authentication failed or session expired. Please re-login.');
        }
        if (status === 413) {
          throw new Error('Server-side check: Video exceeds the 100 MB file size limit.');
        }
        if (status < 200 || status >= 300) {
          const parsed = (() => {
            try { return JSON.parse(responseText); } catch { return null; }
          })();
          throw new RetryableUploadEndpointError(
            parsed?.error || `Chunk ${chunkIndex + 1} failed (HTTP ${status})`
          );
        }
        break;
      } catch (err: any) {
        // Immediately bubble up if the endpoint does not implement chunked routes
        if (err instanceof ChunkEndpointUnsupportedError) {
          throw err;
        }
        const isTerminal =
          err?.message?.includes('authentication failed') ||
          err?.message?.includes('exceeds the 100 MB');
        if (isTerminal || attempt >= 3) {
          throw err;
        }
        onProgress?.(
          Math.min(86, Math.max(4, Math.round((uploadedBaseBytes / file.size) * 86))),
          `Retrying chunk ${chunkIndex + 1}/${totalChunks} (attempt ${attempt + 1})...`
        );
        await new Promise((r) => setTimeout(r, 700 * attempt));
      }
    }

    uploadedBaseBytes += rawChunkSlice.size;
    onProgress?.(Math.min(88, Math.round((uploadedBaseBytes / file.size) * 88)), 'Uploading video...');
  }

  onProgress?.(90, 'Transferring to Cloudflare R2...');
  const completeUrlPayload = JSON.stringify({
    uploadId,
    totalChunks,
    contentType,
  });

  let completeRes: Response | null = null;
  let completeErr: any = null;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      completeRes = await fetch(completeUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${idToken}`,
          'Content-Type': 'application/json',
        },
        body: completeUrlPayload,
      });
      if (completeRes.status === 401 && attempt === 1) {
        idToken = await getFreshIdToken(true);
        continue;
      }
      completeErr = null;
      break;
    } catch (err) {
      completeErr = err;
      if (attempt < 3) {
        await new Promise((r) => setTimeout(r, 800 * attempt));
      }
    }
  }

  if (!completeRes) {
    throw new RetryableUploadEndpointError(
      completeErr?.message || 'Unable to trigger upload completion on server.'
    );
  }

  const completeText = await completeRes.text();
  let completeJson: any = null;
  try {
    completeJson = JSON.parse(completeText);
  } catch {
    completeJson = null;
  }

  if (completeRes.status !== 202 && !completeJson?.asyncJob) {
    const result = parseUploadResponse(completeRes.status, completeText, contentType);
    onProgress?.(98, 'Finalizing video...');
    return result;
  }

  // Async 202 job: poll /upload-status/:jobId every 1.2s so HTTP connections never idle-timeout
  const jobId = String(completeJson?.jobId || uploadId);
  const statusUrl = `${basePrefix}/upload-status/${encodeURIComponent(jobId)}`;
  const pollDeadline = Date.now() + 330_000;
  let consecutivePollFailures = 0;

  while (Date.now() < pollDeadline) {
    await new Promise((r) => setTimeout(r, 1200));

    let statusRes: Response;
    try {
      statusRes = await fetch(statusUrl, {
        method: 'GET',
        headers: { Authorization: `Bearer ${idToken}` },
      });
      consecutivePollFailures = 0;
    } catch (pollErr: any) {
      consecutivePollFailures += 1;
      if (consecutivePollFailures >= 8) {
        throw new Error(pollErr?.message || 'Lost connection while finalizing video upload.');
      }
      continue;
    }

    const statusJson: any = await statusRes.json().catch(() => null);
    if (!statusRes.ok && statusRes.status === 404) {
      throw new Error('Upload session expired while transferring to Cloudflare R2. Please retry.');
    }

    if (statusJson?.status === 'uploading') {
      const total = Number(statusJson.totalBytes) || file.size;
      const sent = Number(statusJson.bytesTransferred) || 0;
      const ratio = total > 0 ? Math.min(1, sent / total) : 0;
      onProgress?.(Math.min(97, 90 + Math.round(ratio * 7)), 'Saving video to Cloudflare R2...');
      continue;
    }

    if (statusJson?.status === 'completed') {
      const normalized = normalizeR2UploadPayload(statusJson?.result ?? statusJson, contentType);
      if (normalized) {
        onProgress?.(98, 'Video stored! Publishing...');
        return normalized;
      }
      throw new RetryableUploadEndpointError(
        'Upload completed on server without returning a valid video key.'
      );
    }

    if (statusJson?.status === 'failed') {
      return parseUploadResponse(
        Number(statusJson.statusCode) || 502,
        JSON.stringify({ error: statusJson.error || 'Cloudflare R2 upload failed.' }),
        contentType
      );
    }
  }

  throw new Error('Video finalization timed out while transferring to Cloudflare R2. Please retry.');
}

/**
 * Upload raw video bytes to Cloudflare R2 via CORS-safe chunked proxy with automatic retry.
 */
export async function uploadVideoToR2(
  file: Blob | File,
  mimeType: string,
  onProgress?: (percent: number, stage?: string) => void
): Promise<R2UploadResult> {
  const validation = validateVideoFile(file, mimeType);
  if (!validation.valid) {
    throw new Error(validation.error);
  }
  const safeContentType = normalizeVideoMimeType(file, mimeType);
  const idToken = await getFreshIdToken(false);

  const endpoints = getReelUploadEndpoints();
  let lastError: Error | null = null;

  for (const endpoint of endpoints) {
    const isProxyEndpoint = endpoint.endsWith('/api/reels/upload');
    try {
      if (isProxyEndpoint && file.size > CHUNK_UPLOAD_THRESHOLD_BYTES) {
        try {
          return await uploadViaChunkedProxy(endpoint, file, safeContentType, idToken, onProgress);
        } catch (chunkErr: any) {
          if (chunkErr instanceof ChunkEndpointUnsupportedError) {
            return await sendVideoViaXhr(endpoint, file, safeContentType, idToken, onProgress);
          }
          throw chunkErr;
        }
      }
      return await sendVideoViaXhr(endpoint, file, safeContentType, idToken, onProgress);
    } catch (err: any) {
      if (err instanceof RetryableUploadEndpointError) {
        lastError = err;
        continue;
      }
      throw err;
    }
  }

  throw new Error(
    lastError?.message ||
      'Unable to upload video right now. Please check your internet connection and retry.'
  );
}

/**
 * Delete a video object from Cloudflare R2 via proxy/Worker DELETE endpoint
 */
export async function deleteVideoFromR2(videoKey: string): Promise<boolean> {
  if (!videoKey || videoKey.startsWith('photo_') || videoKey.startsWith('text_')) return false;

  const idToken = await getFreshIdToken(false);
  const endpoints = getReelDeleteEndpoints(videoKey);
  let lastError: Error | null = null;

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      });

      if (response.status === 404 || response.status === 405 || response.status === 502) {
        lastError = new Error(`Delete endpoint unavailable (${response.status})`);
        continue;
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.error || `Failed to delete video from R2 (HTTP ${response.status})`);
      }

      const result = await response.json().catch(() => ({ success: true }));
      return !!result.success;
    } catch (err: any) {
      lastError = err instanceof Error ? err : new Error(String(err));
    }
  }

  if (lastError) {
    throw lastError;
  }
  return false;
}

function buildSafeCreatorPayload(creator: ReelCreatorInfo, uid: string, fallbackPhoto?: string | null) {
  const safeAvatar =
    creator.avatar && creator.avatar.length <= 2048
      ? creator.avatar
      : fallbackPhoto && fallbackPhoto.length <= 2048
      ? fallbackPhoto
      : '';
  return {
    id: uid,
    uniqueId: creator.uniqueId || uid.slice(0, 8),
    displayName: creator.displayName || 'Alpha Creator',
    username: creator.username || 'creator',
    avatar: safeAvatar,
    level: Number(creator.level ?? 0),
    vipTier: Number(creator.vipTier ?? 0),
    isVerified: !!creator.isVerified,
    isAccountVerified: !!creator.isAccountVerified,
  };
}

/**
 * Save Reel metadata to Cloud Firestore with Orphan Cleanup Guarantee
 */
export async function saveReelMetadataToFirestore(
  r2Result: R2UploadResult,
  input: UploadReelInput
): Promise<string> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('User is not authenticated');
  }

  const rawThumb = (input.thumbnailUrl || input.creator.avatar || currentUser.photoURL || '').trim();
  const safeThumbnailUrl =
    rawThumb && rawThumb.length <= 2048
      ? rawThumb
      : currentUser.photoURL && currentUser.photoURL.length <= 2048
      ? currentUser.photoURL
      : '';

  const normalizedVisibility =
    input.visibility === 'private' || input.visibility === 'friends' ? input.visibility : 'public';

  const path = 'reels';
  const reelDocData: Record<string, any> = {
    uid: currentUser.uid,
    postType: 'video',
    videoKey: String(r2Result.videoKey).slice(0, 256),
    videoUrl: String(r2Result.videoUrl).slice(0, 1024),
    title: (input.title.trim() || 'Alpha Moment').slice(0, 256),
    caption: input.caption.trim().slice(0, 2000),
    tags: (input.tags || []).slice(0, 15),
    ...(safeThumbnailUrl ? { thumbnailUrl: safeThumbnailUrl } : {}),
    ...(input.musicTitle ? { musicTitle: input.musicTitle.slice(0, 128) } : {}),
    ...(input.musicArtist ? { musicArtist: input.musicArtist.slice(0, 128) } : {}),
    ...(input.musicUrl ? { musicUrl: input.musicUrl.slice(0, 1400) } : {}),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    likesCount: 0,
    commentsCount: 0,
    viewsCount: 0,
    sharesCount: 0,
    visibility: normalizedVisibility,
    status: 'active',
    creator: buildSafeCreatorPayload(input.creator, currentUser.uid, currentUser.photoURL),
  };

  try {
    const docRef = await addDoc(collection(db, 'reels'), reelDocData);
    return docRef.id;
  } catch (error) {
    console.error('Firestore reel save failed, initiating orphan cleanup in R2...', error);
    await deleteVideoFromR2(r2Result.videoKey).catch((cleanupErr) => {
      console.warn('Failed to cleanup orphaned R2 video:', cleanupErr);
    });
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Complete Video Reel Publish Pipeline:
 * 1. Uploads video to Cloudflare R2 (chunked with retry)
 * 2. Uploads extracted video frame thumbnail (best-effort)
 * 3. Saves verified metadata in Firestore
 * 4. Cleans up orphaned R2 object if Firestore write fails
 */
export async function publishReel(
  input: UploadReelInput
): Promise<{ reelId: string; videoUrl: string; videoKey: string; thumbnailUrl: string }> {
  // Step 1: Upload video to Cloudflare R2
  const r2Result = await uploadVideoToR2(input.videoFile, input.mimeType, input.onProgress);

  // Step 2: Upload extracted video thumbnail if it's a local data URL
  let resolvedThumb = (input.thumbnailUrl || '').trim();
  if (resolvedThumb.startsWith('data:image/')) {
    input.onProgress?.(98, 'Saving video thumbnail...');
    const uploadedThumb = await uploadMomentPhotoToBackend(resolvedThumb, 'thumbnail');
    resolvedThumb = uploadedThumb || input.creator.avatar || '';
  }

  // Step 3: Index in Cloud Firestore
  input.onProgress?.(99, 'Publishing to Moments...');
  const reelId = await saveReelMetadataToFirestore(r2Result, {
    ...input,
    thumbnailUrl: resolvedThumb,
  });
  input.onProgress?.(100, 'Published!');

  return {
    reelId,
    videoUrl: r2Result.videoUrl,
    videoKey: r2Result.videoKey,
    thumbnailUrl: resolvedThumb || input.creator.avatar || '',
  };
}

/**
 * Publish a persistent Photo Post (supports single or multiple photos) to Firestore `/reels`
 */
export async function publishPhotoPost(
  input: PublishPhotoPostInput
): Promise<{ reelId: string; photoUrls: string[]; videoKey: string }> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('You must be signed in to publish a photo post.');
  }
  const photos = (input.photoDataUrls || []).filter(Boolean).slice(0, 6);
  if (photos.length === 0) {
    throw new Error('Please select at least one photo to publish.');
  }

  const uploadedUrls: string[] = [];
  for (let i = 0; i < photos.length; i += 1) {
    const pct = Math.round(((i + 0.3) / photos.length) * 80);
    input.onProgress?.(pct, `Uploading photo ${i + 1} of ${photos.length}...`);
    const url = await uploadMomentPhotoToBackend(photos[i], 'photo');
    uploadedUrls.push(url);
  }

  input.onProgress?.(90, 'Publishing photo post to Moments...');
  const firstUrl = uploadedUrls[0];
  const videoKey = `photo_${currentUser.uid.slice(0, 12)}_${Date.now()}`;
  const normalizedVisibility =
    input.visibility === 'private' || input.visibility === 'friends' ? input.visibility : 'public';

  const docData: Record<string, any> = {
    uid: currentUser.uid,
    postType: 'photo',
    videoKey: videoKey.slice(0, 256),
    videoUrl: firstUrl.slice(0, 1024),
    thumbnailUrl: firstUrl.slice(0, 2048),
    attachedPhotoUrl: firstUrl.slice(0, 1024),
    photoUrls: uploadedUrls.map((u) => u.slice(0, 1024)),
    title: (input.title.trim() || 'Photo Moment').slice(0, 256),
    caption: (input.caption.trim() || input.textContent?.trim() || '').slice(0, 2000),
    ...(input.textContent?.trim() ? { textContent: input.textContent.trim().slice(0, 2000) } : {}),
    isTextOnPhoto: !!input.isTextOnPhoto,
    ...(input.fontStyle ? { fontStyle: input.fontStyle } : {}),
    ...(input.musicTitle ? { musicTitle: input.musicTitle.slice(0, 128) } : {}),
    ...(input.musicArtist ? { musicArtist: input.musicArtist.slice(0, 128) } : {}),
    ...(input.musicUrl ? { musicUrl: input.musicUrl.slice(0, 1400) } : {}),
    tags: (input.tags || []).slice(0, 15),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    likesCount: 0,
    commentsCount: 0,
    viewsCount: 0,
    sharesCount: 0,
    visibility: normalizedVisibility,
    status: 'active',
    creator: buildSafeCreatorPayload(input.creator, currentUser.uid, currentUser.photoURL),
  };

  try {
    const docRef = await addDoc(collection(db, 'reels'), docData);
    input.onProgress?.(100, 'Published!');
    return { reelId: docRef.id, photoUrls: uploadedUrls, videoKey };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'reels');
  }
}

/**
 * Publish a persistent Text-Only Post (no media required) to Firestore `/reels`
 */
export async function publishTextPost(
  input: PublishTextPostInput
): Promise<{ reelId: string; videoKey: string }> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('You must be signed in to publish a text post.');
  }
  const cleanText = input.textContent.trim();
  if (!cleanText) {
    throw new Error('Please write something before publishing.');
  }

  input.onProgress?.(50, 'Publishing text post to Moments...');
  const videoKey = `text_${currentUser.uid.slice(0, 12)}_${Date.now()}`;
  const normalizedVisibility =
    input.visibility === 'private' || input.visibility === 'friends' ? input.visibility : 'public';

  const safeThumb =
    input.creator.avatar && input.creator.avatar.length <= 2048
      ? input.creator.avatar
      : currentUser.photoURL && currentUser.photoURL.length <= 2048
      ? currentUser.photoURL
      : '';

  const docData: Record<string, any> = {
    uid: currentUser.uid,
    postType: 'text',
    videoKey: videoKey.slice(0, 256),
    videoUrl: '',
    ...(safeThumb ? { thumbnailUrl: safeThumb } : {}),
    title: (input.title.trim() || cleanText.slice(0, 48)).slice(0, 256),
    caption: (input.caption.trim() || cleanText).slice(0, 2000),
    textContent: cleanText.slice(0, 2000),
    backgroundColor: (input.backgroundColor || 'from-[#4C1D95] via-[#2E1065] to-[#1E0836]').slice(0, 160),
    fontStyle: input.fontStyle || 'sans',
    isTextOnPhoto: false,
    ...(input.musicTitle ? { musicTitle: input.musicTitle.slice(0, 128) } : {}),
    ...(input.musicArtist ? { musicArtist: input.musicArtist.slice(0, 128) } : {}),
    ...(input.musicUrl ? { musicUrl: input.musicUrl.slice(0, 1400) } : {}),
    tags: (input.tags || []).slice(0, 15),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    likesCount: 0,
    commentsCount: 0,
    viewsCount: 0,
    sharesCount: 0,
    visibility: normalizedVisibility,
    status: 'active',
    creator: buildSafeCreatorPayload(input.creator, currentUser.uid, currentUser.photoURL),
  };

  try {
    const docRef = await addDoc(collection(db, 'reels'), docData);
    input.onProgress?.(100, 'Published!');
    return { reelId: docRef.id, videoKey };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'reels');
  }
}

/**
 * Permanently Delete a Reel:
 * Deletes both the R2 video object (if video) and the Firestore document
 */
export async function deleteReel(reelId: string, videoKey: string): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('User is not authenticated');
  }

  if (videoKey && !videoKey.startsWith('photo_') && !videoKey.startsWith('text_')) {
    try {
      await deleteVideoFromR2(videoKey);
    } catch (r2Err) {
      console.warn('R2 deletion warning:', r2Err);
    }
  }

  const path = `reels/${reelId}`;
  try {
    await deleteDoc(doc(db, 'reels', reelId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

function inferPostType(data: any, repairedVideoUrl: string): 'video' | 'photo' | 'text' | 'post' {
  if (data.postType === 'photo' || data.postType === 'text' || data.postType === 'video' || data.postType === 'post') {
    return data.postType;
  }
  const vk = String(data.videoKey || '');
  if (vk.startsWith('photo_') || (Array.isArray(data.photoUrls) && data.photoUrls.length > 0)) {
    return 'photo';
  }
  if (vk.startsWith('text_') || (!repairedVideoUrl && data.textContent)) {
    return 'text';
  }
  if (/\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(repairedVideoUrl)) {
    return 'photo';
  }
  return 'video';
}

function normalizeFirestoreReelDoc(id: string, data: Record<string, any>, fallbackUid = ''): Reel {
  const rawVideoKey = String(data.videoKey || data.key || '').trim();
  const rawVideoUrl = String(data.videoUrl || data.url || data.mediaUrl || '').trim();
  const repairedVideoUrl = repairReelMediaUrl(rawVideoUrl, rawVideoKey);
  const postType = inferPostType(data, repairedVideoUrl);

  const rawPhotoUrls = Array.isArray(data.photoUrls)
    ? data.photoUrls.map((u: any) => repairReelMediaUrl(String(u || ''))).filter(Boolean)
    : [];
  const attachedPhotoUrl = repairReelMediaUrl(
    data.attachedPhotoUrl || (postType === 'photo' ? rawPhotoUrls[0] || repairedVideoUrl : '')
  );
  const rawThumb = repairReelMediaUrl(data.thumbnailUrl || data.thumbnail || attachedPhotoUrl || '');

  const createdIso = data.createdAt?.toDate
    ? data.createdAt.toDate().toISOString()
    : typeof data.createdAt === 'string'
    ? data.createdAt
    : typeof data.createdAt === 'number'
    ? new Date(data.createdAt).toISOString()
    : '';

  const updatedIso = data.updatedAt?.toDate
    ? data.updatedAt.toDate().toISOString()
    : typeof data.updatedAt === 'string'
    ? data.updatedAt
    : '';

  const uid = String(data.uid || data.userId || data.creator?.id || fallbackUid || '');

  return {
    id,
    uid,
    videoKey: rawVideoKey,
    videoUrl: repairedVideoUrl,
    caption: String(data.caption || data.description || ''),
    title: String(data.title || ''),
    tags: Array.isArray(data.tags) ? data.tags.map((t: any) => String(t)) : [],
    thumbnailUrl: rawThumb,
    createdAt: createdIso,
    updatedAt: updatedIso,
    likesCount: Math.max(0, Number(data.likesCount ?? data.likes ?? 0) || 0),
    commentsCount: Math.max(0, Number(data.commentsCount ?? 0) || 0),
    viewsCount: Math.max(0, Number(data.viewsCount ?? 0) || 0),
    sharesCount: Math.max(0, Number(data.sharesCount ?? 0) || 0),
    musicTitle: typeof data.musicTitle === 'string' ? data.musicTitle : undefined,
    musicArtist: typeof data.musicArtist === 'string' ? data.musicArtist : undefined,
    musicUrl: typeof data.musicUrl === 'string' ? data.musicUrl : undefined,
    visibility:
      data.visibility === 'private' || data.visibility === 'friends' ? data.visibility : 'public',
    status: data.status === 'archived' || data.status === 'deleted' ? data.status : 'active',
    postType,
    photoUrls: rawPhotoUrls.length > 0 ? rawPhotoUrls : attachedPhotoUrl ? [attachedPhotoUrl] : undefined,
    attachedPhotoUrl: attachedPhotoUrl || undefined,
    textContent: typeof data.textContent === 'string' ? data.textContent : undefined,
    isTextOnPhoto: !!data.isTextOnPhoto,
    backgroundColor: typeof data.backgroundColor === 'string' ? data.backgroundColor : undefined,
    fontStyle: data.fontStyle,
    creator: data.creator && typeof data.creator === 'object'
      ? {
          id: data.creator.id || uid,
          uniqueId: data.creator.uniqueId || uid.slice(0, 8),
          displayName: data.creator.displayName || 'Alpha Creator',
          username: data.creator.username || 'creator',
          avatar: data.creator.avatar || '',
          level: Number(data.creator.level ?? 0),
          vipTier: Number(data.creator.vipTier ?? 0),
          isVerified: !!data.creator.isVerified,
          isAccountVerified: !!data.creator.isAccountVerified,
        }
      : {
          id: uid,
          uniqueId: uid.slice(0, 8),
          displayName: data.displayName || 'Alpha Creator',
          username: data.username || 'creator',
          avatar: data.avatar || '',
        },
  };
}

function decodeFirestoreRestValue(val: any): any {
  if (!val || typeof val !== 'object') return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('timestampValue' in val) return val.timestampValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    const arr = val.arrayValue?.values;
    return Array.isArray(arr) ? arr.map(decodeFirestoreRestValue) : [];
  }
  if ('mapValue' in val) {
    const fields = val.mapValue?.fields || {};
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = decodeFirestoreRestValue(v);
    }
    return out;
  }
  return undefined;
}

/**
 * Direct Cloud Firestore REST fallback to fetch active public reels if WebChannel/long-polling stalls.
 * Guarantees previously uploaded Moments videos remain accessible even on restricted mobile networks.
 */
export async function fetchPublicReelsViaRestFallback(limitCount = 150): Promise<Reel[]> {
  try {
    const projectId = firebaseConfig.projectId;
    const databaseId = firebaseConfig.firestoreDatabaseId || '(default)';
    const endpoint = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${databaseId}/documents:runQuery`;
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    try {
      const token = await auth.currentUser?.getIdToken?.(false);
      if (token) headers.Authorization = `Bearer ${token}`;
    } catch {
      // Public reels are readable without auth as well
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'reels' }],
          where: {
            compositeFilter: {
              op: 'AND',
              filters: [
                {
                  fieldFilter: {
                    field: { fieldPath: 'status' },
                    op: 'EQUAL',
                    value: { stringValue: 'active' },
                  },
                },
                {
                  fieldFilter: {
                    field: { fieldPath: 'visibility' },
                    op: 'EQUAL',
                    value: { stringValue: 'public' },
                  },
                },
              ],
            },
          },
          orderBy: [{ field: { fieldPath: 'createdAt' }, direction: 'DESCENDING' }],
          limit: limitCount,
        },
      }),
    });

    if (!res.ok) return [];
    const rows = await res.json();
    if (!Array.isArray(rows)) return [];

    const reels: Reel[] = [];
    for (const row of rows) {
      const docObj = row?.document;
      if (!docObj?.name || !docObj?.fields) continue;
      const docId = String(docObj.name).split('/').pop() || '';
      if (!docId) continue;
      const decoded: Record<string, any> = {};
      for (const [k, v] of Object.entries(docObj.fields)) {
        decoded[k] = decodeFirestoreRestValue(v);
      }
      reels.push(normalizeFirestoreReelDoc(docId, decoded));
    }
    return reels;
  } catch (err) {
    console.warn('Firestore REST reels fallback error:', err);
    return [];
  }
}

/**
 * Deduplicate and sort Moments reels newest-first without creating duplicates.
 */
export function mergeAndDeduplicateReels(lists: Reel[][]): Reel[] {
  const byKey = new Map<string, Reel>();
  const seenIds = new Set<string>();
  const seenUrls = new Set<string>();

  for (const list of lists) {
    for (const item of list) {
      if (!item || item.status === 'deleted') continue;
      const idKey = item.id;
      const mediaKey = item.videoKey || item.videoUrl || '';

      if (seenIds.has(idKey)) continue;
      if (mediaKey && !mediaKey.startsWith('text_') && seenUrls.has(mediaKey)) continue;

      seenIds.add(idKey);
      if (mediaKey) seenUrls.add(mediaKey);
      byKey.set(idKey, item);
    }
  }

  return Array.from(byKey.values()).sort((a, b) => {
    const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return (Number.isFinite(tb) ? tb : 0) - (Number.isFinite(ta) ? ta : 0);
  });
}

/**
 * Cache real Moments locally so cold startup shows real videos instantly without flashing mock clips.
 */
export function saveCachedReels(reels: Reel[]): void {
  if (typeof window === 'undefined' || !Array.isArray(reels) || reels.length === 0) return;
  try {
    const trimmed = reels.slice(0, 80);
    window.localStorage.setItem(CACHED_REELS_STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore storage quota errors
  }
}

export function loadCachedReels(): Reel[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CACHED_REELS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((r: any) => r && typeof r.id === 'string' && !r.id.startsWith('vid_'))
      .map((r: any) => normalizeFirestoreReelDoc(r.id, r));
  } catch {
    return [];
  }
}

/**
 * Non-destructive Moments Recovery Loader:
 * 1. Fetches all active public reels (Firestore SDK + REST fallback)
 * 2. Fetches the signed-in user's own reels (including private, friends, or missing createdAt)
 * 3. Safely scans legacy collections (`moments`, `posts`, `videos`, `shortVideos`, `videoPosts`,
 *    `userReels`, `userMoments`, and `users/{uid}/{reels,moments,posts,videos}`) if signed in.
 */
export async function recoverAllMomentsForUser(uid?: string): Promise<Reel[]> {
  const buckets: Reel[][] = [];

  // 1. Primary public reels via SDK, with immediate REST fallback
  let publicReels: Reel[] = [];
  try {
    const q = query(
      collection(db, 'reels'),
      where('status', '==', 'active'),
      where('visibility', '==', 'public'),
      orderBy('createdAt', 'desc'),
      limit(150)
    );
    const snap = await Promise.race([
      getDocs(q),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 5000)),
    ]);
    if (snap && snap.docs.length > 0) {
      publicReels = snap.docs.map((d) => normalizeFirestoreReelDoc(d.id, d.data()));
    }
  } catch {
    // fallback below
  }

  if (publicReels.length === 0) {
    publicReels = await fetchPublicReelsViaRestFallback(150);
  }
  if (publicReels.length > 0) {
    buckets.push(publicReels);
  }

  // 2. Signed-in user's own reels (recovers private, friends-only, or older docs missing orderBy fields)
  const effectiveUid = uid || auth.currentUser?.uid || '';
  if (effectiveUid && auth.currentUser) {
    try {
      const ownQuery = query(collection(db, 'reels'), where('uid', '==', effectiveUid), limit(100));
      const ownSnap = await Promise.race([
        getDocs(ownQuery),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 4500)),
      ]);
      if (ownSnap && ownSnap.docs.length > 0) {
        const ownReels = ownSnap.docs
          .map((d) => normalizeFirestoreReelDoc(d.id, d.data(), effectiveUid))
          .filter((r) => r.status !== 'deleted');
        buckets.push(ownReels);
      }
    } catch {
      // ignore non-critical error
    }

    // 3. Non-destructive scan of legacy collections (already read-allowed in firestore.rules)
    const legacyCollections = ['moments', 'posts', 'videos', 'shortVideos', 'videoPosts', 'userReels', 'userMoments'];
    const legacyUserSubs = ['reels', 'moments', 'posts', 'videos'];

    await Promise.allSettled([
      ...legacyCollections.map(async (colName) => {
        try {
          const snap = await getDocs(query(collection(db, colName), limit(40)));
          if (!snap.empty) {
            const recovered = snap.docs
              .map((d) => normalizeFirestoreReelDoc(d.id, d.data()))
              .filter((r) => r.status !== 'deleted' && (r.videoUrl || r.attachedPhotoUrl || r.textContent));
            if (recovered.length > 0) buckets.push(recovered);
          }
        } catch {
          // collection may not exist or rules restrict it; silently skip
        }
      }),
      ...legacyUserSubs.map(async (subName) => {
        try {
          const snap = await getDocs(query(collection(db, 'users', effectiveUid, subName), limit(40)));
          if (!snap.empty) {
            const recovered = snap.docs
              .map((d) => normalizeFirestoreReelDoc(d.id, d.data(), effectiveUid))
              .filter((r) => r.status !== 'deleted' && (r.videoUrl || r.attachedPhotoUrl || r.textContent));
            if (recovered.length > 0) buckets.push(recovered);
          }
        } catch {
          // silently skip
        }
      }),
    ]);
  }

  const merged = mergeAndDeduplicateReels(buckets);
  if (merged.length > 0) {
    saveCachedReels(merged);
  }
  return merged;
}

/**
 * Real-time subscription to active public reels from Firestore (with REST fallback safety net)
 */
export function subscribeToActiveReels(
  onUpdate: (reels: Reel[]) => void,
  limitCount = 150
) {
  const path = 'reels';
  let deliveredFromSnapshot = false;
  let disposed = false;

  // Safety net: if Firestore watch stream takes >4.5s on mobile networks, immediately serve via REST
  const restSafetyTimer = setTimeout(() => {
    if (!deliveredFromSnapshot && !disposed) {
      fetchPublicReelsViaRestFallback(limitCount).then((restReels) => {
        if (!disposed && !deliveredFromSnapshot && restReels.length > 0) {
          saveCachedReels(restReels);
          onUpdate(restReels);
        }
      });
    }
  }, 4500);

  const reelsQuery = query(
    collection(db, 'reels'),
    where('status', '==', 'active'),
    where('visibility', '==', 'public'),
    orderBy('createdAt', 'desc'),
    limit(limitCount)
  );

  const unsub = onSnapshot(
    reelsQuery,
    (snapshot) => {
      deliveredFromSnapshot = true;
      clearTimeout(restSafetyTimer);
      const reels: Reel[] = snapshot.docs.map((docSnap) =>
        normalizeFirestoreReelDoc(docSnap.id, docSnap.data())
      );
      if (reels.length > 0) {
        saveCachedReels(reels);
      }
      onUpdate(reels);
    },
    (error) => {
      console.warn('Reels real-time listener error, falling back to REST:', error);
      clearTimeout(restSafetyTimer);
      fetchPublicReelsViaRestFallback(limitCount).then((restReels) => {
        if (!disposed && restReels.length > 0) {
          saveCachedReels(restReels);
          onUpdate(restReels);
        }
      });
      handleSnapshotListenerError(error, OperationType.LIST, path);
    }
  );

  return () => {
    disposed = true;
    clearTimeout(restSafetyTimer);
    unsub();
  };
}

/**
 * Real-time subscription to a specific creator's public active reels so profile totals
 * (Likes, Comments, Views) stay live even if the creator's videos are older than the global feed window.
 */
export function subscribeToCreatorReels(
  creatorUid: string,
  onUpdate: (reels: Reel[]) => void
) {
  if (!creatorUid) {
    onUpdate([]);
    return () => {};
  }
  const path = 'reels';
  const isOwnCreator = auth.currentUser?.uid === creatorUid;
  const creatorQuery = isOwnCreator
    ? query(collection(db, 'reels'), where('uid', '==', creatorUid), limit(150))
    : query(
        collection(db, 'reels'),
        where('uid', '==', creatorUid),
        where('status', '==', 'active'),
        where('visibility', '==', 'public'),
        limit(150)
      );

  return onSnapshot(
    creatorQuery,
    (snapshot) => {
      const reels: Reel[] = snapshot.docs
        .map((docSnap) => normalizeFirestoreReelDoc(docSnap.id, docSnap.data(), creatorUid))
        .filter((r) => r.status !== 'deleted')
        .sort((a, b) => {
          const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return (Number.isFinite(tb) ? tb : 0) - (Number.isFinite(ta) ? ta : 0);
        });
      onUpdate(reels);
    },
    (error) => {
      console.warn('Creator reels real-time listener error:', error);
      handleSnapshotListenerError(error, OperationType.LIST, path);
    }
  );
}

/**
 * Increment views count on reel playback
 */
export async function incrementReelViews(reelId: string) {
  if (!reelId || reelId.startsWith('vid_')) return;
  try {
    await updateDoc(doc(db, 'reels', reelId), {
      viewsCount: increment(1),
    });
  } catch {
    // Non-critical
  }
}

/**
 * Increment shares count on reel share
 */
export async function incrementReelShares(reelId: string) {
  if (!reelId || reelId.startsWith('vid_')) return;
  try {
    await updateDoc(doc(db, 'reels', reelId), {
      sharesCount: increment(1),
    });
  } catch {
    // Non-critical
  }
}

/**
 * Like / Unlike a Reel in Firestore.
 */
export async function toggleReelLike(reelId: string, willLike: boolean) {
  if (!reelId || reelId.startsWith('vid_')) return;
  try {
    await updateDoc(doc(db, 'reels', reelId), {
      likesCount: increment(willLike ? 1 : -1),
    });
  } catch (error) {
    console.warn('Failed to toggle reel like in Firestore:', error);
  }
}

/**
 * Post comment on a Reel
 */
export async function addReelComment(
  reelId: string,
  text: string,
  user: { id: string; displayName: string; avatar: string }
) {
  if (!reelId || !text.trim()) return;

  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Must be signed in to comment');

  const commentData = {
    uid: currentUser.uid,
    user: user.displayName,
    avatar: user.avatar,
    text: text.trim(),
    createdAt: serverTimestamp(),
  };

  await addDoc(collection(db, 'reels', reelId, 'comments'), commentData);
  await updateDoc(doc(db, 'reels', reelId), {
    commentsCount: increment(1),
  }).catch(() => {});
}

/**
 * Subscribe to comments for a specific Reel
 */
export function subscribeToReelComments(
  reelId: string,
  onUpdate: (comments: Array<{ id: string; user: string; text: string; time: string; avatar?: string }>) => void
) {
  const commentsQuery = query(
    collection(db, 'reels', reelId, 'comments'),
    orderBy('createdAt', 'desc'),
    limit(50)
  );

  return onSnapshot(
    commentsQuery,
    (snapshot) => {
      const comments = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        let timeStr = 'Just now';
        if (d.createdAt?.toDate) {
          const diffMs = Date.now() - d.createdAt.toDate().getTime();
          const mins = Math.floor(diffMs / 60000);
          if (mins < 1) timeStr = 'Just now';
          else if (mins < 60) timeStr = `${mins}m ago`;
          else timeStr = `${Math.floor(mins / 60)}h ago`;
        }
        return {
          id: docSnap.id,
          user: d.user || 'User',
          avatar: d.avatar,
          text: d.text || '',
          time: timeStr,
        };
      });
      onUpdate(comments);
    },
    (err) => {
      console.warn('Comments listener error:', err);
    }
  );
}
