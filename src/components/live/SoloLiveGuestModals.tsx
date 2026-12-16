import React, { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Crown,
  Gift,
  Lock,
  Mic,
  MicOff,
  SlidersHorizontal,
  Sparkles,
  Unlock,
  UserPlus,
  Users,
  UserX,
  Video,
  VideoOff,
  X,
  ExternalLink,
  LayoutGrid,
} from 'lucide-react';
import type { User } from '../../types';
import {
  MAX_LIVE_GUEST_SLOTS,
  isInviteEffectivelyPending,
  type LiveGuestInvite,
  type LiveGuestSeat,
} from '../../services/liveGuestService';
import { DEFAULT_AVATAR_URL, safeImageSrc } from '../../utils/imageHd';
import { LevelBadgeIcon } from '../brand/LevelBadgeIcon';

/* ============================================================================
 * 1. VIEWER INCOMING GUEST INVITATION TOP-OF-SCREEN BANNER (Clock-Skew-Proof 45s)
 * ============================================================================ */
const LOCAL_INVITE_COUNTDOWN_SECS = 45;

export const ViewerIncomingGuestInvitePopup: React.FC<{
  invite: LiveGuestInvite | null;
  accepting: boolean;
  errorMessage?: string | null;
  onAccept: (invite: LiveGuestInvite) => void;
  onReject: (invite: LiveGuestInvite) => void;
  onExpire: (invite: LiveGuestInvite) => void;
}> = ({ invite, accepting, errorMessage, onAccept, onReject, onExpire }) => {
  const [secondsLeft, setSecondsLeft] = useState(LOCAL_INVITE_COUNTDOWN_SECS);
  const inviteRef = React.useRef<LiveGuestInvite | null>(invite);
  inviteRef.current = invite;
  const onExpireRef = React.useRef(onExpire);
  onExpireRef.current = onExpire;

  const activeInviteId = invite && invite.status === 'pending' ? invite.inviteId : '';

  useEffect(() => {
    if (!activeInviteId) {
      setSecondsLeft(0);
      return;
    }

    // Start a fresh 45-second local countdown on receipt so cross-device clock skew NEVER hides the invite!
    const startedAt = Date.now();
    setSecondsLeft(LOCAL_INVITE_COUNTDOWN_SECS);

    const timer = window.setInterval(() => {
      const elapsedSec = Math.floor((Date.now() - startedAt) / 1000);
      const remaining = Math.max(0, LOCAL_INVITE_COUNTDOWN_SECS - elapsedSec);
      setSecondsLeft(remaining);
      if (remaining <= 0) {
        window.clearInterval(timer);
        if (inviteRef.current && inviteRef.current.inviteId === activeInviteId) {
          onExpireRef.current(inviteRef.current);
        }
      }
    }, 500);

    return () => window.clearInterval(timer);
  }, [activeInviteId]);

  if (!invite || invite.status !== 'pending' || secondsLeft <= 0) return null;

  const progressPct = Math.max(0, Math.min(100, (secondsLeft / LOCAL_INVITE_COUNTDOWN_SECS) * 100));

  return (
    <div className="fixed top-14 inset-x-3 z-[90] flex justify-center pointer-events-none animate-in fade-in slide-in-from-top-4 duration-200">
      <div className="pointer-events-auto w-full max-w-sm rounded-2xl bg-gradient-to-b from-[#231047]/98 to-[#130829]/98 backdrop-blur-xl border border-pink-400/65 shadow-[0_12px_40px_rgba(236,72,153,0.45)] overflow-hidden">
        {/* Live countdown bar */}
        <div className="h-1 w-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-cyan-400 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="p-3.5">
          {/* Top badge row */}
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pink-500/25 border border-pink-400/45 text-pink-100 text-[10px] font-black tracking-wide">
              <Video className="w-3 h-3 text-pink-300 animate-pulse" />
              <span>GUEST VIDEO INVITATION</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-black/50 border border-amber-400/40 text-amber-300 text-[10px] font-black tabular-nums">
              {secondsLeft}s
            </span>
          </div>

          {/* Host profile + message */}
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <div className="w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-pink-500 to-cyan-400 shadow">
                <img
                  src={safeImageSrc(invite.hostAvatar, DEFAULT_AVATAR_URL)}
                  alt={invite.hostName}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.dataset.fallbackApplied === '1') return;
                    img.dataset.fallbackApplied = '1';
                    img.src = DEFAULT_AVATAR_URL;
                  }}
                  className="w-full h-full rounded-full object-cover bg-[#120826]"
                />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black flex items-center justify-center border border-[#120826] shadow">
                <Crown className="w-2.5 h-2.5 fill-current" />
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-[13px] font-black text-white leading-tight truncate">
                {invite.hostName} invited you!
              </h3>
              <p className="text-[11px] text-purple-100/90 leading-snug mt-0.5">
                Accept to join the Host on live video stage, or reject to stay in audience.
              </p>
              {(invite.hostUniqueId || invite.roomTitle) && (
                <p className="text-[9.5px] text-zinc-400 truncate mt-0.5">
                  {invite.roomTitle ? `Live: ${invite.roomTitle}` : ''}
                  {invite.roomTitle && invite.hostUniqueId ? ' • ' : ''}
                  {invite.hostUniqueId ? `ID: ${invite.hostUniqueId}` : ''}
                </p>
              )}
            </div>
          </div>

          {errorMessage && (
            <div className="mt-2.5 px-2.5 py-1.5 rounded-xl bg-rose-500/20 border border-rose-400/45 text-[10.5px] font-bold text-rose-200 leading-snug">
              {errorMessage}
            </div>
          )}

          {/* Action buttons */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={accepting}
              onClick={() => onReject(invite)}
              className="h-9.5 rounded-xl bg-white/10 hover:bg-rose-500/25 border border-white/15 text-zinc-100 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <X className="w-3.5 h-3.5 text-rose-400" />
              <span>Reject</span>
            </button>
            <button
              type="button"
              disabled={accepting}
              onClick={() => onAccept(invite)}
              className="h-9.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 hover:brightness-110 active:scale-95 text-black font-black text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/35 cursor-pointer disabled:opacity-60"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>{accepting ? 'Joining…' : 'Accept & Join'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. GUEST INCOMING SPOTLIGHT PERMISSION REQUEST POPUP
 * ============================================================================ */
export const GuestSpotlightRequestPopup: React.FC<{
  isOpen: boolean;
  hostUser: User;
  responding: boolean;
  onAccept: () => void;
  onReject: () => void;
}> = ({ isOpen, hostUser, responding, onAccept, onReject }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[72] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#271447] to-[#130829] border border-amber-400/50 shadow-[0_0_40px_rgba(251,191,36,0.3)] overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500" />
        <div className="p-5 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-[10px] font-black tracking-wide mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>MAIN SCREEN SPOTLIGHT REQUEST</span>
          </div>

          <img
            src={safeImageSrc(hostUser.avatar, DEFAULT_AVATAR_URL)}
            alt={hostUser.displayName}
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-full object-cover border-2 border-amber-400 shadow-lg mb-3"
          />

          <h3 className="text-base font-black text-white">
            {hostUser.displayName} wants to give you Spotlight!
          </h3>
          <p className="mt-2 text-xs text-zinc-300 leading-relaxed">
            Accepting moves your video to the Main Screen while the Host and other Guests stay visible. The Host can return you to the Guest Grid anytime.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2.5 w-full">
            <button
              type="button"
              disabled={responding}
              onClick={onReject}
              className="h-11 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <X className="w-4 h-4 text-rose-400" />
              <span>Decline</span>
            </button>
            <button
              type="button"
              disabled={responding}
              onClick={onAccept}
              className="h-11 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 hover:brightness-110 active:scale-95 text-black font-black text-xs flex items-center justify-center gap-1.5 shadow-lg cursor-pointer disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4 fill-current" />
              <span>{responding ? 'Switching…' : 'Accept Spotlight'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. HOST PER-GUEST MODERATION & SPOTLIGHT CONTROL SHEET
 * ============================================================================ */
export const HostGuestControlModal: React.FC<{
  guest: LiveGuestSeat | null;
  isOpen: boolean;
  busyAction: string | null;
  onClose: () => void;
  onGiveSpotlight: (guest: LiveGuestSeat) => void;
  onRemoveSpotlight: (guest: LiveGuestSeat) => void;
  onToggleMicLock: (guest: LiveGuestSeat) => void;
  onToggleCameraLock: (guest: LiveGuestSeat) => void;
  onRemoveGuest: (guest: LiveGuestSeat) => void;
  onSendGift: (guest: LiveGuestSeat) => void;
  onOpenUserProfile: (guest: LiveGuestSeat) => void;
}> = ({
  guest,
  isOpen,
  busyAction,
  onClose,
  onGiveSpotlight,
  onRemoveSpotlight,
  onToggleMicLock,
  onToggleCameraLock,
  onRemoveGuest,
  onSendGift,
  onOpenUserProfile,
}) => {
  if (!isOpen || !guest) return null;

  const isSpotlightActive = guest.spotlightStatus === 'active';
  const isSpotlightPending = guest.spotlightStatus === 'requested';

  return (
    <div
      className="fixed inset-0 z-[65] bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-t-3xl sm:rounded-3xl bg-[#140B28] border border-purple-500/35 shadow-2xl overflow-hidden pb-[max(1rem,var(--app-safe-bottom,0px))]"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-amber-400" />

        {/* Header */}
        <div className="px-4 py-3 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-black tracking-wide text-white">
              HOST GUEST CONTROLS • SLOT #{guest.slotIndex + 1}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-3">
          {/* Guest Summary Card */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10">
            <img
              src={safeImageSrc(guest.avatar, DEFAULT_AVATAR_URL)}
              alt={guest.displayName}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-full object-cover border-2 border-purple-400/50 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h4 className="text-sm font-black text-white truncate">{guest.displayName}</h4>
                {isSpotlightActive && (
                  <span className="px-1.5 py-0.5 rounded bg-amber-400 text-black text-[8.5px] font-black">
                    SPOTLIGHT
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                <LevelBadgeIcon level={guest.level || 1} size="xs" />
                {(guest.vipTier || 0) > 0 && (
                  <span className="px-1.5 py-0.5 rounded bg-purple-600/50 text-purple-200 text-[9px] font-bold">
                    VIP {guest.vipTier}
                  </span>
                )}
                <span className="px-1.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[9.5px] font-black tabular-nums">
                  🪙 {guest.giftCoinsReceived.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* 1. Spotlight Control */}
          {isSpotlightActive ? (
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={() => onRemoveSpotlight(guest)}
              className="w-full h-11 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 font-bold text-xs flex items-center justify-between px-3.5 cursor-pointer disabled:opacity-50"
            >
              <span className="flex items-center gap-2">
                <LayoutGrid className="w-4 h-4 text-amber-400" />
                <span>Remove Spotlight (Move to Guest Grid)</span>
              </span>
              <span className="text-[10px] font-black text-amber-300">Active</span>
            </button>
          ) : isSpotlightPending ? (
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={() => onRemoveSpotlight(guest)}
              className="w-full h-11 rounded-xl bg-amber-950/60 hover:bg-amber-900/60 border border-amber-400/40 text-amber-200 font-bold text-xs flex items-center justify-between px-3.5 cursor-pointer disabled:opacity-50"
            >
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>Spotlight Requested — Tap to Cancel</span>
              </span>
              <span className="text-[10px] text-amber-300">Pending</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={() => onGiveSpotlight(guest)}
              className="w-full h-11 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 hover:brightness-110 text-black font-black text-xs flex items-center justify-between px-3.5 shadow-lg cursor-pointer disabled:opacity-50"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 fill-current" />
                <span>Give Spotlight (Main Screen)</span>
              </span>
              <span className="text-[9.5px] font-black px-2 py-0.5 rounded-full bg-black/20">
                Ask Guest
              </span>
            </button>
          )}

          {/* 2. Server-Enforced Mic & Camera Locks */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={() => onToggleMicLock(guest)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer disabled:opacity-50 ${
                guest.hostMicLocked
                  ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-200 hover:bg-emerald-500/25'
                  : 'bg-rose-500/15 border-rose-400/45 text-rose-200 hover:bg-rose-500/25'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                {guest.hostMicLocked ? (
                  <Unlock className="w-4 h-4 text-emerald-400" />
                ) : (
                  <MicOff className="w-4 h-4 text-rose-400" />
                )}
                <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-black/40">
                  {guest.hostMicLocked ? 'Locked' : guest.isMicOn ? 'Live' : 'Muted'}
                </span>
              </div>
              <div className="text-xs font-extrabold text-white">
                {guest.hostMicLocked ? 'Unmute Guest' : 'Mute Guest'}
              </div>
              <div className="text-[9.5px] text-zinc-400 mt-0.5 leading-tight">
                {guest.hostMicLocked
                  ? 'Unlock so guest can speak'
                  : 'Locks mic off until you unlock'}
              </div>
            </button>

            <button
              type="button"
              disabled={busyAction !== null}
              onClick={() => onToggleCameraLock(guest)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer disabled:opacity-50 ${
                guest.hostCameraLocked
                  ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-200 hover:bg-emerald-500/25'
                  : 'bg-rose-500/15 border-rose-400/45 text-rose-200 hover:bg-rose-500/25'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                {guest.hostCameraLocked ? (
                  <Video className="w-4 h-4 text-emerald-400" />
                ) : (
                  <VideoOff className="w-4 h-4 text-rose-400" />
                )}
                <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-black/40">
                  {guest.hostCameraLocked ? 'Locked' : guest.isVideoOn ? 'On' : 'Off'}
                </span>
              </div>
              <div className="text-xs font-extrabold text-white">
                {guest.hostCameraLocked ? 'Enable Camera' : 'Disable Camera'}
              </div>
              <div className="text-[9.5px] text-zinc-400 mt-0.5 leading-tight">
                {guest.hostCameraLocked
                  ? 'Allow guest camera again'
                  : 'Locks cam off (shows DP)'}
              </div>
            </button>
          </div>

          {/* 3. Gift + Full User Actions */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onSendGift(guest);
              }}
              className="h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Gift className="w-3.5 h-3.5 text-amber-300" />
              <span>Send Gift</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenUserProfile(guest);
              }}
              className="h-10 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
              <span>Profile / Mod</span>
            </button>
          </div>

          {/* 4. Remove Guest */}
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={() => onRemoveGuest(guest)}
            className="w-full h-11 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/50 text-rose-200 font-black text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <UserX className="w-4 h-4 text-rose-400" />
            <span>Remove Guest from Live Stage</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 4. HOST MULTI-GUEST CONTROL PANEL & INVITE VIEWERS DRAWER
 * ============================================================================ */
export const HostMultiGuestPanelModal: React.FC<{
  isOpen: boolean;
  targetSlotIndex: number | null;
  guests: LiveGuestSeat[];
  invites: LiveGuestInvite[];
  audienceViewers: User[];
  hostId: string;
  onClose: () => void;
  onInviteViewer: (viewer: User, preferredSlotIndex?: number) => void;
  onCancelInvite: (inviteeId: string) => void;
  onManageGuest: (guest: LiveGuestSeat) => void;
  onToggleMicLock: (guest: LiveGuestSeat) => void;
  onToggleCameraLock: (guest: LiveGuestSeat) => void;
  onRemoveGuest: (guest: LiveGuestSeat) => void;
}> = ({
  isOpen,
  targetSlotIndex,
  guests,
  invites,
  audienceViewers,
  hostId,
  onClose,
  onInviteViewer,
  onCancelInvite,
  onManageGuest,
  onToggleMicLock,
  onToggleCameraLock,
  onRemoveGuest,
}) => {
  const [activeTab, setActiveTab] = useState<'invite' | 'seated'>('invite');
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(targetSlotIndex !== null || guests.length === 0 ? 'invite' : 'seated');
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, targetSlotIndex, guests.length]);

  if (!isOpen) return null;

  const seatedIds = new Set(guests.map((g) => g.userId));
  const pendingInviteByUserId = new Map<string, LiveGuestInvite>();
  invites.forEach((inv) => {
    if (isInviteEffectivelyPending(inv, nowMs)) {
      pendingInviteByUserId.set(inv.inviteeId, inv);
    }
  });

  const recentNonPendingInvites = invites
    .filter((inv) => !isInviteEffectivelyPending(inv, nowMs) && nowMs - inv.updatedAtMs < 180_000)
    .slice(0, 6);

  const stageFull = guests.length >= MAX_LIVE_GUEST_SLOTS;
  const invitableViewers = audienceViewers.filter((v) => v.id && v.id !== hostId);

  return (
    <div
      className="fixed inset-0 z-[64] bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#130A26] border border-purple-500/35 shadow-2xl overflow-hidden max-h-[82vh] flex flex-col pb-[max(0.75rem,var(--app-safe-bottom,0px))]"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-cyan-400" />

        {/* Header */}
        <div className="px-4 py-3 flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-pink-400" />
            <div>
              <h3 className="text-sm font-black text-white leading-tight">
                Guest Video Stage ({guests.length}/{MAX_LIVE_GUEST_SLOTS})
              </h3>
              <p className="text-[10px] text-zinc-400">
                {targetSlotIndex !== null
                  ? `Inviting viewer to Slot #${targetSlotIndex + 1}`
                  : '1 Host + up to 8 Video Guests simultaneously'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-4 pt-2.5 pb-1 grid grid-cols-2 gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('invite')}
            className={`h-9 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              activeTab === 'invite'
                ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow'
                : 'bg-white/5 text-zinc-300 hover:bg-white/10'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Invite Viewers ({invitableViewers.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('seated')}
            className={`h-9 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              activeTab === 'seated'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow'
                : 'bg-white/5 text-zinc-300 hover:bg-white/10'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Active Guests ({guests.length}/8)</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          {activeTab === 'invite' ? (
            <>
              {/* Active Pending Invites */}
              {pendingInviteByUserId.size > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                    Pending Invitations
                  </div>
                  {Array.from(pendingInviteByUserId.values()).map((inv) => {
                    const secs = Math.max(0, Math.ceil((inv.createdAtMs + 45_000 - nowMs) / 1000));
                    return (
                      <div
                        key={inv.inviteId}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/30"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={safeImageSrc(inv.inviteeAvatar, DEFAULT_AVATAR_URL)}
                            alt={inv.inviteeName || 'Viewer'}
                            className="w-8 h-8 rounded-full object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-white truncate">
                              {inv.inviteeName || 'Viewer'}
                            </p>
                            <p className="text-[10px] text-amber-300 font-semibold tabular-nums">
                              Waiting for response • {secs}s
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onCancelInvite(inv.inviteeId)}
                          className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-rose-600/30 text-[10px] font-bold text-zinc-200 cursor-pointer shrink-0"
                        >
                          Cancel
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Live Audience List */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-purple-300">
                    Live Viewers
                  </span>
                  {stageFull && (
                    <span className="text-[10px] font-bold text-rose-400">
                      All 8 Guest slots full
                    </span>
                  )}
                </div>

                {invitableViewers.length === 0 ? (
                  <div className="py-8 text-center rounded-2xl bg-white/5 border border-white/10 px-4">
                    <Users className="w-8 h-8 text-zinc-500 mx-auto mb-2" />
                    <p className="text-xs font-bold text-zinc-300">No viewers in audience yet</p>
                    <p className="text-[10.5px] text-zinc-400 mt-1">
                      You can also tap any viewer's name, photo, or comment and select "Invite as Guest".
                    </p>
                  </div>
                ) : (
                  invitableViewers.map((viewer) => {
                    const isSeated = seatedIds.has(viewer.id);
                    const pendingInv = pendingInviteByUserId.get(viewer.id);
                    return (
                      <div
                        key={viewer.id}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={safeImageSrc(viewer.avatar, DEFAULT_AVATAR_URL)}
                            alt={viewer.displayName}
                            referrerPolicy="no-referrer"
                            className="w-9 h-9 rounded-full object-cover shrink-0 border border-white/15"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-white truncate">
                              {viewer.displayName}
                            </p>
                            <div className="flex items-center gap-1 mt-0.5">
                              <LevelBadgeIcon level={viewer.level || 1} size="xs" />
                              {(viewer.vipTier || 0) > 0 && (
                                <span className="text-[8.5px] font-black text-purple-300">
                                  VIP {viewer.vipTier}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {isSeated ? (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[10px] font-black shrink-0">
                            On Stage
                          </span>
                        ) : pendingInv ? (
                          <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/35 text-amber-300 text-[10px] font-black shrink-0">
                            Invited…
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={stageFull}
                            onClick={() => onInviteViewer(viewer, targetSlotIndex ?? undefined)}
                            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] hover:brightness-110 active:scale-95 text-white text-[11px] font-black flex items-center gap-1 cursor-pointer shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <Video className="w-3 h-3" />
                            <span>Invite</span>
                          </button>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Recent Invitation Statuses */}
              {recentNonPendingInvites.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-white/10">
                  <div className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
                    Recent Invitation Activity
                  </div>
                  {recentNonPendingInvites.map((inv) => (
                    <div
                      key={inv.inviteId}
                      className="flex items-center justify-between text-[11px] px-2.5 py-1.5 rounded-lg bg-black/30 border border-white/5"
                    >
                      <span className="text-zinc-300 truncate">{inv.inviteeName || 'Viewer'}</span>
                      <span
                        className={`font-black capitalize ${
                          inv.status === 'accepted'
                            ? 'text-emerald-400'
                            : inv.status === 'rejected'
                            ? 'text-rose-400'
                            : 'text-zinc-400'
                        }`}
                      >
                        {inv.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            /* ACTIVE SEATED GUESTS TAB */
            <div className="space-y-2">
              {guests.length === 0 ? (
                <div className="py-8 text-center rounded-2xl bg-white/5 border border-white/10 px-4">
                  <Video className="w-8 h-8 text-zinc-500 mx-auto mb-2" />
                  <p className="text-xs font-bold text-zinc-300">No Guests on stage yet</p>
                  <p className="text-[10.5px] text-zinc-400 mt-1">
                    Switch to Invite Viewers or tap any viewer comment to bring up to 8 Guests live!
                  </p>
                </div>
              ) : (
                guests.map((g) => (
                  <div
                    key={g.userId}
                    className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => onManageGuest(g)}
                      className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <div className="relative shrink-0">
                        <img
                          src={safeImageSrc(g.avatar, DEFAULT_AVATAR_URL)}
                          alt={g.displayName}
                          className="w-10 h-10 rounded-full object-cover border border-purple-400/40"
                        />
                        <span className="absolute -bottom-1 -right-1 px-1 rounded bg-purple-700 text-[8px] font-black text-white border border-[#130A26]">
                          #{g.slotIndex + 1}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-black text-white truncate">
                            {g.displayName}
                          </span>
                          {g.spotlightStatus === 'active' && (
                            <span className="px-1 rounded bg-amber-400 text-black text-[7.5px] font-black">
                              MAIN
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-amber-300 font-bold mt-0.5">
                          <span>🪙 {g.giftCoinsReceived.toLocaleString()}</span>
                          {g.hostMicLocked && (
                            <span className="text-rose-400 flex items-center gap-0.5">
                              <Lock className="w-2.5 h-2.5" /> Mic
                            </span>
                          )}
                          {g.hostCameraLocked && (
                            <span className="text-rose-400 flex items-center gap-0.5">
                              <Lock className="w-2.5 h-2.5" /> Cam
                            </span>
                          )}
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleMicLock(g)}
                        title={g.hostMicLocked ? 'Unlock Mic' : 'Lock Mute Mic'}
                        className={`w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer border ${
                          g.hostMicLocked
                            ? 'bg-rose-600/30 border-rose-400/50 text-rose-300'
                            : 'bg-white/10 border-white/15 text-emerald-300'
                        }`}
                      >
                        {g.hostMicLocked ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleCameraLock(g)}
                        title={g.hostCameraLocked ? 'Unlock Camera' : 'Lock Camera Off'}
                        className={`w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer border ${
                          g.hostCameraLocked
                            ? 'bg-rose-600/30 border-rose-400/50 text-rose-300'
                            : 'bg-white/10 border-white/15 text-cyan-300'
                        }`}
                      >
                        {g.hostCameraLocked ? (
                          <VideoOff className="w-3.5 h-3.5" />
                        ) : (
                          <Video className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onManageGuest(g)}
                        title="Spotlight & Full Controls"
                        className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveGuest(g)}
                        title="Remove Guest"
                        className="w-8 h-8 rounded-xl bg-rose-600/20 border border-rose-500/40 text-rose-300 flex items-center justify-center cursor-pointer"
                      >
                        <UserX className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
