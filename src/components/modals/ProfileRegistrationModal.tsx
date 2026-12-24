import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User as UserIcon,
  AtSign,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Users,
  Loader2,
} from 'lucide-react';

/**
 * Lightweight fallback profile prompt (only shown if a legacy uncompleted email account signs in).
 * Google users and new Email OTP users bypass this completely and enter the app directly.
 */
export const ProfileRegistrationModal: React.FC = () => {
  const {
    currentScreen,
    isAuthenticated,
    firebaseUser,
    isEmailVerified,
    currentUser,
    needsProfileRegistration,
    completeInAppProfileRegistration,
    checkUsernameAvailable,
    savedAccounts,
    setShowAccountSwitcherModal,
  } = useApp();

  const isExcludedScreen =
    currentScreen === 'splash' ||
    currentScreen === 'welcome' ||
    currentScreen === 'register' ||
    currentScreen === 'signin' ||
    currentScreen === 'privacy_policy' ||
    currentScreen === 'terms_conditions' ||
    currentScreen === 'delete_account' ||
    currentScreen === 'account_recovery';

  const isOpen = Boolean(
    isAuthenticated &&
      firebaseUser &&
      isEmailVerified &&
      needsProfileRegistration &&
      !isExcludedScreen
  );

  const [displayName, setDisplayName] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const [usernameStatus, setUsernameStatus] = useState<'idle' | 'checking' | 'available' | 'taken'>('idle');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    if (!isOpen || !firebaseUser?.uid) return;
    const emailPrefix = (firebaseUser.email || currentUser.email || '').split('@')[0] || '';
    const initialName =
      currentUser.displayName && currentUser.displayName !== 'Alpha Mate'
        ? currentUser.displayName
        : firebaseUser.displayName || emailPrefix;
    setDisplayName(initialName);
    const initialUsername = (currentUser.username || emailPrefix)
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, '')
      .slice(0, 24);
    setUsername(initialUsername);
    setErrorMessage('');
  }, [isOpen, firebaseUser?.uid]);

  useEffect(() => {
    if (!isOpen) return;
    const clean = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
    if (clean.length < 3) {
      setUsernameStatus('idle');
      return;
    }
    let cancelled = false;
    setUsernameStatus('checking');
    const timer = window.setTimeout(async () => {
      const ok = await checkUsernameAvailable(clean);
      if (!cancelled) {
        setUsernameStatus(ok ? 'available' : 'taken');
      }
    }, 320);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [username, isOpen, checkUsernameAvailable]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanName = displayName.trim();
    const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');

    if (cleanName.length < 2) {
      setErrorMessage('Please enter your Name (at least 2 characters).');
      return;
    }
    if (cleanUsername.length < 3) {
      setErrorMessage('Username must be at least 3 letters or numbers.');
      return;
    }
    if (usernameStatus === 'taken') {
      setErrorMessage(`@${cleanUsername} is already taken. Please pick another username.`);
      return;
    }

    setIsSaving(true);
    try {
      const res = await completeInAppProfileRegistration({
        displayName: cleanName,
        username: cleanUsername,
      });
      if (!res.success) {
        setErrorMessage(res.error || 'Could not save your details. Please try again.');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Setup failed. Please check your connection.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#09070F]/95 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-sm rounded-3xl bg-[#120B22] border border-[#A855F7]/35 shadow-2xl shadow-[#7928CA]/30 p-5 text-white my-auto">
        <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-white/10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#C084FC]">
              Quick Start
            </p>
            <h2 className="text-lg font-black text-white mt-0.5">
              Choose Name &amp; Username
            </h2>
            <p className="text-[11px] text-zinc-400 mt-0.5 truncate max-w-[240px]">
              You can edit your photo &amp; profile anytime later
            </p>
          </div>

          {savedAccounts.length > 1 && (
            <button
              type="button"
              onClick={() => setShowAccountSwitcherModal(true)}
              className="min-h-[40px] px-3 rounded-xl bg-[#1E1338] hover:bg-[#28194A] border border-[#A855F7]/30 text-[11px] font-bold text-purple-200 flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-[#EC4899]" />
              <span>Switch</span>
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-purple-200 block mb-1">
              Your Name
            </label>
            <div className="relative">
              <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                maxLength={32}
                placeholder="Enter your name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full min-h-[46px] pl-10 pr-3.5 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-sm focus:border-[#EC4899] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-purple-200 block mb-1">
              Username
            </label>
            <div className="relative">
              <AtSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                maxLength={24}
                placeholder="username"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))
                }
                className="w-full min-h-[46px] pl-10 pr-24 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-sm focus:border-[#EC4899] focus:outline-none"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold">
                {usernameStatus === 'checking' && (
                  <span className="text-zinc-400">Checking...</span>
                )}
                {usernameStatus === 'available' && (
                  <span className="text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Free
                  </span>
                )}
                {usernameStatus === 'taken' && (
                  <span className="text-rose-400">Taken</span>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSaving || usernameStatus === 'taken'}
            className="w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-extrabold text-sm shadow-xl shadow-[#7928CA]/40 hover:brightness-105 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Entering Alpha Mate...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Enter Alpha Mate</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
