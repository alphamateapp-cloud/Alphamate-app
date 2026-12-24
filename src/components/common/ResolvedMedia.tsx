import React, { useEffect, useState } from 'react';
import { isFirestoreGiftAssetUrl } from '../../services/firestoreGiftMedia';
import { normalizeDeployedAssetRuntimeUrl } from '../../services/giftAnimationEngine';
import {
  downloadMediaUrlToCache,
  getCachedGiftMediaUrlSync,
  subscribeGiftMediaCache,
} from '../../services/giftMediaCache';

/**
 * Resolves any gift/media URL — including permanent `firestore-asset://gift_media_assets/{id}`
 * URIs — into a browser-playable `blob:` or HTTP URL.
 */
export function useResolvedMediaUrl(rawUrl?: string | null): string {
  const trimmed = String(rawUrl || '').trim();
  const isFirestoreAsset = isFirestoreGiftAssetUrl(trimmed);

  const [resolvedUrl, setResolvedUrl] = useState<string>(() => {
    if (!trimmed) return '';
    const cached = getCachedGiftMediaUrlSync(trimmed);
    if (cached) return cached;
    return isFirestoreAsset ? '' : normalizeDeployedAssetRuntimeUrl(trimmed);
  });

  useEffect(() => {
    if (!trimmed) {
      setResolvedUrl('');
      return;
    }

    const immediate = getCachedGiftMediaUrlSync(trimmed);
    if (immediate) {
      setResolvedUrl(immediate);
      return;
    }

    if (!isFirestoreAsset) {
      setResolvedUrl(normalizeDeployedAssetRuntimeUrl(trimmed));
      return;
    }

    let cancelled = false;
    setResolvedUrl('');

    const unsub = subscribeGiftMediaCache(() => {
      if (cancelled) return;
      const updated = getCachedGiftMediaUrlSync(trimmed);
      if (updated) {
        setResolvedUrl(updated);
      }
    });

    void downloadMediaUrlToCache(trimmed, 'admin_preview').then((blobUrl) => {
      if (!cancelled && blobUrl) {
        setResolvedUrl(blobUrl);
      }
    });

    return () => {
      cancelled = true;
      unsub();
    };
  }, [trimmed, isFirestoreAsset]);

  return resolvedUrl;
}

interface ResolvedMediaImgProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string | null;
  fallback?: React.ReactNode;
}

export const ResolvedMediaImg: React.FC<ResolvedMediaImgProps> = ({
  src,
  fallback = null,
  alt = '',
  ...imgProps
}) => {
  const resolved = useResolvedMediaUrl(src);
  if (!resolved) {
    return <>{fallback}</>;
  }
  return <img src={resolved} alt={alt} {...imgProps} />;
};

interface ResolvedMediaVideoProps extends Omit<React.VideoHTMLAttributes<HTMLVideoElement>, 'src'> {
  src?: string | null;
  fallback?: React.ReactNode;
}

export const ResolvedMediaVideo: React.FC<ResolvedMediaVideoProps> = ({
  src,
  fallback = null,
  ...videoProps
}) => {
  const resolved = useResolvedMediaUrl(src);
  if (!resolved) {
    return <>{fallback}</>;
  }
  return <video src={resolved} {...videoProps} />;
};
