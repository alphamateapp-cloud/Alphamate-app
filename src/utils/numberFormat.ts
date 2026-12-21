/**
 * Compact numeric formatting utilities for Alpha Mate gifting, coins, diamonds,
 * rankings, and engagement stats.
 *
 * Requirement #2:
 * When gifting or coin/diamond amounts reach 1,000,000 (1 Million) or more,
 * display compactly as `1M`, `1.2M`, `2.5M`, etc., instead of long digit strings.
 */

export function formatGiftNumber(value: number | string | null | undefined): string {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return '0';
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';

  if (abs >= 1_000_000_000) {
    const scaled = (abs / 1_000_000_000).toFixed(abs >= 10_000_000_000 ? 1 : 2);
    return `${sign}${scaled.replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1')}B`;
  }

  if (abs >= 1_000_000) {
    const scaled = (abs / 1_000_000).toFixed(abs >= 10_000_000 ? 1 : 2);
    return `${sign}${scaled.replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1')}M`;
  }

  return Math.round(num).toLocaleString();
}

/**
 * Leaderboard score formatter:
 * Scores reaching 1,000,000+ always display with 1 decimal place in M format
 * (e.g., 1,000,000 -> 1.0M, 1,500,000 -> 1.5M, 2,000,000 -> 2.0M).
 */
export function formatLeaderboardScore(value: number | string | null | undefined): string {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return '0';
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';

  if (abs >= 1_000_000_000) {
    return `${sign}${(abs / 1_000_000_000).toFixed(1)}B`;
  }
  if (abs >= 1_000_000) {
    return `${sign}${(abs / 1_000_000).toFixed(1)}M`;
  }
  return Math.round(num).toLocaleString();
}

/**
 * Compact stat formatter (supports both K and M for dense UI badges/podiums).
 */
export function formatCompactNumber(value: number | string | null | undefined): string {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return '0';
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';

  if (abs >= 1_000_000_000) {
    const scaled = (abs / 1_000_000_000).toFixed(1).replace(/\.0$/, '');
    return `${sign}${scaled}B`;
  }
  if (abs >= 1_000_000) {
    const scaled = (abs / 1_000_000).toFixed(abs >= 10_000_000 ? 1 : 2);
    return `${sign}${scaled.replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1')}M`;
  }
  if (abs >= 10_000) {
    const scaled = (abs / 1_000).toFixed(1).replace(/\.0$/, '');
    return `${sign}${scaled}K`;
  }
  return Math.round(num).toLocaleString();
}

/** Official Alpha Mate economy constants (Unified Rs. 2.50 PKR Coin & Diamond parity) */
export const COIN_RATE_PKR = 2.5;
export const DIAMOND_RATE_PKR = 2.5;
export const GIFT_HOST_DIAMOND_SHARE = 0.6;
export const GIFT_APP_FEE_SHARE = 0.4;
export const MIN_WITHDRAWAL_DIAMONDS = 400; // 400 Diamonds × Rs. 2.50 = Rs. 1,000 PKR
export const MIN_WITHDRAWAL_PKR = 1000;
export const MIN_EXCHANGE_DIAMONDS = 10;
export const USD_TO_PKR_REFERENCE_RATE = 280;

export function calculateCoinPricePkr(coins: number): number {
  const safeCoins = Math.max(0, Math.floor(Number(coins) || 0));
  return Math.round(safeCoins * COIN_RATE_PKR * 100) / 100;
}

export function calculateDiamondValuePkr(diamonds: number): number {
  const safeDiamonds = Math.max(0, Math.floor(Number(diamonds) || 0));
  return Math.round(safeDiamonds * DIAMOND_RATE_PKR * 100) / 100;
}

export function calculateDiamondsFromPkr(pkr: number): number {
  const safePkr = Math.max(0, Number(pkr) || 0);
  if (!Number.isFinite(safePkr) || safePkr <= 0) return 0;
  return Math.floor(safePkr / DIAMOND_RATE_PKR);
}

export function formatPkr(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount * 100) / 100 : 0;
  const hasDecimals = Math.abs(safe - Math.round(safe)) > 0.001;
  return `Rs. ${safe.toLocaleString('en-US', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}
