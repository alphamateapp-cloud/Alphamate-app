import React, { useEffect, useState } from 'react';
import { Gift } from '../../types';
import {
  downloadMediaUrlToCache,
  getCachedGiftMediaUrlSync,
} from '../../services/giftMediaCache';
import { isFirestoreGiftAssetUrl, toFirestoreGiftAssetUrl } from '../../services/firestoreGiftMedia';
import { normalizeDeployedAssetRuntimeUrl } from '../../services/giftAnimationEngine';

/**
 * Resolves the PNG / static preview image URL for a gift so the Gift Box ALWAYS
 * shows the Admin-uploaded PNG picture instead of a generic gift box emoji.
 */
export function resolveGiftThumbUrl(gift: Gift | null | undefined): string {
  if (!gift) return '';
  const raw =
    gift.thumbnailUrl ||
    gift.advancedConfig?.thumbnailUrl ||
    gift.advancedConfig?.previewImageUrl ||
    (gift.advancedConfig?.thumbnailAssetId
      ? toFirestoreGiftAssetUrl(gift.advancedConfig.thumbnailAssetId)
      : '') ||
    '';
  return normalizeDeployedAssetRuntimeUrl(raw);
}

interface GiftIconImageProps {
  gift: Gift;
  className?: string;
  emojiClassName?: string;
}

/**
 * Renders the gift's uploaded PNG picture in the Gift Box & footer (supporting both
 * standard HTTP/bundled URLs and Firestore `gift_media_assets` chunked thumbnails),
 * falling back to the emoji icon only if no PNG exists or the image fails to load.
 */
export const GiftIconImage: React.FC<GiftIconImageProps> = React.memo(({
  gift,
  className = 'w-9 h-9 object-contain mb-1',
  emojiClassName = 'text-2xl mb-1',
}) => {
  const thumbUrl = resolveGiftThumbUrl(gift);
  const isFirestoreThumb = isFirestoreGiftAssetUrl(thumbUrl);
  const [resolvedSrc, setResolvedSrc] = useState<string>(() => {
    if (!thumbUrl) return '';
    const cached = getCachedGiftMediaUrlSync(thumbUrl);
    if (cached) return cached;
    return isFirestoreThumb ? '' : thumbUrl;
  });
  const [failedUrl, setFailedUrl] = useState<string>('');

  useEffect(() => {
    if (!thumbUrl) {
      setResolvedSrc('');
      return;
    }
    const cached = getCachedGiftMediaUrlSync(thumbUrl);
    if (cached) {
      setResolvedSrc(cached);
      return;
    }
    if (!isFirestoreThumb) {
      setResolvedSrc(thumbUrl);
      return;
    }

    let cancelled = false;
    setResolvedSrc('');
    void downloadMediaUrlToCache(thumbUrl, `${gift.id}_thumb`).then((blobUrl) => {
      if (!cancelled && blobUrl) {
        setResolvedSrc(blobUrl);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [thumbUrl, isFirestoreThumb, gift.id]);

  if (resolvedSrc && failedUrl !== resolvedSrc) {
    return (
      <img
        src={resolvedSrc}
        alt={gift.name}
        loading="lazy"
        decoding="async"
        draggable={false}
        onError={() => setFailedUrl(resolvedSrc)}
        className={className}
      />
    );
  }

  return <span className={emojiClassName}>{gift.icon || '🎁'}</span>;
});

interface GiftCacheBadgeProps {
  gift: Gift;
  cachedOverride?: boolean;
  downloadingOverride?: boolean;
  failedOverride?: boolean;
}

/**
 * Gift animations are now installed automatically in the background into persistent
 * Device Cache Storage (Cache API + IndexedDB) on app launch — no manual per-gift
 * download buttons are needed.
 */
export const GiftCacheBadge: React.FC<GiftCacheBadgeProps> = React.memo(() => null);

interface GiftCacheBarProps {
  gifts: Gift[];
}

/**
 * Manual "Download All" bar removed in favor of automatic TikTok-style background
 * Device Cache Storage installation right after app install/launch.
 */
export const GiftCacheBar: React.FC<GiftCacheBarProps> = React.memo(() => null);
