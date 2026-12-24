import { UnifiedGiftConfig } from '../types';

/**
 * Legacy hardcoded gift IDs that were previously bundled in code prior to v1.5.4.
 * Kept strictly as a read-only ID list so the one-time v1.5.4 catalog reset cleanly
 * purges old code-seeded gifts from Firestore without touching categories or criteria.
 */
export const LEGACY_CODE_SEEDED_GIFT_IDS: ReadonlySet<string> = new Set<string>([
  'test_gift_alpha_mate_10000',
  'sample_transparent_svg_crown',
  // Legacy static sticker gifts
  'gift_rose',
  'gift_ice_cream',
  'gift_heart',
  'gift_ring',
  'gift_crown',
  'gift_car',
  'gift_yacht',
  'gift_rocket',
  'gift_dragon',
  // Legacy animated pack gifts
  'gift_black_panther_3000',
  'gift_6337',
  'gift_6383',
  'gift_5645',
  'gift_6367',
  'gift_6334',
  'gift_5648',
  'gift_6347',
  'gift_6373',
  'gift_5848',
  'gift_6354',
  'gift_alpha_11562',
  'gift_alpha_10653',
  'gift_alpha_10648',
  'gift_alpha_10622',
  'gift_alpha_10592',
  'gift_alpha_10586',
  'gift_alpha_10577',
  'gift_alpha_10583',
  'gift_alpha_10604',
  'gift_alpha_10615',
  'gift_alpha_9649',
  'gift_alpha_9643',
  'gift_alpha_9646',
  'gift_alpha_9640',
  'gift_alpha_9655',
  'gift_alpha_9652',
  'gift_alpha_9658',
  'gift_alpha_10580',
]);

/**
 * Zero hardcoded animated gifts in code.
 * All gifts are managed exclusively by the Super Admin via the In-App Admin Gifting Console.
 */
export const ALPHA_MATE_10_ANIMATED_GIFTS: UnifiedGiftConfig[] = [];

export const ALPHA_MATE_10_GIFT_BY_ID: ReadonlyMap<string, UnifiedGiftConfig> = new Map();
