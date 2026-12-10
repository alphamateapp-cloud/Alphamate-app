import React, { useState } from 'react';
import { Eye, EyeOff, Lock, ShieldCheck, X } from 'lucide-react';
import { PartyRoom } from '../../types';
import { verifyPartyRoomPassword } from '../../services/partyPrivacyService';
import { DEFAULT_AVATAR_URL, safeImageSrc } from '../../utils/imageHd';

interface PartyPrivatePasswordModalProps {
  room: PartyRoom;
  onVerified: (room: PartyRoom) => void;
  onClose: () => void;
}

export const PartyPrivatePasswordModal: React.FC<PartyPrivatePasswordModalProps> = ({
  room,
  onVerified,
  onClose,
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = password.trim();
    if (!trimmed) {
      setError('Please enter the room password.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const result = await verifyPartyRoomPassword(room.id, trimmed);
      if (!result.success) {
        setError(result.error || 'Incorrect password. Please try again.');
        setSubmitting(false);
        return;
      }
      onVerified(room);
    } catch (err: any) {
      setError(err?.message || 'Unable to verify room password right now.');
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[130] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-[#150c2b] border border-purple-400/30 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 pt-5 pb-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500/25 to-purple-600/30 border border-amber-400/35 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-amber-300" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-black text-white">Private Party Room</h3>
              <p className="text-[11px] text-white/60 truncate">{room.title || 'Private Room'}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/75"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/5 border border-white/10">
            <img
              src={safeImageSrc(room.host?.avatar, DEFAULT_AVATAR_URL)}
              alt={room.host?.displayName || 'Host'}
              className="w-9 h-9 rounded-full object-cover border border-amber-400/40"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-white truncate">
                Host: {room.host?.displayName || 'Host'}
              </p>
              <p className="text-[11px] text-white/55">
                Enter the password shared by the host to join.
              </p>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-white/70 mb-1.5">
              Room Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter room password..."
                autoFocus
                maxLength={32}
                className="w-full pl-3.5 pr-11 py-3 rounded-xl bg-black/40 border border-white/15 focus:border-amber-400/60 focus:outline-none text-sm text-white placeholder-white/35"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-white"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {error && (
              <p className="mt-2 text-xs font-semibold text-rose-400">{error}</p>
            )}
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-white/8 hover:bg-white/12 text-white/80 text-xs font-bold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || !password.trim()}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-fuchsia-600 hover:brightness-110 disabled:opacity-45 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-lg transition-all"
            >
              <ShieldCheck className="w-4 h-4" />
              {submitting ? 'Verifying...' : 'Unlock & Join'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
