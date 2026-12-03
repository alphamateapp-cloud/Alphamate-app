import React from 'react';

interface AlphaMateLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showTagline?: boolean;
  layout?: 'horizontal' | 'vertical';
  withGlow?: boolean;
  className?: string;
  variant?: 'emblem' | 'full';
  customLogoUrl?: string | null;
}

export const OFFICIAL_ALPHA_MATE_LOGO = '/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png';

export const AlphaMateLogo: React.FC<AlphaMateLogoProps> = ({
  size = 'md',
  showText = true,
  showTagline = false,
  layout = 'horizontal',
  withGlow = false,
  className = '',
  variant,
  customLogoUrl = null,
}) => {
  // Dimension scaling (preserves crisp natural aspect ratio of transparent AM crown emblem)
  const dimensions = {
    xs: { emblem: 26, text: 'text-xs font-black tracking-wider', tagline: 'text-[8px]', gap: 'gap-1.5' },
    sm: { emblem: 34, text: 'text-sm font-black tracking-widest', tagline: 'text-[9px]', gap: 'gap-2' },
    md: { emblem: 48, text: 'text-lg font-black tracking-widest', tagline: 'text-[10px]', gap: 'gap-2.5' },
    lg: { emblem: 76, text: 'text-2xl font-black tracking-widest', tagline: 'text-xs', gap: 'gap-3' },
    xl: { emblem: 120, text: 'text-3xl font-black tracking-widest', tagline: 'text-sm', gap: 'gap-3.5' },
  }[size];

  const emblemSrc = customLogoUrl || OFFICIAL_ALPHA_MATE_LOGO;
  const isVertical = layout === 'vertical' || variant === 'full';

  return (
    <div
      className={`inline-flex select-none [-webkit-tap-highlight-color:transparent] ${
        isVertical ? 'flex-col items-center text-center' : 'items-center'
      } ${dimensions.gap} ${className}`}
    >
      {/* Spotless Transparent AM Crown Emblem (No box, no dark smudge, no clipping) */}
      <div className="relative shrink-0 flex items-center justify-center">
        <img
          src={emblemSrc}
          alt="ALPHA MATE"
          referrerPolicy="no-referrer"
          draggable={false}
          style={{
            height: dimensions.emblem,
            width: 'auto',
            maxWidth: Math.round(dimensions.emblem * 1.28),
            filter: withGlow
              ? 'drop-shadow(0 3px 12px rgba(168, 85, 247, 0.34))'
              : 'none',
          }}
          className="relative z-10 object-contain select-none transition-transform duration-200 hover:scale-105"
        />
      </div>

      {/* Typography: "ALPHA MATE" rendered cleanly in native UI code */}
      {showText && (
        <div className={`flex flex-col ${isVertical ? 'items-center mt-1' : 'justify-center'} leading-none`}>
          <span
            className={`${dimensions.text} uppercase font-black text-[#140D26] dark:text-white whitespace-nowrap`}
            style={{
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            }}
          >
            ALPHA{' '}
            <span className="bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-[#F43F5E] dark:from-[#E9D5FF] dark:via-[#EC4899] dark:to-[#FBBF24] bg-clip-text text-transparent">
              MATE
            </span>
          </span>

          {showTagline && (
            <span
              className={`mt-1.5 font-bold tracking-[0.24em] text-[#7928CA] dark:text-[#C084FC] uppercase ${dimensions.tagline}`}
            >
              LIVE • PARTY • SOCIAL
            </span>
          )}
        </div>
      )}
    </div>
  );
};
