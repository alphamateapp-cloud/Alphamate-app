import React, { useEffect, useState } from 'react';
import { Gift } from '../../types';
import {
  downloadMediaUrlToCache,
  getCachedGiftMediaUrlSync,
  subscribeGiftMediaCache,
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

    let cancelled = false;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;

    const syncFromCache = (): boolean => {
      const cached = getCachedGiftMediaUrlSync(thumbUrl);
      if (cached) {
        if (!cancelled) {
          setResolvedSrc(cached);
          setFailedUrl('');
        }
        return true;
      }
      return false;
    };

    const unsubCache = subscribeGiftMediaCache(() => {
      syncFromCache();
    });

    if (syncFromCache()) {
      return () => {
        cancelled = true;
        unsubCache();
      };
    }

    if (!isFirestoreThumb) {
      setResolvedSrc(thumbUrl);
      return () => {
        cancelled = true;
        unsubCache();
      };
    }

    setResolvedSrc('');
    const fetchThumb = (attempt: number) => {
      void downloadMediaUrlToCache(thumbUrl, `${gift.id}_thumb`).then((blobUrl) => {
        if (cancelled) return;
        if (blobUrl) {
          setResolvedSrc(blobUrl);
          setFailedUrl('');
        } else if (attempt === 0) {
          retryTimer = setTimeout(() => {
            if (!cancelled && !syncFromCache()) {
              fetchThumb(1);
            }
          }, 1800);
        }
      });
    };
    fetchThumb(0);

    return () => {
      cancelled = true;
      if (retryTimer) clearTimeout(retryTimer);
      unsubCache();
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
 * All gift animations auto-download and auto-retry silently in the background when
 * the app launches or a party room opens — no manual download/retry button needed.
 */
export const GiftCacheBadge: React.FC<GiftCacheBadgeProps> = React.memo(() => null);

interface GiftCacheBarProps {
  gifts: Gift[];
}

/**
 * Manual "Download All / Retry Failed" bar removed — all gifts auto-download silently.
 */
export const GiftCacheBar: React.FC<GiftCacheBarProps> = React.memo(() => null);
