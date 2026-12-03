import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';

const OFFICIAL_TRANSPARENT_LOGO = '/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png';

interface BokehParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  phase: number;
  alpha: number;
  hue: string;
}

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
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const logoCandidates = [
    customLogoUrl,
    OFFICIAL_TRANSPARENT_LOGO,
    '/alpha-mate-logo-emblem.png',
    '/alpha-mate-logo-emblem.webp',
  ].filter(Boolean) as string[];
  const logoSrc =
    logoCandidates[Math.min(logoFallbackIndex, logoCandidates.length - 1)] ||
    OFFICIAL_TRANSPARENT_LOGO;

  const navigateNext = React.useCallback(() => {
    if (isAuthenticated && firebaseUser && isEmailVerified) {
      setCurrentScreen('home');
    } else {
      setCurrentScreen('welcome');
    }
  }, [isAuthenticated, firebaseUser, isEmailVerified, setCurrentScreen]);

  // Allow the full double 3D flip + straight settle to play cleanly before entering the app
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMinDelayElapsed(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!firebaseAuthLoading && (minDelayElapsed || tapPending)) {
      navigateNext();
    }
  }, [firebaseAuthLoading, minDelayElapsed, tapPending, navigateNext]);

  // 60fps Live Wallpaper Canvas: flowing silk aurora waves + floating bokeh & stardust
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const palette = [
      'rgba(168, 85, 247, 1)', // royal violet
      'rgba(236, 72, 153, 1)', // luminous magenta
      'rgba(251, 191, 36, 1)', // crown gold
      'rgba(192, 132, 252, 1)', // soft lavender
      'rgba(56, 189, 248, 1)', // subtle starlight blue
    ];

    let particles: BokehParticle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(46, Math.max(24, Math.floor((width * height) / 14000)));
      particles = Array.from({ length: count }, (_, idx) => {
        const isBokeh = idx % 5 === 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: isBokeh ? 10 + Math.random() * 24 : 1.1 + Math.random() * 2.4,
          speedY: isBokeh ? 0.18 + Math.random() * 0.25 : 0.32 + Math.random() * 0.58,
          driftX: (Math.random() - 0.5) * 0.35,
          phase: Math.random() * Math.PI * 2,
          alpha: isBokeh ? 0.06 + Math.random() * 0.09 : 0.3 + Math.random() * 0.55,
          hue: palette[idx % palette.length],
        };
      });
    };

    resize();
    window.addEventListener('resize', resize);

    const drawRibbon = (
      t: number,
      baseY: number,
      amp: number,
      freq: number,
      speed: number,
      thickness: number,
      colorStart: string,
      colorMid: string,
      colorEnd: string
    ) => {
      ctx.save();
      ctx.beginPath();
      const step = Math.max(16, Math.floor(width / 28));
      for (let x = -step; x <= width + step; x += step) {
        const y =
          baseY +
          Math.sin(x * freq + t * speed) * amp +
          Math.cos(x * freq * 0.55 - t * speed * 0.7) * (amp * 0.45);
        if (x === -step) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(width + step, baseY + thickness);
      ctx.lineTo(-step, baseY + thickness);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, baseY - amp, width, baseY + thickness);
      grad.addColorStop(0, colorStart);
      grad.addColorStop(0.5, colorMid);
      grad.addColorStop(1, colorEnd);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    };

    const renderFrame = (now: number) => {
      const t = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Deep midnight cosmic backdrop
      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.42,
        10,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.82
      );
      bg.addColorStop(0, '#1C0B3A');
      bg.addColorStop(0.45, '#0D051F');
      bg.addColorStop(1, '#05020C');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Flowing live-wallpaper silk aurora ribbons
      drawRibbon(
        t,
        height * 0.34,
        32,
        0.0042,
        0.75,
        height * 0.28,
        'rgba(121, 40, 202, 0.0)',
        'rgba(168, 85, 247, 0.16)',
        'rgba(236, 72, 153, 0.0)'
      );
      drawRibbon(
        t + 2.4,
        height * 0.48,
        38,
        0.0036,
        -0.62,
        height * 0.3,
        'rgba(236, 72, 153, 0.0)',
        'rgba(236, 72, 153, 0.13)',
        'rgba(251, 191, 36, 0.0)'
      );
      drawRibbon(
        t + 4.8,
        height * 0.62,
        28,
        0.005,
        0.52,
        height * 0.24,
        'rgba(56, 189, 248, 0.0)',
        'rgba(139, 92, 246, 0.11)',
        'rgba(236, 72, 153, 0.0)'
      );

      // Rising bokeh orbs & twinkling starlight particles
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!prefersReduced) {
          p.y -= p.speedY;
          p.x += p.driftX + Math.sin(t * 0.9 + p.phase) * 0.2;
          if (p.y < -p.radius * 2) {
            p.y = height + p.radius * 2;
            p.x = Math.random() * width;
          }
          if (p.x < -p.radius * 2) p.x = width + p.radius;
          if (p.x > width + p.radius * 2) p.x = -p.radius;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(t * 2.2 + p.phase);
        const alpha = p.alpha * twinkle;

        if (p.radius > 6) {
          const orbGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          orbGrad.addColorStop(0, p.hue.replace(', 1)', `, ${alpha.toFixed(3)})`));
          orbGrad.addColorStop(1, p.hue.replace(', 1)', ', 0)'));
          ctx.fillStyle = orbGrad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.hue.replace(', 1)', `, ${alpha.toFixed(3)})`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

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
      className="relative flex h-full w-full cursor-pointer select-none flex-col items-center justify-center overflow-hidden bg-[#06030E] px-6 [-webkit-tap-highlight-color:transparent]"
      role="button"
      aria-label="Continue to Alpha Mate"
    >
      {/* Live Wallpaper Animated Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* GPU-Composited Drifting Aurora Blends (Seamless Merge Behind Logo) */}
      <div
        aria-hidden="true"
        className="animate-splash-aurora-a pointer-events-none absolute left-1/2 top-[38%] h-[min(92vw,540px)] w-[min(92vw,540px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.34) 0%, rgba(236,72,153,0.18) 46%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="animate-splash-aurora-b pointer-events-none absolute left-1/2 top-[48%] h-[min(74vw,420px)] w-[min(74vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[85px]"
        style={{
          background:
            'radial-gradient(circle, rgba(251,191,36,0.16) 0%, rgba(236,72,153,0.2) 48%, transparent 74%)',
        }}
      />

      {/* Center Stage: Pure Merged Transparent Logo (No Box/Frame) + ALPHA MATE Directly Below */}
      <div className="relative z-10 flex w-full max-w-sm -translate-y-4 flex-col items-center text-center">
        {/* Seamless Transparent Logo Container with 2x 3D Flip -> Upright Settle */}
        <div className="relative flex items-center justify-center">
          {/* Expanding luminous ripple ring behind the logo */}
          <div
            aria-hidden="true"
            className="animate-splash-halo pointer-events-none absolute h-[clamp(170px,46vw,230px)] w-[clamp(170px,46vw,230px)] rounded-full border border-[#EC4899]/30"
            style={{
              boxShadow: '0 0 36px rgba(168, 85, 247, 0.28), inset 0 0 28px rgba(236, 72, 153, 0.16)',
            }}
          />

          {/* Soft ambient illumination merging logo directly into live wallpaper */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[clamp(150px,40vw,210px)] w-[clamp(150px,40vw,210px)] rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(236,72,153,0.28) 0%, rgba(168,85,247,0.22) 52%, transparent 76%)',
            }}
          />

          {/* Idle levitation wrapper + 3D double flip logo */}
          <div className="animate-splash-logo-float relative z-10 flex items-center justify-center">
            <img
              src={logoSrc}
              alt="Alpha Mate"
              referrerPolicy="no-referrer"
              onError={() => setLogoFallbackIndex((i) => i + 1)}
              className="animate-splash-logo-flip h-auto w-[clamp(168px,48vw,232px)] max-h-[200px] object-contain select-none"
              style={{
                filter:
                  'drop-shadow(0 10px 28px rgba(168, 85, 247, 0.42)) drop-shadow(0 0 14px rgba(236, 72, 153, 0.28))',
              }}
            />
          </div>
        </div>

        {/* ALPHA MATE Brand Wordmark Directly Below Logo */}
        <div className="animate-splash-wordmark mt-6 flex flex-col items-center">
          <h1
            className="text-center text-[clamp(32px,9vw,44px)] font-black leading-none tracking-[0.12em] text-white"
            style={{
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              textShadow: '0 4px 26px rgba(168, 85, 247, 0.45)',
            }}
          >
            ALPHA{' '}
            <span className="bg-gradient-to-r from-[#F3E8FF] via-[#EC4899] to-[#FBBF24] bg-clip-text text-transparent">
              MATE
            </span>
          </h1>

          <div className="mt-2.5 flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-purple-200/80">
            <span>Live</span>
            <span aria-hidden="true" className="text-pink-400/80">·</span>
            <span>Party</span>
            <span aria-hidden="true" className="text-amber-300/80">·</span>
            <span>Social</span>
          </div>

          {/* Sleek Live Progress Track */}
          <div
            aria-hidden="true"
            className="mt-8 h-[3px] w-40 overflow-hidden rounded-full bg-white/10"
          >
            <div className="animate-splash-progress h-full w-full rounded-full bg-gradient-to-r from-[#A855F7] via-[#EC4899] to-[#FBBF24]" />
          </div>
        </div>
      </div>

      {/* Subtle Bottom Continue Cue */}
      <div className="absolute bottom-8 z-10 text-center text-[11px] font-medium tracking-[0.18em] uppercase text-purple-200/55">
        Tap anywhere to enter
      </div>
    </div>
  );
};
