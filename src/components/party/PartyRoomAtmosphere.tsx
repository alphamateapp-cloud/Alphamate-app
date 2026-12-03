import React, { useEffect, useState } from 'react';

export type PartyBackgroundTheme =
  | 'moon_express'
  | 'sakura_love'
  | 'golden_ride'
  | 'sunset_lantern'
  | 'pearl_shore'
  | 'rose_bicycle'
  | 'alpine_stag'
  | 'royal_peacock'
  | 'shell_bloom'
  | 'floral_rain'
  | 'meadow_bunny'
  | 'blossom_bunnies'
  | 'azure_wing'
  | 'sweet_tea';

export const DEFAULT_PARTY_BACKGROUND_THEME: PartyBackgroundTheme = 'moon_express';

export interface PartyBackgroundConfig {
  id: PartyBackgroundTheme;
  name: string;
  subtitle: string;
  imageUrl: string;
  fallbackGradient: string;
  imageClass: string;
  overlayGradient: string;
  ambientGlowClass: string;
  eqGradientClass: string;
  particleColors: string[];
  accentHex: string;
}

export const PARTY_BACKGROUND_CATALOG: PartyBackgroundConfig[] = [
  {
    id: 'moon_express',
    name: 'Moon Express',
    subtitle: 'Midnight cosmic train under silver moon',
    imageUrl: '/assets/party-backgrounds/moon_express.png',
    fallbackGradient: 'from-[#111938] via-[#12102C] to-[#060613]',
    imageClass: 'brightness-[0.90] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/15 via-transparent to-[#050411]/80',
    ambientGlowClass: 'from-indigo-500/20 via-purple-500/12 to-transparent',
    eqGradientClass: 'from-indigo-400 via-purple-400 to-sky-300',
    particleColors: ['bg-indigo-300', 'bg-purple-300', 'bg-sky-200', 'bg-amber-200'],
    accentHex: '#818CF8',
  },
  {
    id: 'sakura_love',
    name: 'Sakura Love',
    subtitle: 'Glowing rose couple & cherry blossoms',
    imageUrl: '/assets/party-backgrounds/sakura_love.png',
    fallbackGradient: 'from-[#2B1023] via-[#180A19] to-[#09030A]',
    imageClass: 'brightness-[0.90] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/15 via-transparent to-[#08030A]/80',
    ambientGlowClass: 'from-rose-500/20 via-pink-400/12 to-transparent',
    eqGradientClass: 'from-rose-500 via-pink-400 to-amber-200',
    particleColors: ['bg-pink-300', 'bg-rose-200', 'bg-amber-200', 'bg-white'],
    accentHex: '#F472B6',
  },
  {
    id: 'golden_ride',
    name: 'Golden Ride',
    subtitle: 'Warm golden hearts & twilight stroll',
    imageUrl: '/assets/party-backgrounds/golden_ride.png',
    fallbackGradient: 'from-[#281B0E] via-[#17100A] to-[#080504]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/15 via-transparent to-[#080503]/80',
    ambientGlowClass: 'from-amber-400/20 via-yellow-300/10 to-transparent',
    eqGradientClass: 'from-amber-500 via-yellow-300 to-orange-300',
    particleColors: ['bg-amber-200', 'bg-yellow-200', 'bg-orange-200', 'bg-white'],
    accentHex: '#FBBF24',
  },
  {
    id: 'sunset_lantern',
    name: 'Sunset Lantern',
    subtitle: 'Beach lantern & pink bougainvillea glow',
    imageUrl: '/assets/party-backgrounds/sunset_lantern.png',
    fallbackGradient: 'from-[#2E1720] via-[#18101C] to-[#09060E]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/20 via-transparent to-[#09060D]/80',
    ambientGlowClass: 'from-orange-400/20 via-pink-500/12 to-transparent',
    eqGradientClass: 'from-orange-400 via-rose-400 to-teal-300',
    particleColors: ['bg-orange-200', 'bg-pink-300', 'bg-teal-200', 'bg-amber-200'],
    accentHex: '#FB923C',
  },
  {
    id: 'pearl_shore',
    name: 'Pearl Shore',
    subtitle: 'Pink starfish, sea turtle & ocean pearls',
    imageUrl: '/assets/party-backgrounds/pearl_shore.png',
    fallbackGradient: 'from-[#182B36] via-[#1B1824] to-[#0A0810]',
    imageClass: 'brightness-[0.86] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/20 via-black/10 to-[#08070F]/82',
    ambientGlowClass: 'from-cyan-300/18 via-pink-300/12 to-transparent',
    eqGradientClass: 'from-cyan-400 via-pink-300 to-amber-100',
    particleColors: ['bg-cyan-200', 'bg-pink-200', 'bg-white', 'bg-sky-200'],
    accentHex: '#38BDF8',
  },
  {
    id: 'rose_bicycle',
    name: 'Rose Bicycle',
    subtitle: 'Crimson roses in misty blue pine woods',
    imageUrl: '/assets/party-backgrounds/rose_bicycle.png',
    fallbackGradient: 'from-[#102232] via-[#101826] to-[#060910]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/18 via-transparent to-[#060910]/82',
    ambientGlowClass: 'from-rose-500/20 via-sky-400/12 to-transparent',
    eqGradientClass: 'from-rose-500 via-red-400 to-sky-300',
    particleColors: ['bg-rose-300', 'bg-red-300', 'bg-sky-200', 'bg-white'],
    accentHex: '#F43F5E',
  },
  {
    id: 'alpine_stag',
    name: 'Alpine Stag',
    subtitle: 'Majestic mountain deer on snowy peak',
    imageUrl: '/assets/party-backgrounds/alpine_stag.png',
    fallbackGradient: 'from-[#10293B] via-[#0C1B29] to-[#050B12]',
    imageClass: 'brightness-[0.86] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/20 via-black/10 to-[#050B12]/82',
    ambientGlowClass: 'from-sky-400/20 via-amber-200/10 to-transparent',
    eqGradientClass: 'from-sky-400 via-cyan-300 to-amber-200',
    particleColors: ['bg-sky-200', 'bg-white', 'bg-cyan-200', 'bg-amber-200'],
    accentHex: '#60A5FA',
  },
  {
    id: 'royal_peacock',
    name: 'Royal Peacock',
    subtitle: 'Sapphire feathers by sunlit window',
    imageUrl: '/assets/party-backgrounds/royal_peacock.png',
    fallbackGradient: 'from-[#0B1E3D] via-[#0A182E] to-[#050A14]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/20 via-transparent to-[#050914]/82',
    ambientGlowClass: 'from-blue-500/20 via-emerald-400/12 to-transparent',
    eqGradientClass: 'from-blue-500 via-cyan-400 to-emerald-300',
    particleColors: ['bg-blue-300', 'bg-cyan-200', 'bg-emerald-300', 'bg-amber-200'],
    accentHex: '#3B82F6',
  },
  {
    id: 'shell_bloom',
    name: 'Shell Bloom',
    subtitle: 'Floral seashell floating on sunset water',
    imageUrl: '/assets/party-backgrounds/shell_bloom.png',
    fallbackGradient: 'from-[#2A162C] via-[#191124] to-[#090610]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/18 via-transparent to-[#090510]/82',
    ambientGlowClass: 'from-pink-400/20 via-amber-300/12 to-transparent',
    eqGradientClass: 'from-pink-400 via-rose-300 to-amber-200',
    particleColors: ['bg-pink-200', 'bg-amber-200', 'bg-rose-200', 'bg-white'],
    accentHex: '#EC4899',
  },
  {
    id: 'floral_rain',
    name: 'Floral Rain',
    subtitle: 'Pastel umbrella romance in soft rain',
    imageUrl: '/assets/party-backgrounds/floral_rain.png',
    fallbackGradient: 'from-[#1F182F] via-[#141024] to-[#070511]',
    imageClass: 'brightness-[0.86] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/20 via-black/10 to-[#070511]/82',
    ambientGlowClass: 'from-fuchsia-400/20 via-sky-300/12 to-transparent',
    eqGradientClass: 'from-fuchsia-400 via-pink-300 to-sky-300',
    particleColors: ['bg-pink-200', 'bg-purple-200', 'bg-sky-200', 'bg-white'],
    accentHex: '#D946EF',
  },
  {
    id: 'meadow_bunny',
    name: 'Meadow Bunny',
    subtitle: 'Golden bunny with butterfly & petals',
    imageUrl: '/assets/party-backgrounds/meadow_bunny.png',
    fallbackGradient: 'from-[#2A2014] via-[#1C1414] to-[#0B080A]',
    imageClass: 'brightness-[0.86] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/20 via-black/10 to-[#0B080A]/82',
    ambientGlowClass: 'from-amber-300/20 via-pink-400/12 to-transparent',
    eqGradientClass: 'from-amber-400 via-pink-400 to-fuchsia-300',
    particleColors: ['bg-amber-200', 'bg-pink-300', 'bg-yellow-200', 'bg-white'],
    accentHex: '#F59E0B',
  },
  {
    id: 'blossom_bunnies',
    name: 'Blossom Bunnies',
    subtitle: 'Cute pair under soft pink sakura sky',
    imageUrl: '/assets/party-backgrounds/blossom_bunnies.png',
    fallbackGradient: 'from-[#2A1424] via-[#1B0E1D] to-[#0A050D]',
    imageClass: 'brightness-[0.86] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/20 via-black/10 to-[#09040C]/82',
    ambientGlowClass: 'from-pink-400/20 via-rose-300/12 to-transparent',
    eqGradientClass: 'from-pink-500 via-rose-300 to-purple-300',
    particleColors: ['bg-pink-200', 'bg-rose-200', 'bg-white', 'bg-fuchsia-200'],
    accentHex: '#F472B6',
  },
  {
    id: 'azure_wing',
    name: 'Azure Wing',
    subtitle: 'Blue morpho butterfly on white blossom',
    imageUrl: '/assets/party-backgrounds/azure_wing.png',
    fallbackGradient: 'from-[#0D213B] via-[#0B172A] to-[#050A14]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/18 via-transparent to-[#050914]/82',
    ambientGlowClass: 'from-sky-400/22 via-blue-500/12 to-transparent',
    eqGradientClass: 'from-blue-500 via-sky-400 to-cyan-200',
    particleColors: ['bg-sky-300', 'bg-blue-300', 'bg-cyan-200', 'bg-white'],
    accentHex: '#0EA5E9',
  },
  {
    id: 'sweet_tea',
    name: 'Sweet Tea',
    subtitle: 'Pastel teacup with floating pink heart',
    imageUrl: '/assets/party-backgrounds/sweet_tea.png',
    fallbackGradient: 'from-[#221A30] via-[#171224] to-[#090710]',
    imageClass: 'brightness-[0.85] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/22 via-black/10 to-[#08060F]/82',
    ambientGlowClass: 'from-pink-400/20 via-violet-400/12 to-transparent',
    eqGradientClass: 'from-pink-400 via-purple-400 to-indigo-300',
    particleColors: ['bg-pink-200', 'bg-purple-200', 'bg-violet-200', 'bg-white'],
    accentHex: '#C084FC',
  },
];

export const VALID_PARTY_BACKGROUND_THEMES = new Set<string>(
  PARTY_BACKGROUND_CATALOG.map((item) => item.id)
);

export function isValidPartyBackgroundTheme(value: unknown): value is PartyBackgroundTheme {
  return typeof value === 'string' && VALID_PARTY_BACKGROUND_THEMES.has(value);
}

interface PartyRoomAtmosphereProps {
  isMusicPlaying?: boolean;
  theme?: PartyBackgroundTheme;
  customBackgroundUrl?: string | null;
  hostAvatar?: string;
}

const FLOATING_PARTICLES = [
  { top: '16%', left: '12%', size: 'w-1 h-1', dur: '4.4s' },
  { top: '24%', left: '84%', size: 'w-1.5 h-1.5', dur: '5.4s' },
  { top: '38%', left: '9%', size: 'w-1 h-1', dur: '3.9s' },
  { top: '44%', left: '91%', size: 'w-1.5 h-1.5', dur: '6.2s' },
  { top: '58%', left: '16%', size: 'w-1 h-1', dur: '4.8s' },
  { top: '67%', left: '82%', size: 'w-1 h-1', dur: '5.6s' },
];

export const PartyRoomAtmosphere: React.FC<PartyRoomAtmosphereProps> = ({
  isMusicPlaying = true,
  theme = DEFAULT_PARTY_BACKGROUND_THEME,
  customBackgroundUrl,
}) => {
  const [imageError, setImageError] = useState(false);

  const activeConfig =
    PARTY_BACKGROUND_CATALOG.find((item) => item.id === theme) || PARTY_BACKGROUND_CATALOG[0];

  const trimmedCustomUrl =
    typeof customBackgroundUrl === 'string' ? customBackgroundUrl.trim() : '';
  const isCustomActive = Boolean(trimmedCustomUrl);
  const resolvedImageSrc = isCustomActive ? trimmedCustomUrl : activeConfig.imageUrl;

  useEffect(() => {
    setImageError(false);
  }, [theme, resolvedImageSrc]);

  return (
    <div
      data-keep-dark="true"
      className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none bg-[#070311]"
    >
      {/* Curated dark fallback gradient (guarantees zero blank/broken background) */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${activeConfig.fallbackGradient} transition-colors duration-700`}
      />

      {/* ACTIVE BACKGROUND ARTWORK LAYER (Custom Gallery Photo or 14 PNG Themes) */}
      <div className="absolute inset-0 overflow-hidden">
        {resolvedImageSrc && !imageError && (
          <img
            key={`${isCustomActive ? 'custom' : activeConfig.id}-${resolvedImageSrc.slice(0, 80)}`}
            src={resolvedImageSrc}
            alt={isCustomActive ? 'Custom Party Room Background' : activeConfig.name}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
              isCustomActive ? 'brightness-[0.88] contrast-[1.04]' : activeConfig.imageClass
            }`}
          />
        )}

        {/* Balanced top/bottom readability scrim so seats & chat stay crystal clear */}
        <div
          className={`absolute inset-0 bg-gradient-to-b ${
            isCustomActive ? 'from-black/35 via-black/15 to-black/80' : activeConfig.overlayGradient
          } transition-all duration-700`}
        />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
      </div>

      {/* THEME-MATCHED AMBIENT STAGE LIGHTING */}
      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-72 bg-gradient-to-b ${activeConfig.ambientGlowClass} blur-3xl opacity-75 transition-all duration-700`}
      />

      {/* Subtle Theme-Matched Audio Equalizer Behind Host Seat */}
      <div className="absolute top-14 left-1/2 -translate-x-1/2 w-64 h-14 flex items-end justify-between px-6 opacity-25">
        {[24, 45, 68, 92, 54, 78, 36, 85, 96, 62, 48, 88, 70, 52, 34, 65, 82, 40].map((h, i) => (
          <div
            key={i}
            className={`w-1 rounded-full bg-gradient-to-t ${activeConfig.eqGradientClass}`}
            style={{
              height: isMusicPlaying ? `${h}%` : '18%',
              animation: isMusicPlaying
                ? `bounce ${0.65 + (i % 5) * 0.15}s infinite alternate ease-in-out`
                : 'none',
              animationDelay: `${(i * 0.08).toFixed(2)}s`,
            }}
          />
        ))}
      </div>

      {/* Delicate Theme-Matched Floating Atmospheric Particles */}
      <div className="absolute inset-0">
        {FLOATING_PARTICLES.map((pt, i) => {
          const colorClass = activeConfig.particleColors[i % activeConfig.particleColors.length];
          return (
            <div
              key={i}
              className={`absolute rounded-full ${pt.size} ${colorClass} shadow-[0_0_8px_currentColor] animate-float-heart opacity-55`}
              style={{
                top: pt.top,
                left: pt.left,
                animationDuration: pt.dur,
                animationDelay: `${i * 0.45}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
