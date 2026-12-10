import type { PartyMusicTrack } from '../types';

const DB_NAME = 'alphamate_gallery_music_v1';
const STORE_NAME = 'tracks';
const DB_VERSION = 1;

interface StoredAudioRecord {
  id: string;
  title: string;
  artist: string;
  durationSec: number;
  mimeType: string;
  sizeBytes: number;
  addedAtMs: number;
  blob: Blob;
}

const activeBlobUrls = new Map<string, string>();

function openMusicDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Could not open local music DB'));
  });
}

function getBlobUrlForRecord(rec: StoredAudioRecord): string {
  const existing = activeBlobUrls.get(rec.id);
  if (existing) return existing;
  const url = URL.createObjectURL(rec.blob);
  activeBlobUrls.set(rec.id, url);
  return url;
}

const MAX_LOCAL_AUDIO_BYTES = 80 * 1024 * 1024; // 80 MB safety cap

function probeAudioFile(file: File): Promise<{ valid: boolean; durationSec: number }> {
  return new Promise((resolve) => {
    if (!file || file.size <= 0 || file.size > MAX_LOCAL_AUDIO_BYTES) {
      resolve({ valid: false, durationSec: 0 });
      return;
    }
    try {
      const url = URL.createObjectURL(file);
      const audio = new Audio();
      let settled = false;
      const finish = (valid: boolean, durationSec: number) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try {
          audio.removeAttribute('src');
          URL.revokeObjectURL(url);
        } catch {}
        resolve({ valid, durationSec });
      };
      const timer = setTimeout(() => {
        // Some Android WebViews delay metadata on large valid files; allow if MIME/ext matched
        finish(true, 0);
      }, 3200);
      audio.preload = 'metadata';
      audio.onloadedmetadata = () => {
        const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? Math.round(audio.duration) : 0;
        finish(true, dur);
      };
      audio.onerror = () => {
        finish(false, 0);
      };
      audio.src = url;
    } catch {
      resolve({ valid: false, durationSec: 0 });
    }
  });
}

function cleanFileTitle(filename: string): string {
  const withoutExt = filename.replace(/\.[^/.]+$/, '');
  return withoutExt.replace(/[_-]+/g, ' ').trim() || 'My Audio Track';
}

export function formatLocalMusicDuration(sec: number): string {
  const safe = Math.max(0, Math.round(Number(sec) || 0));
  if (safe === 0) return 'Audio';
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export async function addGalleryAudioFilesDetailed(files: FileList | File[]): Promise<{
  added: PartyMusicTrack[];
  skippedNames: string[];
}> {
  const inputFiles = Array.from(files || []);
  const skippedNames: string[] = [];
  const validCandidates = inputFiles.filter((f) => {
    const ok = Boolean(
      f && (f.type.startsWith('audio/') || /\.(mp3|m4a|wav|ogg|aac|flac|opus|webm)$/i.test(f.name))
    );
    if (!ok && f?.name) skippedNames.push(f.name);
    return ok;
  });

  if (validCandidates.length === 0) {
    return { added: [], skippedNames };
  }

  const createdTracks: PartyMusicTrack[] = [];
  let db: IDBDatabase | null = null;
  try {
    db = await openMusicDb();
  } catch {
    db = null;
  }

  for (const file of validCandidates) {
    const probe = await probeAudioFile(file);
    if (!probe.valid) {
      skippedNames.push(file.name);
      continue;
    }

    const id = `local_audio_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const title = cleanFileTitle(file.name);
    const rec: StoredAudioRecord = {
      id,
      title,
      artist: 'My Device Gallery',
      durationSec: probe.durationSec,
      mimeType: file.type || 'audio/mpeg',
      sizeBytes: file.size,
      addedAtMs: Date.now(),
      blob: file,
    };

    if (db) {
      await new Promise<void>((resolve) => {
        try {
          const tx = db!.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put(rec);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        } catch {
          resolve();
        }
      });
    }

    const blobUrl = getBlobUrlForRecord(rec);
    createdTracks.push({
      id: rec.id,
      title: rec.title,
      artist: rec.artist,
      artworkUrl: '',
      streamUrl: blobUrl,
      durationSec: rec.durationSec || 30,
      source: 'local',
      isFullTrack: true,
    });
  }

  return { added: createdTracks, skippedNames };
}

export async function addGalleryAudioFiles(files: FileList | File[]): Promise<PartyMusicTrack[]> {
  const res = await addGalleryAudioFilesDetailed(files);
  return res.added;
}

export async function getLocalMusicBlobUrl(trackId: string): Promise<string | null> {
  if (!trackId) return null;
  const cached = activeBlobUrls.get(trackId);
  if (cached) return cached;
  try {
    const db = await openMusicDb();
    const rec = await new Promise<StoredAudioRecord | null>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(trackId);
      req.onsuccess = () => resolve((req.result as StoredAudioRecord) || null);
      req.onerror = () => resolve(null);
    });
    if (!rec || !rec.blob) return null;
    return getBlobUrlForRecord(rec);
  } catch {
    return null;
  }
}

export async function loadSavedGalleryAudioTracks(): Promise<PartyMusicTrack[]> {
  try {
    const db = await openMusicDb();
    const records = await new Promise<StoredAudioRecord[]>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve([]);
    });

    records.sort((a, b) => (b.addedAtMs || 0) - (a.addedAtMs || 0));
    return records.map((rec) => ({
      id: rec.id,
      title: rec.title,
      artist: rec.artist || 'My Device Gallery',
      artworkUrl: '',
      streamUrl: getBlobUrlForRecord(rec),
      durationSec: rec.durationSec || 0,
      source: 'local',
      isFullTrack: true,
    }));
  } catch {
    return [];
  }
}

export async function removeSavedGalleryAudioTrack(trackId: string): Promise<void> {
  const existingUrl = activeBlobUrls.get(trackId);
  if (existingUrl) {
    try {
      URL.revokeObjectURL(existingUrl);
    } catch {}
    activeBlobUrls.delete(trackId);
  }
  try {
    const db = await openMusicDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(trackId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}
