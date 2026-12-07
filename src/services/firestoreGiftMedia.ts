import { collection, doc, getDoc, getDocs } from 'firebase/firestore';
import { db } from './firebase';
import type { AdvancedGiftFormat } from '../types';

/**
 * Canonical virtual URI scheme representing a gift animation or thumbnail stored in
 * Firestore's shared `gift_media_assets/{assetId}` collection (with optional `chunks` subcollection).
 *
 * Used by the shared Alpha Mate Admin Panel when uploading WebM / MP4 / MOV / SVGA / GIF / SVG / PNG
 * assets directly into Firestore without requiring external object storage.
 */
export const FIRESTORE_GIFT_MEDIA_COLLECTION = 'gift_media_assets';
export const FIRESTORE_GIFT_MEDIA_SCHEME = 'firestore-asset://gift_media_assets/';

const ASSET_URI_PATTERNS: RegExp[] = [
  /^firestore-asset:\/\/gift_media_assets\/([^?#]+)/i,
  /^firestore:\/\/gift_media_assets\/([^?#]+)/i,
  /^firestore-media:\/\/(?:gift_media_assets\/)?([^?#]+)/i,
  /^firestore-chunk:\/\/(?:gift_media_assets\/)?([^?#]+)/i,
  /^gift-media-asset:\/\/([^?#]+)/i,
  /^gift-media:\/\/([^?#]+)/i,
  /^gift-asset:\/\/([^?#]+)/i,
  /^media-asset:\/\/([^?#]+)/i,
  /^asset:\/\/(?:gift_media_assets\/)?([^?#]+)/i,
  /^\/?gift_media_assets\/([^?#]+)/i,
];

export function toFirestoreGiftAssetUrl(assetId: string): string {
  const cleanId = parseFirestoreGiftAssetId(assetId) || String(assetId || '').trim();
  if (!cleanId) return '';
  return `${FIRESTORE_GIFT_MEDIA_SCHEME}${encodeURIComponent(cleanId)}`;
}

export function parseFirestoreGiftAssetId(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  for (const pattern of ASSET_URI_PATTERNS) {
    const match = trimmed.match(pattern);
    if (match && match[1]) {
      const candidate = match[1].replace(/\/+$/, '').trim();
      if (!candidate) continue;
      try {
        return decodeURIComponent(candidate);
      } catch {
        return candidate;
      }
    }
  }
  return null;
}

export function isFirestoreGiftAssetUrl(raw: unknown): boolean {
  return parseFirestoreGiftAssetId(raw) !== null;
}

export function normalizeFirestoreGiftAssetUrl(raw: unknown): string | null {
  const id = parseFirestoreGiftAssetId(raw);
  return id ? toFirestoreGiftAssetUrl(id) : null;
}

export function inferMimeTypeFromHints(
  mimeHint?: string | null,
  fileName?: string | null,
  formatHint?: string | null
): string {
  const mime = String(mimeHint || '').toLowerCase().trim();
  if (
    mime &&
    mime !== 'application/octet-stream' &&
    mime !== 'binary/octet-stream' &&
    (mime.startsWith('video/') || mime.startsWith('image/') || mime.includes('svga'))
  ) {
    return mime.split(';')[0].trim();
  }

  const fmt = String(formatHint || '').toLowerCase().trim();
  const lowerName = String(fileName || '').toLowerCase().trim();
  const combined = `${fmt} ${lowerName}`;

  if (fmt === 'webm' || lowerName.endsWith('.webm')) return 'video/webm';
  if (fmt === 'mp4' || lowerName.endsWith('.mp4')) return 'video/mp4';
  if (fmt === 'mov' || lowerName.endsWith('.mov')) return 'video/quicktime';
  if (fmt === 'gif' || lowerName.endsWith('.gif')) return 'image/gif';
  if (fmt === 'svg' || lowerName.endsWith('.svg')) return 'image/svg+xml';
  if (fmt === 'png' || lowerName.endsWith('.png')) return 'image/png';
  if (fmt === 'jpg' || fmt === 'jpeg' || lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')) {
    return 'image/jpeg';
  }
  if (fmt === 'webp' || lowerName.endsWith('.webp')) return 'image/webp';
  if (fmt === 'svga' || lowerName.endsWith('.svga') || combined.includes('svga')) {
    return 'application/octet-stream';
  }

  return mime || 'application/octet-stream';
}

export function sniffMimeTypeFromBytes(bytes: Uint8Array, fallbackMime = 'application/octet-stream'): string {
  if (!bytes || bytes.length < 4) return fallbackMime;
  const b0 = bytes[0];
  const b1 = bytes[1];
  const b2 = bytes[2];
  const b3 = bytes[3];

  // WebM / Matroska EBML header: 1A 45 DF A3
  if (b0 === 0x1a && b1 === 0x45 && b2 === 0xdf && b3 === 0xa3) {
    return 'video/webm';
  }
  // MP4 / MOV ISO BMFF ('ftyp' at offset 4)
  if (
    bytes.length >= 12 &&
    bytes[4] === 0x66 &&
    bytes[5] === 0x74 &&
    bytes[6] === 0x79 &&
    bytes[7] === 0x70
  ) {
    const brand = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]).toLowerCase();
    return brand === 'qt  ' ? 'video/quicktime' : 'video/mp4';
  }
  // PNG: 89 50 4E 47
  if (b0 === 0x89 && b1 === 0x50 && b2 === 0x4e && b3 === 0x47) {
    return 'image/png';
  }
  // GIF: GIF8
  if (b0 === 0x47 && b1 === 0x49 && b2 === 0x46 && b3 === 0x38) {
    return 'image/gif';
  }
  // JPEG: FF D8 FF
  if (b0 === 0xff && b1 === 0xd8 && b2 === 0xff) {
    return 'image/jpeg';
  }
  // WebP: RIFF....WEBP
  if (
    bytes.length >= 12 &&
    b0 === 0x52 &&
    b1 === 0x49 &&
    b2 === 0x46 &&
    b3 === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'image/webp';
  }
  // SVG text check
  try {
    const head = new TextDecoder('utf-8', { fatal: false })
      .decode(bytes.subarray(0, Math.min(256, bytes.length)))
      .trim()
      .toLowerCase();
    if (head.startsWith('<svg') || (head.startsWith('<?xml') && head.includes('<svg'))) {
      return 'image/svg+xml';
    }
  } catch {
    // ignore text decode errors
  }

  return fallbackMime;
}

function hasRecognizableMediaSignature(bytes: Uint8Array): boolean {
  if (!bytes || bytes.length < 4) return false;
  const sniffed = sniffMimeTypeFromBytes(bytes, '');
  if (sniffed) return true;
  // SVGA 2.0 zlib header (78 01 / 78 5E / 78 9C / 78 DA) or SVGA 1.0 ZIP (50 4B 03 04)
  if (bytes[0] === 0x78 && (bytes[1] === 0x01 || bytes[1] === 0x5e || bytes[1] === 0x9c || bytes[1] === 0xda)) {
    return true;
  }
  if (bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) {
    return true;
  }
  return false;
}

export function inferFormatFromMimeType(mimeType: string): AdvancedGiftFormat | undefined {
  const clean = String(mimeType || '').toLowerCase().split(';')[0].trim();
  if (clean === 'video/webm') return 'webm';
  if (clean === 'video/mp4') return 'mp4';
  if (clean === 'video/quicktime') return 'mov';
  if (clean === 'image/gif') return 'gif';
  if (clean === 'image/svg+xml') return 'svg';
  if (clean.includes('svga')) return 'svga';
  return undefined;
}

export function decodeBase64ToUint8Array(rawBase64: string): Uint8Array {
  let clean = rawBase64.trim();
  const dataHeaderIdx = clean.indexOf(',');
  if (clean.startsWith('data:') && dataHeaderIdx !== -1) {
    clean = clean.slice(dataHeaderIdx + 1);
  }
  // Remove whitespace and normalize URL-safe base64
  clean = clean.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
  const mod = clean.length % 4;
  if (mod === 2) clean += '==';
  else if (mod === 3) clean += '=';

  const binaryStr = atob(clean);
  const len = binaryStr.length;
  const out = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    out[i] = binaryStr.charCodeAt(i);
  }
  return out;
}

export function dataUriToBlob(dataUri: string): { blob: Blob; mimeType: string } | null {
  try {
    const trimmed = String(dataUri || '').trim();
    if (!trimmed.startsWith('data:')) return null;
    const commaIdx = trimmed.indexOf(',');
    if (commaIdx === -1) return null;

    const header = trimmed.slice(5, commaIdx);
    const payload = trimmed.slice(commaIdx + 1);
    const isBase64 = /;base64$/i.test(header) || header.toLowerCase().includes(';base64');
    const rawMime = header.split(';')[0]?.trim() || 'application/octet-stream';

    if (isBase64) {
      const bytes = decodeBase64ToUint8Array(payload);
      const mimeType = sniffMimeTypeFromBytes(bytes, rawMime);
      const copy = new Uint8Array(bytes.byteLength);
      copy.set(bytes);
      return { blob: new Blob([copy.buffer], { type: mimeType }), mimeType };
    }

    const decodedText = decodeURIComponent(payload);
    return {
      blob: new Blob([decodedText], { type: rawMime || 'text/plain;charset=utf-8' }),
      mimeType: rawMime || 'text/plain',
    };
  } catch {
    return null;
  }
}

function concatUint8Arrays(parts: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const part of parts) {
    total += part.byteLength;
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    merged.set(part, offset);
    offset += part.byteLength;
  }
  return merged;
}

function extractChunkOrder(docId: string, data: Record<string, any>, fallbackIndex: number): number {
  const numericCandidates = [
    data.index,
    data.chunkIndex,
    data.order,
    data.seq,
    data.sequence,
    data.part,
    data.partIndex,
    data.chunkNumber,
    data.number,
  ];
  for (const cand of numericCandidates) {
    const n = Number(cand);
    if (Number.isFinite(n)) return n;
  }
  const idDigits = docId.match(/(\d+)$/);
  if (idDigits && idDigits[1]) {
    const parsed = Number(idDigits[1]);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallbackIndex;
}

function extractChunkPayload(data: Record<string, any>): string | Uint8Array | null {
  const candidates = [
    data.data,
    data.chunk,
    data.chunkData,
    data.base64,
    data.base64Chunk,
    data.content,
    data.payload,
    data.bytes,
    data.binary,
    data.value,
    data.text,
  ];
  for (const cand of candidates) {
    if (typeof cand === 'string' && cand.length > 0) {
      return cand;
    }
    if (cand instanceof Uint8Array && cand.byteLength > 0) {
      return cand;
    }
    if (cand && typeof (cand as { toUint8Array?: () => Uint8Array }).toUint8Array === 'function') {
      const bytes = (cand as { toUint8Array: () => Uint8Array }).toUint8Array();
      if (bytes && bytes.byteLength > 0) return bytes;
    }
  }
  return null;
}

function decodeStringChunksToBytes(
  chunks: string[],
  preferPerChunk = false
): { bytes: Uint8Array; headerMime?: string } | null {
  if (chunks.length === 0) return null;

  let headerMime: string | undefined;
  const cleanedChunks = chunks.map((chunk, idx) => {
    let s = chunk.trim();
    if (idx === 0 && s.startsWith('data:')) {
      const match = s.match(/^data:([^;,\s]+)(?:;base64)?,/i);
      if (match && match[1]) {
        headerMime = match[1].toLowerCase().trim();
      }
      const commaIdx = s.indexOf(',');
      if (commaIdx !== -1) {
        s = s.slice(commaIdx + 1);
      }
    }
    return s;
  });

  // Detect whether intermediate chunks contain `=` base64 padding (meaning each chunk was independently base64-encoded)
  const intermediateHasPadding = cleanedChunks
    .slice(0, Math.max(0, cleanedChunks.length - 1))
    .some((c) => c.trim().endsWith('='));

  const tryConcatenated = (): Uint8Array | null => {
    try {
      const joined = cleanedChunks.join('');
      if (!joined) return null;
      return decodeBase64ToUint8Array(joined);
    } catch {
      return null;
    }
  };

  const tryPerChunk = (): Uint8Array | null => {
    try {
      const arrays: Uint8Array[] = [];
      for (const c of cleanedChunks) {
        if (!c) continue;
        arrays.push(decodeBase64ToUint8Array(c));
      }
      if (arrays.length === 0) return null;
      return concatUint8Arrays(arrays);
    } catch {
      return null;
    }
  };

  if (preferPerChunk || intermediateHasPadding) {
    const perChunkBytes = tryPerChunk();
    if (perChunkBytes && perChunkBytes.byteLength > 0) {
      return { bytes: perChunkBytes, headerMime };
    }
    const concatBytes = tryConcatenated();
    if (concatBytes && concatBytes.byteLength > 0) {
      return { bytes: concatBytes, headerMime };
    }
    return null;
  }

  const concatBytes = tryConcatenated();
  if (concatBytes && concatBytes.byteLength > 0) {
    if (hasRecognizableMediaSignature(concatBytes) || chunks.length === 1) {
      return { bytes: concatBytes, headerMime };
    }
    // Verify if per-chunk decoding yields a recognizable media container header
    const perChunkBytes = tryPerChunk();
    if (perChunkBytes && perChunkBytes.byteLength > 0 && hasRecognizableMediaSignature(perChunkBytes)) {
      return { bytes: perChunkBytes, headerMime };
    }
    return { bytes: concatBytes, headerMime };
  }

  const perChunkBytes = tryPerChunk();
  if (perChunkBytes && perChunkBytes.byteLength > 0) {
    return { bytes: perChunkBytes, headerMime };
  }
  return null;
}

export interface LoadedFirestoreGiftMedia {
  blob?: Blob;
  remoteUrl?: string;
  mimeType: string;
  fileName?: string;
  format?: AdvancedGiftFormat;
}

/**
 * Loads and reassembles a gift media asset stored in Firestore `gift_media_assets/{assetId}`
 * (supporting both inline payloads and chunked `gift_media_assets/{assetId}/chunks/*` subcollections).
 */
export async function loadFirestoreGiftMediaAsset(
  assetIdOrUrl: string
): Promise<LoadedFirestoreGiftMedia | null> {
  const assetId = parseFirestoreGiftAssetId(assetIdOrUrl) || String(assetIdOrUrl || '').trim();
  if (!assetId) return null;

  try {
    const metaRef = doc(db, FIRESTORE_GIFT_MEDIA_COLLECTION, assetId);
    const metaSnap = await getDoc(metaRef);
    const meta: Record<string, any> = metaSnap.exists() ? (metaSnap.data() as Record<string, any>) : {};

    const fileName = String(
      meta.fileName || meta.filename || meta.originalFileName || meta.name || ''
    ).trim();
    const formatHint = String(meta.format || meta.animationFormat || meta.ext || meta.extension || '')
      .toLowerCase()
      .replace(/^\./, '')
      .trim();
    const baseMime = inferMimeTypeFromHints(
      meta.mimeType || meta.contentType || meta.type || meta.fileType,
      fileName,
      formatHint
    );

    // 1. If the asset doc redirects to an external HTTPS download URL, return it so caller can fetch & cache
    const redirectUrl = [meta.downloadUrl, meta.url, meta.fileUrl, meta.publicUrl, meta.storageUrl].find(
      (u) => typeof u === 'string' && /^https?:\/\//i.test(u.trim())
    );
    if (typeof redirectUrl === 'string' && redirectUrl.trim()) {
      return {
        remoteUrl: redirectUrl.trim(),
        mimeType: baseMime,
        fileName: fileName || undefined,
        format: inferFormatFromMimeType(baseMime),
      };
    }

    // 2. Check inline single-document payload (data URI, base64, or Firestore Bytes)
    const inlinePayload = extractChunkPayload({
      data: meta.dataUrl || meta.base64Data || meta.data || meta.base64 || meta.content || meta.payload,
      bytes: meta.bytes || meta.binary,
    });
    const declaredChunks = Number(meta.chunkCount ?? meta.totalChunks ?? meta.chunksCount ?? 0);

    if (inlinePayload && (!Number.isFinite(declaredChunks) || declaredChunks <= 1)) {
      if (inlinePayload instanceof Uint8Array) {
        const mimeType = sniffMimeTypeFromBytes(inlinePayload, baseMime);
        const copy = new Uint8Array(inlinePayload.byteLength);
        copy.set(inlinePayload);
        return {
          blob: new Blob([copy.buffer], { type: mimeType }),
          mimeType,
          fileName: fileName || undefined,
          format: inferFormatFromMimeType(mimeType),
        };
      }
      if (inlinePayload.startsWith('data:')) {
        const decoded = dataUriToBlob(inlinePayload);
        if (decoded && decoded.blob.size > 0) {
          return {
            blob: decoded.blob,
            mimeType: decoded.mimeType || baseMime,
            fileName: fileName || undefined,
            format: inferFormatFromMimeType(decoded.mimeType || baseMime),
          };
        }
      } else {
        const bytes = decodeBase64ToUint8Array(inlinePayload);
        if (bytes.byteLength > 0) {
          const mimeType = sniffMimeTypeFromBytes(bytes, baseMime);
          const copy = new Uint8Array(bytes.byteLength);
          copy.set(bytes);
          return {
            blob: new Blob([copy.buffer], { type: mimeType }),
            mimeType,
            fileName: fileName || undefined,
            format: inferFormatFromMimeType(mimeType),
          };
        }
      }
    }

    // 3. Check inline `chunks` array on parent document
    if (Array.isArray(meta.chunks) && meta.chunks.length > 0) {
      const normalizedEntries = meta.chunks
        .map((entry: any, idx: number) => {
          if (typeof entry === 'string') return { order: idx, payload: entry as string | Uint8Array };
          if (entry && typeof entry === 'object') {
            const payload = extractChunkPayload(entry);
            if (payload) return { order: extractChunkOrder(String(idx), entry, idx), payload };
          }
          return null;
        })
        .filter((x): x is { order: number; payload: string | Uint8Array } => x !== null)
        .sort((a, b) => a.order - b.order);

      if (normalizedEntries.length > 0) {
        const allBinary = normalizedEntries.every((e) => e.payload instanceof Uint8Array);
        if (allBinary) {
          const merged = concatUint8Arrays(normalizedEntries.map((e) => e.payload as Uint8Array));
          const mimeType = sniffMimeTypeFromBytes(merged, baseMime);
          const copy = new Uint8Array(merged.byteLength);
          copy.set(merged);
          return {
            blob: new Blob([copy.buffer], { type: mimeType }),
            mimeType,
            fileName: fileName || undefined,
            format: inferFormatFromMimeType(mimeType),
          };
        }
        const strChunks = normalizedEntries
          .filter((e) => typeof e.payload === 'string')
          .map((e) => e.payload as string);
        const decoded = decodeStringChunksToBytes(
          strChunks,
          meta.chunkMode === 'binary' || meta.encoding === 'chunk-base64'
        );
        if (decoded && decoded.bytes.byteLength > 0) {
          const mimeType = sniffMimeTypeFromBytes(decoded.bytes, decoded.headerMime || baseMime);
          const copy = new Uint8Array(decoded.bytes.byteLength);
          copy.set(decoded.bytes);
          return {
            blob: new Blob([copy.buffer], { type: mimeType }),
            mimeType,
            fileName: fileName || undefined,
            format: inferFormatFromMimeType(mimeType),
          };
        }
      }
    }

    // 4. Read `gift_media_assets/{assetId}/chunks` subcollection and reassemble in numeric order
    const chunksSnap = await getDocs(
      collection(db, FIRESTORE_GIFT_MEDIA_COLLECTION, assetId, 'chunks')
    );
    if (chunksSnap.empty) {
      return null;
    }

    const orderedChunks: Array<{ order: number; payload: string | Uint8Array }> = [];
    let fallbackIdx = 0;
    chunksSnap.forEach((chunkDoc) => {
      const chunkData = chunkDoc.data() as Record<string, any> | undefined;
      if (!chunkData) return;
      const payload = extractChunkPayload(chunkData);
      if (!payload) return;
      orderedChunks.push({
        order: extractChunkOrder(chunkDoc.id, chunkData, fallbackIdx),
        payload,
      });
      fallbackIdx += 1;
    });

    if (orderedChunks.length === 0) {
      return null;
    }

    orderedChunks.sort((a, b) => a.order - b.order);

    const hasAnyBinary = orderedChunks.some((c) => c.payload instanceof Uint8Array);
    if (hasAnyBinary) {
      const parts: Uint8Array[] = [];
      for (const item of orderedChunks) {
        if (item.payload instanceof Uint8Array) {
          parts.push(item.payload);
        } else {
          parts.push(decodeBase64ToUint8Array(item.payload));
        }
      }
      const merged = concatUint8Arrays(parts);
      if (merged.byteLength === 0) return null;
      const mimeType = sniffMimeTypeFromBytes(merged, baseMime);
      const copy = new Uint8Array(merged.byteLength);
      copy.set(merged);
      return {
        blob: new Blob([copy.buffer], { type: mimeType }),
        mimeType,
        fileName: fileName || undefined,
        format: inferFormatFromMimeType(mimeType),
      };
    }

    const stringParts = orderedChunks.map((c) => c.payload as string);
    const decoded = decodeStringChunksToBytes(
      stringParts,
      meta.chunkMode === 'binary' || meta.encoding === 'chunk-base64'
    );
    if (!decoded || decoded.bytes.byteLength === 0) {
      return null;
    }

    const finalMime = sniffMimeTypeFromBytes(decoded.bytes, decoded.headerMime || baseMime);
    const copy = new Uint8Array(decoded.bytes.byteLength);
    copy.set(decoded.bytes);
    return {
      blob: new Blob([copy.buffer], { type: finalMime }),
      mimeType: finalMime,
      fileName: fileName || undefined,
      format: inferFormatFromMimeType(finalMime),
    };
  } catch (err) {
    console.warn(`[FirestoreGiftMedia] Failed to load asset "${assetId}":`, err);
    return null;
  }
}
