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

/** Official Alpha Mate coin rate: Rs. 2.50 PKR per coin */
export const COIN_RATE_PKR = 2.5;

export function calculateCoinPricePkr(coins: number): number {
  const safeCoins = Math.max(0, Math.floor(Number(coins) || 0));
  return Math.round(safeCoins * COIN_RATE_PKR * 100) / 100;
}

export function formatPkr(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const hasDecimals = Math.abs(safe - Math.round(safe)) > 0.001;
  return `Rs. ${safe.toLocaleString('en-PK', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}
