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

function probeAudioDuration(file: File): Promise<number> {
  return new Promise((resolve) => {
    try {
      const url = URL.createObjectURL(file);
      const audio = new Audio();
      const cleanup = () => {
        try {
          URL.revokeObjectURL(url);
        } catch {}
      };
      const timer = setTimeout(() => {
        cleanup();
        resolve(0);
      }, 2500);
      audio.preload = 'metadata';
      audio.onloadedmetadata = () => {
        clearTimeout(timer);
        const dur = Number.isFinite(audio.duration) ? Math.round(audio.duration) : 0;
        cleanup();
        resolve(dur);
      };
      audio.onerror = () => {
        clearTimeout(timer);
        cleanup();
        resolve(0);
      };
      audio.src = url;
    } catch {
      resolve(0);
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

export async function addGalleryAudioFiles(files: FileList | File[]): Promise<PartyMusicTrack[]> {
  const arr = Array.from(files || []).filter(
    (f) => f && (f.type.startsWith('audio/') || /\.(mp3|m4a|wav|ogg|aac|flac|opus|webm)$/i.test(f.name))
  );
  if (arr.length === 0) return [];

  const createdTracks: PartyMusicTrack[] = [];
  let db: IDBDatabase | null = null;
  try {
    db = await openMusicDb();
  } catch {
    db = null;
  }

  for (const file of arr) {
    const id = `local_audio_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const durationSec = await probeAudioDuration(file);
    const title = cleanFileTitle(file.name);
    const rec: StoredAudioRecord = {
      id,
      title,
      artist: 'My Device Gallery',
      durationSec,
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
      durationSec: rec.durationSec,
      source: 'local',
      isFullTrack: true,
    });
  }

  return createdTracks;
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
      coverUrl: '',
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
