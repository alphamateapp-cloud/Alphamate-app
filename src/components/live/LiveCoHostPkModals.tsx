import React from 'react';
import { X, Users, UserPlus, Swords, Check, Radio } from 'lucide-react';
import { LiveStream, User } from '../../types';
import { VipAvatarFrame } from '../brand/VipAvatarFrame';
import { LevelBadgeIcon } from '../brand/LevelBadgeIcon';
import {
  IncomingCoHostInvite,
  IncomingGuestInvite,
  IncomingPkRequest,
  PkMatchContributor,
} from '../../services/liveCoHostPkService';

interface CoHostInviteModalProps {
  isOpen: boolean;
  freeSoloHosts: LiveStream[];
  pendingInviteHostIds: Set<string>;
  isInCoHost: boolean;
  partnerHostName?: string;
  onInviteHost: (targetStream: LiveStream) => void;
  onEndCoHost: () => void;
  onClose: () => void;
}

export const CoHostInviteModal: React.FC<CoHostInviteModalProps> = ({
  isOpen,
  freeSoloHosts,
  pendingInviteHostIds,
  isInCoHost,
  partnerHostName,
  onInviteHost,
  onEndCoHost,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[75] bg-black/70 backdrop-blur-sm flex items-end justify-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl bg-[#140A26] border-t border-purple-500/35 p-4 pb-6 shadow-2xl max-h-[70vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">Invite Co-Host (1v1 Live)</h3>
              <p className="text-[10px] text-zinc-400">
                Only free Solo Live hosts are listed here
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isInCoHost && (
          <div className="mb-3 p-3 rounded-2xl bg-emerald-950/50 border border-emerald-400/35 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-bold text-emerald-200 truncate">
                Connected 1v1 with {partnerHostName || 'Co-Host'}
              </p>
              <p className="text-[10px] text-emerald-300/80">
                Use the PK button in top bar to start a 5-min PK match
              </p>
            </div>
            <button
              type="button"
              onClick={onEndCoHost}
              className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-black shrink-0 cursor-pointer"
            >
              End 1v1
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto space-y-2 pr-0.5">
          {freeSoloHosts.length === 0 ? (
            <div className="py-10 text-center">
              <Radio className="w-8 h-8 text-purple-400/60 mx-auto mb-2" />
              <p className="text-xs font-bold text-zinc-300">No free Solo Live hosts right now</p>
              <p className="text-[11px] text-zinc-400 mt-1">
                Hosts already in a 1v1 or PK match are automatically hidden.
              </p>
            </div>
          ) : (
            freeSoloHosts.map((stream) => {
              const isInvited = pendingInviteHostIds.has(stream.host.id);
              return (
                <div
                  key={stream.id}
                  className="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-white/[0.04] border border-white/10"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <VipAvatarFrame
                      avatarUrl={stream.host.avatar}
                      vipTier={stream.host.vipTier ?? 0}
                      size="sm"
                      showCrownBadge={false}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-black text-white truncate">
                          {stream.host.displayName}
                        </span>
                        <LevelBadgeIcon level={stream.host.level ?? 0} size="xs" className="shrink-0" />
                        {(stream.host.vipTier ?? 0) > 0 && (
                          <span className="px-1 py-0.2 rounded bg-amber-500/20 border border-amber-400/30 text-[8px] font-black text-amber-300 shrink-0">
                            VIP {stream.host.vipTier}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>Solo Live</span>
                        <span>•</span>
                        <span>{(stream.viewerCount || 1).toLocaleString()} viewers</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isInvited || isInCoHost}
                    onClick={() => onInviteHost(stream)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-black shrink-0 transition-all ${
                      isInvited
                        ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 cursor-default'
                        : isInCoHost
                        ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white active:scale-95 cursor-pointer'
                    }`}
                  >
                    {isInvited ? 'Invited ✓' : 'Invite'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

interface GuestInviteModalProps {
  isOpen: boolean;
  viewers: User[];
  hostId: string;
  activeGuest: User | null;
  pendingGuestIds: Set<string>;
  onInviteGuest: (viewer: User) => void;
  onRemoveGuest: () => void;
  onClose: () => void;
}

export const GuestInviteModal: React.FC<GuestInviteModalProps> = ({
  isOpen,
  viewers,
  hostId,
  activeGuest,
  pendingGuestIds,
  onInviteGuest,
  onRemoveGuest,
  onClose,
}) => {
  if (!isOpen) return null;

  const eligibleViewers = viewers.filter((v) => v?.id && v.id !== hostId && !v.isHost);

  return (
    <div
      className="fixed inset-0 z-[75] bg-black/70 backdrop-blur-sm flex items-end justify-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl bg-[#140A26] border-t border-cyan-500/35 p-4 pb-6 shadow-2xl max-h-[65vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center">
              <UserPlus className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">Invite Guest</h3>
              <p className="text-[10px] text-zinc-400">
                Invite a viewer from this live stream as your guest
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {activeGuest && (
          <div className="mb-3 p-2.5 rounded-2xl bg-cyan-950/50 border border-cyan-400/35 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <VipAvatarFrame
                avatarUrl={activeGuest.avatar}
                vipTier={activeGuest.vipTier ?? 0}
                size="sm"
                showCrownBadge={false}
              />
              <div className="min-w-0">
                <p className="text-xs font-black text-cyan-100 truncate">{activeGuest.displayName}</p>
                <p className="text-[10px] text-cyan-300/80">Active Live Guest</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onRemoveGuest}
              className="px-2.5 py-1 rounded-xl bg-rose-600 text-white text-[10px] font-black shrink-0 cursor-pointer"
            >
              Remove
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto space-y-2 pr-0.5">
          {eligibleViewers.length === 0 ? (
            <div className="py-8 text-center">
              <UserPlus className="w-8 h-8 text-cyan-400/50 mx-auto mb-2" />
              <p className="text-xs font-bold text-zinc-300">No viewers to invite yet</p>
              <p className="text-[11px] text-zinc-400 mt-1">
                Viewers who join your live stream will appear here.
              </p>
            </div>
          ) : (
            eligibleViewers.map((viewer) => {
              const invited = pendingGuestIds.has(viewer.id);
              const isCurrentGuest = activeGuest?.id === viewer.id;
              return (
                <div
                  key={viewer.id}
                  className="flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-white/[0.04] border border-white/10"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <VipAvatarFrame
                      avatarUrl={viewer.avatar}
                      vipTier={viewer.vipTier ?? 0}
                      size="sm"
                      showCrownBadge={false}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white truncate">
                          {viewer.displayName}
                        </span>
                        <LevelBadgeIcon level={viewer.level ?? 0} size="xs" className="shrink-0" />
                      </div>
                      <span className="text-[10px] text-zinc-400">Watching Live</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={invited || isCurrentGuest}
                    onClick={() => onInviteGuest(viewer)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-black shrink-0 ${
                      isCurrentGuest
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                        : invited
                        ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/35'
                        : 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white active:scale-95 cursor-pointer'
                    }`}
                  >
                    {isCurrentGuest ? 'Joined' : invited ? 'Invited ✓' : 'Invite'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

interface IncomingCoHostInvitePopupProps {
  invite: IncomingCoHostInvite | null;
  onAccept: () => void;
  onReject: () => void;
}

export const IncomingCoHostInvitePopup: React.FC<IncomingCoHostInvitePopupProps> = ({
  invite,
  onAccept,
  onReject,
}) => {
  if (!invite) return null;

  return (
    <div className="fixed inset-0 z-[85] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xs rounded-3xl bg-[#160B2B] border border-purple-400/45 p-5 text-center shadow-2xl">
        <div className="flex justify-center mb-3">
          <VipAvatarFrame
            avatarUrl={invite.fromHost.avatar}
            vipTier={invite.fromHost.vipTier ?? 0}
            size="lg"
            showCrownBadge={true}
          />
        </div>
        <div className="flex items-center justify-center gap-1.5 mb-1">
          <span className="text-sm font-black text-white">{invite.fromHost.displayName}</span>
          <LevelBadgeIcon level={invite.fromHost.level ?? 0} size="xs" />
        </div>
        <p className="text-xs text-purple-200 mb-4">
          invited you to join a <span className="font-black text-pink-300">1v1 Co-Host Live</span>!
        </p>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={onReject}
            className="flex-1 h-10 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold cursor-pointer"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="flex-1 h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-black flex items-center justify-center gap-1 cursor-pointer active:scale-95"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Accept</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface IncomingPkRequestPopupProps {
  request: IncomingPkRequest | null;
  onAccept: () => void;
  onReject: () => void;
}

export const IncomingPkRequestPopup: React.FC<IncomingPkRequestPopupProps> = ({
  request,
  onAccept,
  onReject,
}) => {
  if (!request) return null;

  return (
    <div className="fixed inset-0 z-[86] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xs rounded-3xl bg-[#1A0928] border border-amber-400/50 p-5 text-center shadow-2xl">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-400 flex items-center justify-center mx-auto mb-3 shadow-lg">
          <Swords className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-base font-black text-white mb-1">PK Match Request!</h3>
        <p className="text-xs text-zinc-200 mb-4">
          <span className="font-black text-amber-300">{request.fromHostName}</span> wants to start a{' '}
          <span className="font-black text-pink-300">5-Minute PK Battle</span>.
        </p>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={onReject}
            className="flex-1 h-10 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold cursor-pointer"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="flex-1 h-10 rounded-xl bg-gradient-to-r from-amber-500 via-pink-500 to-rose-500 text-white text-xs font-black flex items-center justify-center gap-1 cursor-pointer active:scale-95"
          >
            <Swords className="w-3.5 h-3.5" />
            <span>Accept PK</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface IncomingGuestInvitePopupProps {
  invite: IncomingGuestInvite | null;
  onAccept: () => void;
  onReject: () => void;
}

export const IncomingGuestInvitePopup: React.FC<IncomingGuestInvitePopupProps> = ({
  invite,
  onAccept,
  onReject,
}) => {
  if (!invite) return null;

  return (
    <div className="fixed inset-0 z-[85] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xs rounded-3xl bg-[#140A26] border border-cyan-400/45 p-5 text-center shadow-2xl">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center mx-auto mb-3">
          <UserPlus className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-sm font-black text-white mb-1">Guest Invite</h3>
        <p className="text-xs text-zinc-200 mb-4">
          <span className="font-black text-cyan-300">{invite.hostName}</span> invited you to join this
          live stream as a <span className="font-bold text-white">Guest</span>!
        </p>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={onReject}
            className="flex-1 h-10 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold cursor-pointer"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="flex-1 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-black cursor-pointer active:scale-95"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

interface PkContributorsModalProps {
  isOpen: boolean;
  initialSide: 'left' | 'right';
  leftHostName: string;
  leftHostAvatar: string;
  rightHostName: string;
  rightHostAvatar: string;
  leftContributors: PkMatchContributor[];
  rightContributors: PkMatchContributor[];
  leftScore: number;
  rightScore: number;
  onSelectUser?: (contributor: PkMatchContributor) => void;
  onClose: () => void;
}

export const PkContributorsModal: React.FC<PkContributorsModalProps> = ({
  isOpen,
  initialSide,
  leftHostName,
  leftHostAvatar,
  rightHostName,
  rightHostAvatar,
  leftContributors,
  rightContributors,
  leftScore,
  rightScore,
  onSelectUser,
  onClose,
}) => {
  const [activeSide, setActiveSide] = React.useState<'left' | 'right'>(initialSide);

  React.useEffect(() => {
    if (isOpen) {
      setActiveSide(initialSide);
    }
  }, [isOpen, initialSide]);

  if (!isOpen) return null;

  const list = activeSide === 'left' ? leftContributors : rightContributors;
  const isLeadingSide =
    activeSide === 'left' ? leftScore > rightScore : rightScore > leftScore;

  return (
    <div
      className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-end justify-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl bg-[#130A24] border-t border-amber-400/35 p-4 pb-6 shadow-2xl max-h-[72vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mb-3" />
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-black text-white">PK Match Contributors</h3>
            <p className="text-[11px] text-zinc-400">
              Ranked by this PK match only (separate from stream leaderboard)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
            aria-label="Close PK contributors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Side Selector Tabs */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-black/40 border border-white/10 mb-3">
          <button
            type="button"
            onClick={() => setActiveSide('left')}
            className={`min-h-[42px] px-2.5 py-1.5 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${
              activeSide === 'left'
                ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow'
                : 'text-zinc-300 hover:bg-white/5'
            }`}
          >
            <img
              src={leftHostAvatar}
              alt={leftHostName}
              referrerPolicy="no-referrer"
              className="w-6 h-6 rounded-full object-cover border border-white/40 shrink-0"
            />
            <div className="min-w-0 text-left">
              <p className="text-[11px] font-bold truncate">{leftHostName}</p>
              <p className="text-[10px] opacity-85 tabular-nums">{leftScore.toLocaleString()} pts</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveSide('right')}
            className={`min-h-[42px] px-2.5 py-1.5 rounded-xl flex items-center gap-2 transition-colors cursor-pointer ${
              activeSide === 'right'
                ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow'
                : 'text-zinc-300 hover:bg-white/5'
            }`}
          >
            <img
              src={rightHostAvatar}
              alt={rightHostName}
              referrerPolicy="no-referrer"
              className="w-6 h-6 rounded-full object-cover border border-white/40 shrink-0"
            />
            <div className="min-w-0 text-left">
              <p className="text-[11px] font-bold truncate">{rightHostName}</p>
              <p className="text-[10px] opacity-85 tabular-nums">{rightScore.toLocaleString()} pts</p>
            </div>
          </button>
        </div>

        {/* Ranked Contributors List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-0.5">
          {list.length === 0 ? (
            <div className="py-10 text-center">
              <Swords className="w-8 h-8 text-amber-400/50 mx-auto mb-2" />
              <p className="text-xs font-bold text-zinc-200">No match gifts yet</p>
              <p className="text-[11px] text-zinc-400 mt-1">
                Send a gift during this PK match to claim #1 and MVP!
              </p>
            </div>
          ) : (
            list.map((contributor, index) => {
              const rank = index + 1;
              const isMvp = rank === 1 && isLeadingSide;
              const rankBadgeClass =
                rank === 1
                  ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-[#1D1002]'
                  : rank === 2
                  ? 'bg-gradient-to-br from-slate-200 to-slate-400 text-slate-950'
                  : rank === 3
                  ? 'bg-gradient-to-br from-orange-300 to-amber-700 text-white'
                  : 'bg-white/10 text-zinc-300';

              return (
                <button
                  key={contributor.id}
                  type="button"
                  onClick={() => onSelectUser?.(contributor)}
                  className="w-full flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors cursor-pointer text-left"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 tabular-nums ${rankBadgeClass}`}
                    >
                      {rank}
                    </span>
                    <div className="relative shrink-0">
                      <img
                        src={contributor.avatar}
                        alt={contributor.displayName}
                        referrerPolicy="no-referrer"
                        className={`w-10 h-10 rounded-full object-cover ${
                          rank === 1
                            ? 'ring-2 ring-amber-400'
                            : rank === 2
                            ? 'ring-2 ring-slate-300'
                            : rank === 3
                            ? 'ring-2 ring-orange-400'
                            : 'border border-white/20'
                        }`}
                      />
                      {isMvp && (
                        <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-amber-400 text-[#1D1002] text-[8px] font-black tracking-wide shadow">
                          MVP
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white truncate">
                          {contributor.displayName}
                        </span>
                        <LevelBadgeIcon level={contributor.level} size="xs" className="shrink-0" />
                      </div>
                      <p className="text-[10px] text-zinc-400 tabular-nums">
                        {contributor.coins.toLocaleString()} coins · {contributor.giftCount}{' '}
                        {contributor.giftCount === 1 ? 'gift' : 'gifts'}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-xs font-black text-amber-300 tabular-nums">
                      {contributor.points.toLocaleString()}
                    </p>
                    <p className="text-[10px] text-zinc-400">PK pts</p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

interface LiveHostExitModalProps {
  mode: 'pk' | 'cohost_1v1' | 'close_broadcast' | null;
  partnerHostName?: string;
  onEndPkTo1v1: () => void;
  onExitToSolo: () => void;
  onConfirmCloseBroadcast: () => void;
  onCancel: () => void;
}

export const LiveHostExitModal: React.FC<LiveHostExitModalProps> = ({
  mode,
  partnerHostName,
  onEndPkTo1v1,
  onExitToSolo,
  onConfirmCloseBroadcast,
  onCancel,
}) => {
  if (!mode) return null;

  return (
    <div
      className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-xs rounded-3xl bg-[#160B2B] border border-purple-400/40 p-5 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {mode === 'pk' ? (
          <>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center mx-auto mb-3 shadow-lg">
              <Swords className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-base font-black text-white mb-1">Cancel PK Match?</h3>
            <p className="text-xs text-zinc-300 mb-5 leading-relaxed">
              Do you want to cancel this PK match with{' '}
              <span className="font-bold text-amber-300">{partnerHostName || 'Co-Host'}</span>? You
              will stay connected in 1v1 Co-Host.
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 min-h-[44px] rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onEndPkTo1v1}
                className="flex-1 min-h-[44px] rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-black cursor-pointer active:scale-[0.98]"
              >
                Yes, Cancel PK
              </button>
            </div>
          </>
        ) : mode === 'cohost_1v1' ? (
          <>
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center mx-auto mb-3 shadow-lg">
              <Users className="w-6 h-6 text-purple-300" />
            </div>
            <h3 className="text-base font-black text-white mb-1">Return to Solo Live?</h3>
            <p className="text-xs text-zinc-300 mb-5 leading-relaxed">
              Do you want to leave 1v1 Co-Host with{' '}
              <span className="font-bold text-purple-300">{partnerHostName || 'Co-Host'}</span> and
              return to Solo Live?
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 min-h-[44px] rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onExitToSolo}
                className="flex-1 min-h-[44px] rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-black cursor-pointer active:scale-[0.98]"
              >
                Return to Solo
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center mx-auto mb-3">
              <X className="w-6 h-6 text-rose-400" />
            </div>
            <h3 className="text-base font-black text-white mb-1">End Broadcast?</h3>
            <p className="text-xs text-zinc-300 mb-5 leading-relaxed">
              Do you want to end this broadcast? All viewers will be disconnected.
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 min-h-[44px] rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirmCloseBroadcast}
                className="flex-1 min-h-[44px] rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black cursor-pointer active:scale-[0.98]"
              >
                Yes, End Broad
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
