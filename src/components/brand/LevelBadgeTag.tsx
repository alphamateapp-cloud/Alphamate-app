import React from 'react';
import { Crown, Star, Trophy, Award, Diamond } from 'lucide-react';
import { LevelBadgeIcon } from './LevelBadgeIcon';
import { MAX_LEVEL } from '../../data/levelData';

export interface LevelTierMeta {
  tierGroup: number; // 0 to 5
  name: string;
  minLevel: number;
  maxLevel: number;
  badgeSymbol: string;
  gradientBg: string;
  borderColor: string;
  glowShadow: string;
  textColor: string;
  icon: any;
  shapeStyle: string;
  starsCount: number;
  bannerText: string;
}

/**
 * 6 Distinct Level Badge Tiers for Levels 0 to 50:
 * - 0-9:   Bronze
 * - 10-19: Silver
 * - 20-29: Gold
 * - 30-39: Platinum
 * - 40-49: Master
 * - 50:    Legend (Final)
 */
export const LEVEL_50_TIERS: LevelTierMeta[] = [
  {
    tierGroup: 0,
    name: 'Bronze',
    minLevel: 0,
    maxLevel: 9,
    badgeSymbol: '🥉',
    gradientBg: 'from-[#8C5523] via-[#B46A34] to-[#593311]',
    borderColor: 'border-[#CD7F32]/80',
    glowShadow: 'shadow-[0_0_15px_rgba(205,127,50,0.45)]',
    textColor: 'text-amber-200',
    icon: Award,
    shapeStyle: 'rounded-xl',
    starsCount: 1,
    bannerText: 'BRONZE',
  },
  {
    tierGroup: 1,
    name: 'Silver',
    minLevel: 10,
    maxLevel: 19,
    badgeSymbol: '🥈',
    gradientBg: 'from-[#475569] via-[#94A3B8] to-[#334155]',
    borderColor: 'border-slate-200/90',
    glowShadow: 'shadow-[0_0_18px_rgba(226,232,240,0.55)]',
    textColor: 'text-white',
    icon: Star,
    shapeStyle: 'rounded-xl',
    starsCount: 2,
    bannerText: 'SILVER',
  },
  {
    tierGroup: 2,
    name: 'Gold',
    minLevel: 20,
    maxLevel: 29,
    badgeSymbol: '🥇',
    gradientBg: 'from-[#B45309] via-[#F59E0B] to-[#78350F]',
    borderColor: 'border-amber-300',
    glowShadow: 'shadow-[0_0_20px_rgba(245,158,11,0.6)]',
    textColor: 'text-yellow-100',
    icon: Trophy,
    shapeStyle: 'rounded-xl',
    starsCount: 3,
    bannerText: 'GOLD',
  },
  {
    tierGroup: 3,
    name: 'Platinum',
    minLevel: 30,
    maxLevel: 39,
    badgeSymbol: '💠',
    gradientBg: 'from-[#0369A1] via-[#0284C7] to-[#0C4A6E]',
    borderColor: 'border-sky-400',
    glowShadow: 'shadow-[0_0_22px_rgba(56,189,248,0.65)]',
    textColor: 'text-sky-100',
    icon: Diamond,
    shapeStyle: 'rounded-xl',
    starsCount: 4,
    bannerText: 'PLATINUM',
  },
  {
    tierGroup: 4,
    name: 'Master',
    minLevel: 40,
    maxLevel: 49,
    badgeSymbol: '👑',
    gradientBg: 'from-[#581C87] via-[#A855F7] to-[#F59E0B]',
    borderColor: 'border-amber-300',
    glowShadow: 'shadow-[0_0_32px_rgba(245,158,11,0.85)]',
    textColor: 'text-yellow-200',
    icon: Crown,
    shapeStyle: 'rounded-xl',
    starsCount: 5,
    bannerText: 'MASTER',
  },
  {
    tierGroup: 5,
    name: 'Legend',
    minLevel: 50,
    maxLevel: 50,
    badgeSymbol: '✨',
    gradientBg: 'from-[#4C0519] via-[#A855F7] to-[#F59E0B]',
    borderColor: 'border-yellow-300',
    glowShadow: 'shadow-[0_0_40px_rgba(251,191,36,0.95)]',
    textColor: 'text-yellow-200',
    icon: Crown,
    shapeStyle: 'rounded-xl',
    starsCount: 6,
    bannerText: 'LEGEND',
  },
];

// Backward-compatible alias
export const LEVEL_100_TIERS = LEVEL_50_TIERS;

export const getLevelTierMeta = (level: number): LevelTierMeta => {
  const safeLvl = Math.max(0, Math.min(MAX_LEVEL, Math.floor(level || 0)));
  if (safeLvl <= 9) return LEVEL_50_TIERS[0];
  if (safeLvl <= 19) return LEVEL_50_TIERS[1];
  if (safeLvl <= 29) return LEVEL_50_TIERS[2];
  if (safeLvl <= 39) return LEVEL_50_TIERS[3];
  if (safeLvl <= 49) return LEVEL_50_TIERS[4];
  return LEVEL_50_TIERS[5];
};

interface LevelBadgeTagProps {
  level: number;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'tag' | 'hero' | 'icon';
  className?: string;
  onClick?: () => void;
  showText?: boolean;
}

export const LevelBadgeTag: React.FC<LevelBadgeTagProps> = ({
  level,
  size = 'hero',
  className = '',
  onClick,
  showText = true,
}) => {
  const safeLvl = Math.max(0, Math.min(MAX_LEVEL, Math.floor(level || 0)));
  const tier = getLevelTierMeta(safeLvl);

  if (size === 'icon') {
    return (
      <div
        onClick={onClick}
        className={`inline-flex items-center justify-center cursor-pointer active:scale-95 transition-transform ${className}`}
        title={`Level ${safeLvl} • ${tier.name}`}
      >
        <LevelBadgeIcon level={safeLvl} size="sm" />
      </div>
    );
  }

  if (size === 'xs' || size === 'sm') {
    return (
      <div
        onClick={onClick}
        className={`inline-flex items-center gap-1 cursor-pointer select-none active:scale-95 transition-transform ${className}`}
        title={`Level ${safeLvl} • ${tier.name}`}
      >
        <LevelBadgeIcon level={safeLvl} size={size} />
      </div>
    );
  }

  if (size === 'hero') {
    return (
      <div
        onClick={onClick}
        className={`relative inline-flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-black/40 border border-white/10 hover:border-amber-400/40 shadow-lg cursor-pointer active:scale-95 transition-all select-none group ${className}`}
        title={`Level ${safeLvl} • ${tier.name} Tier Badge (Tap to view 0-50 roadmap)`}
      >
        <div className="relative shrink-0 transition-transform duration-300 group-hover:scale-105">
          <LevelBadgeIcon level={safeLvl} size="lg" />
        </div>

        {showText && (
          <div className="flex flex-col text-left leading-tight pr-1">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black text-white tracking-wide drop-shadow">
                Level {safeLvl}
              </span>
              <span className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-md text-amber-300 bg-amber-400/15 border border-amber-400/30 shadow-xs">
                {tier.bannerText}
              </span>
            </div>
            <span className="text-[10px] text-zinc-300 font-medium mt-0.5">
              {tier.name} Insignia →
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-xl bg-black/40 border border-white/10 hover:border-white/20 shadow-md cursor-pointer active:scale-95 transition-all select-none group ${className}`}
      title={`Level ${safeLvl} • ${tier.name}`}
    >
      <LevelBadgeIcon level={safeLvl} size="md" />
      {showText && (
        <div className="flex items-center gap-1">
          <span className="text-xs font-black text-white">Lv.{safeLvl}</span>
          <span className="text-[9px] font-bold text-amber-300 uppercase">
            {tier.bannerText}
          </span>
        </div>
      )}
    </div>
  );
};
