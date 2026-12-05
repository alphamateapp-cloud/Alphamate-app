import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowDownToLine,
  Share,
  PlusSquare,
  X,
  CheckCircle2,
  MoreVertical,
  Copy,
  Check,
  Smartphone,
} from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'compact' }) => {
  const { isInstallable, isInstalled, isAndroid, isIOS, isInAppBrowser, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Never show the web-app Install button inside an installed PWA or the native Android/iOS APK
  if (isInstalled) {
    if (variant === 'card') {
      return (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-3 py-2 text-xs font-semibold text-emerald-300">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>App installed — Ready on your device</span>
        </div>
      );
    }
    return null;
  }

  const handleInstallClick = async () => {
    if (installing) return;

    if (isInstallable) {
      setInstalling(true);
      try {
        const accepted = await install();
        if (accepted) {
          setShowGuideModal(false);
        }
      } finally {
        setInstalling(false);
      }
      return;
    }

    // Fallback: show tailored install instructions (iOS Safari, In-App Browser, or Android Chrome menu)
    setShowGuideModal(true);
  };

  const handleCopyAppLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Fallback copy via temporary input
      const input = document.createElement('input');
      input.value = window.location.origin;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const guideModal =
    showGuideModal && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            onClick={() => setShowGuideModal(false)}
          >
            <div
              className="w-full max-w-sm rounded-3xl bg-[#140D26] border border-[#A855F7]/35 p-5 shadow-2xl text-white space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-lg shadow-[#7928CA]/30 shrink-0">
                    <Smartphone className="w-4.5 h-4.5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-white leading-tight">
                      Install Alpha Mate
                    </h3>
                    <p className="text-[11px] text-zinc-400">
                      Add to your phone&apos;s home screen
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuideModal(false)}
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {isInstallable ? (
                <div className="space-y-3">
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Tap the button below to install Alpha Mate directly on your mobile device.
                  </p>
                  <button
                    type="button"
                    onClick={handleInstallClick}
                    disabled={installing}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] py-2.5 text-xs font-bold text-white shadow-lg shadow-[#7928CA]/30 hover:brightness-110 active:scale-[0.98] transition cursor-pointer disabled:opacity-60"
                  >
                    <ArrowDownToLine className="w-4 h-4" />
                    <span>{installing ? 'Installing...' : 'Install Alpha Mate Now'}</span>
                  </button>
                </div>
              ) : isInAppBrowser ? (
                <div className="space-y-3 text-xs text-zinc-300 leading-relaxed">
                  <div className="flex items-start gap-2.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3">
                    <MoreVertical className="w-4 h-4 text-[#C084FC] shrink-0 mt-0.5" />
                    <p>
                      1. Tap the menu (<strong className="text-white">⋮</strong> or{' '}
                      <strong className="text-white">⋯</strong>) and choose{' '}
                      <strong className="text-white">
                        Open in {isIOS ? 'Safari' : 'Chrome'}
                      </strong>
                      .
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3">
                    <ArrowDownToLine className="w-4 h-4 text-[#EC4899] shrink-0 mt-0.5" />
                    <p>
                      2. Then tap <strong className="text-white">Install</strong> at the top of the
                      Home page to add Alpha Mate to your phone.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAppLink}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 py-2.5 text-xs font-bold text-white transition cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Link Copied! Open in Browser</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy App Link</span>
                      </>
                    )}
                  </button>
                </div>
              ) : isIOS ? (
                <div className="space-y-2.5 text-xs text-zinc-300 leading-relaxed">
                  <div className="flex items-start gap-2.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3">
                    <Share className="w-4 h-4 text-[#C084FC] shrink-0 mt-0.5" />
                    <p>
                      1. Tap the <strong className="text-white">Share</strong> icon in Safari&apos;s
                      bottom bar.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3">
                    <PlusSquare className="w-4 h-4 text-[#EC4899] shrink-0 mt-0.5" />
                    <p>
                      2. Tap <strong className="text-white">Add to Home Screen</strong>, then tap{' '}
                      <strong className="text-white">Add</strong>.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 text-xs text-zinc-300 leading-relaxed">
                  <div className="flex items-start gap-2.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3">
                    <MoreVertical className="w-4 h-4 text-[#C084FC] shrink-0 mt-0.5" />
                    <p>
                      1. Tap the browser menu (<strong className="text-white">⋮</strong>) in the
                      top-right corner{isAndroid ? ' of Chrome' : ''}.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3">
                    <ArrowDownToLine className="w-4 h-4 text-[#EC4899] shrink-0 mt-0.5" />
                    <p>
                      2. Tap <strong className="text-white">Install app</strong> (or{' '}
                      <strong className="text-white">Add to Home screen</strong>) to install Alpha
                      Mate on your device.
                    </p>
                  </div>
                </div>
              )}

              {!isInstallable && (
                <button
                  type="button"
                  onClick={() => setShowGuideModal(false)}
                  className="w-full rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] py-2.5 text-xs font-bold text-white cursor-pointer"
                >
                  Got It
                </button>
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  if (variant === 'card') {
    return (
      <>
        <button
          type="button"
          onClick={handleInstallClick}
          disabled={installing}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#7928CA]/25 hover:brightness-110 active:scale-[0.98] transition cursor-pointer disabled:opacity-60"
        >
          <ArrowDownToLine className="w-4 h-4" />
          <span>{installing ? 'Opening Install...' : 'Install Alpha Mate App'}</span>
        </button>
        {guideModal}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        disabled={installing}
        title="Install Alpha Mate App"
        aria-label="Install Alpha Mate App"
        className="h-7.5 sm:h-8 px-2.5 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] border border-white/20 flex items-center gap-1 text-[11px] font-bold tracking-tight text-white hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-sm shadow-[#7928CA]/35 shrink-0 whitespace-nowrap disabled:opacity-60"
      >
        <ArrowDownToLine className="w-3.5 h-3.5 shrink-0 stroke-[2.4]" />
        <span>{installing ? '...' : 'Install'}</span>
      </button>
      {guideModal}
    </>
  );
};
