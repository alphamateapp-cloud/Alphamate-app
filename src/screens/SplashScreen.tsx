import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

export const SplashScreen: React.FC = () => {
  const {
    setCurrentScreen,
    isAuthenticated,
    firebaseUser,
    firebaseAuthLoading,
    isEmailVerified,
    customLogoUrl,
  } = useApp();
  const [minDelayElapsed, setMinDelayElapsed] = useState(false);
  const [tapPending, setTapPending] = useState(false);
  const [logoFallbackIndex, setLogoFallbackIndex] = useState(0);

  const logoCandidates = [
    customLogoUrl,
    '/alpha-mate-logo-emblem.png',
    '/alpha-mate-logo-emblem.webp',
    '/app-icon.png',
  ].filter(Boolean) as string[];
  const logoSrc = logoCandidates[Math.min(logoFallbackIndex, logoCandidates.length - 1)] || '/alpha-mate-logo-emblem.png';

  const navigateNext = React.useCallback(() => {
    if (isAuthenticated && firebaseUser && isEmailVerified) {
      setCurrentScreen('home');
    } else {
      setCurrentScreen('welcome');
    }
  }, [isAuthenticated, firebaseUser, isEmailVerified, setCurrentScreen]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMinDelayElapsed(true);
    }, 1800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!firebaseAuthLoading && (minDelayElapsed || tapPending)) {
      navigateNext();
    }
  }, [firebaseAuthLoading, minDelayElapsed, tapPending, navigateNext]);

  const handleNextScreen = () => {
    if (!firebaseAuthLoading) {
      navigateNext();
    } else {
      setTapPending(true);
    }
  };

  return (
    <div
      onClick={handleNextScreen}
      data-keep-dark="true"
      className="relative flex h-full w-full cursor-pointer select-none flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#0C0618] via-[#090412] to-[#05020A] px-6"
      role="button"
      aria-label="Continue to Alpha Mate"
    >
      {/* Radiant multi-layered ambient stage glow */}
      <div className="pointer-events-none absolute left-1/2 top-[44%] h-[min(88vw,560px)] w-[min(88vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7928CA]/28 blur-[110px]" />
      <div className="pointer-events-none absolute left-1/2 top-[44%] h-[min(56vw,360px)] w-[min(56vw,360px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EC4899]/22 blur-[80px]" />
      <div className="pointer-events-none absolute left-1/2 top-[44%] h-[min(36vw,220px)] w-[min(36vw,220px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/12 blur-[60px]" />

      {/* Subtle starlight grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(216,180,254,0.5) 0.9px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Crisp, Clear Brand Emblem Card */}
      <div className="relative z-10 flex w-full max-w-md -translate-y-3 flex-col items-center text-center animate-fade-in">
        <div className="relative flex items-center justify-center">
          {/* Outer rotating luminous ring */}
          <div className="pointer-events-none absolute -inset-4 rounded-[38px] bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-amber-400 opacity-50 blur-xl animate-pulse" />
          <div className="relative rounded-[34px] p-[2.5px] bg-gradient-to-tr from-[#A855F7] via-[#EC4899] to-amber-300 shadow-[0_0_45px_rgba(236,72,153,0.45)]">
            <div className="rounded-[32px] bg-[#120824]/95 p-4 backdrop-blur-md flex items-center justify-center">
              <img
                src={logoSrc}
                alt="Alpha Mate official logo"
                onError={() => setLogoFallbackIndex((i) => i + 1)}
                className="relative z-10 h-[clamp(148px,42vw,196px)] w-[clamp(148px,42vw,196px)] rounded-[24px] object-contain drop-shadow-[0_6px_24px_rgba(168,85,247,0.65)]"
              />
            </div>
          </div>
        </div>

        {/* Brand Wordmark */}
        <h1 className="mt-7 text-center text-[clamp(32px,8.5vw,44px)] font-black leading-none tracking-[0.11em] text-white [text-shadow:0_4px_24px_rgba(168,85,247,0.55)]">
          ALPHA{' '}
          <span className="bg-gradient-to-r from-[#E9D5FF] via-[#EC4899] to-[#FBBF24] bg-clip-text text-transparent">
            MATE
          </span>
        </h1>
        <p className="mt-2.5 text-xs font-semibold tracking-[0.22em] uppercase text-purple-200/80">
          Live Audio Party · Moments · Gifts
        </p>

        {/* Smooth loading progress dots */}
        <div className="mt-9 flex items-center justify-center gap-2.5" aria-hidden="true">
          <span className="h-3 w-3 animate-bounce rounded-full bg-[#A855F7] [animation-delay:-0.3s]" />
          <span className="h-3 w-3 animate-bounce rounded-full bg-[#EC4899] [animation-delay:-0.15s]" />
          <span className="h-3 w-3 animate-bounce rounded-full bg-amber-300" />
        </div>
      </div>

      {/* Tap hint */}
      <div className="absolute bottom-7 z-10 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
        Tap anywhere to continue
      </div>
    </div>
  );
};
