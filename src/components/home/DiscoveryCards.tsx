import React, { memo } from 'react';
import { Crown, Lock, Mic, Radio, Swords, Trophy, Users } from 'lucide-react';
import { LiveStream, PartyRoom, User } from '../../types';
import { LevelBadgeIcon } from '../brand/LevelBadgeIcon';
import {
  DEFAULT_PARTY_BACKGROUND_THEME,
  PARTY_BACKGROUND_CATALOG,
} from '../party/PartyRoomAtmosphere';
import {
  DEFAULT_AVATAR_URL,
  getHdImageUrl,
  getThumbnailImageUrl,
  safeImageSrc,
} from '../../utils/imageHd';

export type ResolvedLiveMode = 'solo' | '1v1' | 'pk';

export interface ResolvedLiveStreamState {
  mode: ResolvedLiveMode;
  secondHost: User | null;
}

/**
 * Resolves the exact real-time Live Card mode from live backend stream state:
 * - 'pk'   ONLY when two hosts are connected AND an official PK match is active
 * - '1v1'  when two hosts are joined together BEFORE PK starts (or after PK ends while still paired)
 * - 'solo' when a single host is streaming alone
 */
export function resolveLiveStreamMode(stream: LiveStream): ResolvedLiveStreamState {
  if (stream.isCoHostConnected === false && stream.liveMode === 'solo') {
    return { mode: 'solo', secondHost: null };
  }
  const candidateSecond = stream.coHost || stream.pkOpponent || null;
  const hasSecondHost = Boolean(
    stream.isCoHostConnected !== false &&
      candidateSecond &&
      (candidateSecond.id || candidateSecond.displayName) &&
      candidateSecond.id !== stream.host?.id
  );
  const secondHost = hasSecondHost ? candidateSecond : null;

  if (!secondHost) {
    return { mode: 'solo', secondHost: null };
  }

  const explicitNotStarted =
    stream.isPkMatchActive === false ||
    stream.pkStatus === 'idle' ||
    stream.pkStatus === 'waiting' ||
    stream.pkStatus === 'connected' ||
    stream.pkStatus === 'ended' ||
    stream.liveMode === '1v1';

  const explicitPkActive =
    stream.isPkMatchActive === true ||
    stream.pkStatus === 'active' ||
    (stream.liveMode === 'pk' && !explicitNotStarted) ||
    (stream.isPK === true && !explicitNotStarted);

  if (explicitPkActive) {
    return { mode: 'pk', secondHost };
  }

  return { mode: '1v1', secondHost };
}

/**
 * Extracts real-time seated users from a Party Room's seat array.
 * Strictly includes ONLY actual users currently sitting on seats (never listeners or fake entries).
 */
export function getSeatedOccupants(room: PartyRoom): User[] {
  const seats = Array.isArray(room.seats) ? room.seats : [];
  const seenIds = new Set<string>();
  const seated: User[] = [];

  for (const seat of seats) {
    const u = seat?.user;
    if (!u || (!u.id && !u.displayName)) continue;
    const key = u.id || `${u.displayName}_${seat.seatIndex}`;
    if (seenIds.has(key)) continue;
    seenIds.add(key);
    seated.push(u);
  }

  return seated;
}

export function getPartySeatCapacity(room: PartyRoom): number {
  const seatArrayLen = Array.isArray(room.seats) ? room.seats.length : 0;
  if (seatArrayLen > 0) return seatArrayLen;
  if (room.level === 4) return 16;
  if (room.level === 3) return 12;
  if (room.level === 2) return 8;
  return 4;
}

function getPartyCardBackground(room: PartyRoom): string {
  const cover = typeof room.coverImageUrl === 'string' ? room.coverImageUrl.trim() : '';
  const customBg =
    typeof room.customBackgroundUrl === 'string' ? room.customBackgroundUrl.trim() : '';
  const themeConfig =
    PARTY_BACKGROUND_CATALOG.find((bg) => bg.id === room.backgroundTheme) ||
    PARTY_BACKGROUND_CATALOG.find((bg) => bg.id === DEFAULT_PARTY_BACKGROUND_THEME);
  const hostAvatar = room.host?.avatar || '';

  // Prefer explicit custom background or custom cover; if cover is just the default host avatar
  // and the room has a selected theme background, still honor explicit cover first, then customBg,
  // then theme PNG, then host avatar.
  if (cover && cover !== hostAvatar) {
    return getHdImageUrl(cover, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL;
  }
  if (customBg) {
    return getHdImageUrl(customBg, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL;
  }
  if (themeConfig?.imageUrl) {
    return themeConfig.imageUrl;
  }
  if (cover) {
    return getHdImageUrl(cover, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL;
  }
  return getThumbnailImageUrl(hostAvatar, DEFAULT_AVATAR_URL) || DEFAULT_AVATAR_URL;
}

function formatCompactCount(count: number): string {
  const safe = Math.max(0, Math.floor(Number(count) || 0));
  if (safe >= 1_000_000) return `${(safe / 1_000_000).toFixed(1)}M`;
  if (safe >= 10_000) return `${(safe / 1_000).toFixed(1)}k`;
  return safe.toLocaleString();
}

function handleCardImageError(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied === '1') return;
  img.dataset.fallbackApplied = '1';
  img.src = DEFAULT_AVATAR_URL;
}

const VipOrSvipBadge: React.FC<{ user?: User | null }> = ({ user }) => {
  if (!user) return null;
  const rawSvip = Number((user as any).svipTier ?? 0);
  const rawVip = Number(user.vipTier ?? 0);

  if (rawSvip > 0) {
    return (
      <span className="inline-flex items-center gap-0.5 px-1.5 py-[1px] rounded bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-amber-950 text-[8.5px] font-black tracking-tight shadow-sm shrink-0">
        <Crown className="w-2.5 h-2.5 fill-amber-950" />
        <span>SVIP {rawSvip}</span>
      </span>
    );
  }

  if (rawVip >= 9) {
    return (
      <span className="inline-flex items-center gap-0.5 px-1.5 py-[1px] rounded bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 text-amber-950 text-[8.5px] font-black tracking-tight shadow-sm shrink-0">
        <Crown className="w-2.5 h-2.5 fill-amber-950" />
        <span>SVIP {rawVip}</span>
      </span>
    );
  }

  if (rawVip > 0) {
    return (
      <span className="inline-flex items-center gap-0.5 px-1.5 py-[1px] rounded bg-amber-500/25 border border-amber-400/50 text-amber-200 text-[8.5px] font-black tracking-tight shrink-0">
        <span>VIP {rawVip}</span>
      </span>
    );
  }

  return null;
};

const FeaturedRankTag: React.FC<{ rank?: 1 | 2 }> = ({ rank }) => {
  if (!rank) return null;
  return (
    <span
      className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[8.5px] font-black uppercase tracking-wider shadow ${
        rank === 1
          ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-amber-950'
          : 'bg-gradient-to-r from-[#EC4899] to-[#7928CA] text-white'
      }`}
    >
      <Trophy className="w-2.5 h-2.5" />
      <span>#{rank}</span>
    </span>
  );
};

interface LiveDiscoveryCardProps {
  stream: LiveStream;
  featuredRank?: 1 | 2;
  onSelect: (stream: LiveStream) => void;
}

/**
 * Unified Live Streaming Card that automatically adapts in real time between:
 * A. SOLO LIVE
 * B. 1 VS 1 LIVE (Not Started)
 * C. PK LIVE (Match Started)
 */
export const LiveDiscoveryCard: React.FC<LiveDiscoveryCardProps> = memo(({
  stream,
  featuredRank,
  onSelect,
}) => {
  const { mode, secondHost } = resolveLiveStreamMode(stream);
  const viewerCount = Math.max(0, Number(stream.viewerCount) || 0);
  const isClosing = stream.isHostPresent === false;

  const borderClasses =
    mode === 'pk'
      ? 'border-[#EC4899]/70 hover:border-[#F43F5E] shadow-[0_8px_24px_rgba(236,72,153,0.18)]'
      : mode === '1v1'
      ? 'border-cyan-400/55 hover:border-cyan-300 shadow-[0_8px_24px_rgba(6,182,212,0.14)]'
      : featuredRank === 1
      ? 'border-amber-400/75 hover:border-amber-300 shadow-[0_8px_24px_rgba(245,158,11,0.16)]'
      : featuredRank === 2
      ? 'border-[#EC4899]/65 hover:border-[#EC4899] shadow-[0_8px_24px_rgba(236,72,153,0.14)]'
      : 'border-[#A855F7]/25 hover:border-[#A855F7]/60 shadow-lg shadow-black/40';

  const handleClick = () => onSelect(stream);

  // =========================================================================
  // B. 1 VS 1 LIVE (NOT STARTED) & C. PK LIVE (MATCH STARTED)
  // =========================================================================
  if ((mode === '1v1' || mode === 'pk') && secondHost) {
    const isPk = mode === 'pk';
    const host1Img = getThumbnailImageUrl(
      stream.coverImageUrl || stream.thumbnail || stream.host.avatar,
      DEFAULT_AVATAR_URL
    );
    const host2Img = getThumbnailImageUrl(secondHost.avatar, DEFAULT_AVATAR_URL);

    const isCardHostB =
      stream.coHostRole === 'hostB' ||
      Boolean(stream.pkHostBId && stream.host?.id && stream.pkHostBId === stream.host.id);
    const rawScoreA = Math.max(0, Number(stream.pkLeftScore) || 0);
    const rawScoreB = Math.max(0, Number(stream.pkRightScore) || 0);
    const leftScore = isCardHostB ? rawScoreB : rawScoreA;
    const rightScore = isCardHostB ? rawScoreA : rawScoreB;
    const totalScore = leftScore + rightScore;
    const leftPct = totalScore > 0 ? Math.min(88, Math.max(12, Math.round((leftScore / totalScore) * 100))) : 50;

    return (
      <button
        type="button"
        onClick={handleClick}
        className={`group relative w-full text-left rounded-2xl overflow-hidden bg-[#140D29] border cursor-pointer active:scale-[0.985] hover:-translate-y-0.5 transition-all duration-200 ${borderClasses}`}
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#181032]">
          {/* Dual Split-Screen Portraits */}
          <div className="absolute inset-0 grid grid-cols-2">
            {/* Left Host */}
            <div className="relative h-full w-full overflow-hidden">
              <img
                src={host1Img}
                alt={stream.host.displayName}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={handleCardImageError}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className={`absolute inset-0 ${
                  isPk
                    ? 'bg-gradient-to-br from-rose-500/20 via-transparent to-black/35'
                    : 'bg-gradient-to-br from-cyan-500/15 via-transparent to-black/30'
                }`}
              />
            </div>

            {/* Right Host */}
            <div className="relative h-full w-full overflow-hidden">
              <img
                src={host2Img}
                alt={secondHost.displayName}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={handleCardImageError}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className={`absolute inset-0 ${
                  isPk
                    ? 'bg-gradient-to-bl from-indigo-500/25 via-transparent to-black/35'
                    : 'bg-gradient-to-bl from-purple-500/20 via-transparent to-black/30'
                }`}
              />
            </div>
          </div>

          {/* Center Split Energy Seam */}
          <div
            className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] z-10 ${
              isPk
                ? 'bg-gradient-to-b from-amber-300 via-[#EC4899] to-indigo-400 shadow-[0_0_12px_rgba(236,72,153,0.9)]'
                : 'bg-gradient-to-b from-cyan-300/90 via-white/80 to-purple-400/90 shadow-[0_0_10px_rgba(34,211,238,0.7)]'
            }`}
          />

          {/* Center VS or PK Indicator */}
          <div className="absolute top-[43%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
            {isPk ? (
              <div className="relative flex items-center justify-center">
                <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-indigo-500 blur-md opacity-75" />
                <div className="relative px-2.5 py-1 rounded-xl bg-gradient-to-r from-[#F43F5E] via-[#EC4899] to-[#7C3AED] border border-amber-300/80 shadow-xl flex items-center gap-1">
                  <Swords className="w-3 h-3 text-amber-200 shrink-0" />
                  <span className="text-[11px] font-black italic tracking-wider text-white drop-shadow">
                    PK
                  </span>
                </div>
              </div>
            ) : (
              <div className="relative flex items-center justify-center">
                <div className="absolute -inset-1 rounded-full bg-cyan-400/35 blur-sm" />
                <div className="relative w-8 h-8 rounded-full bg-[#0E0920]/90 border-2 border-cyan-300/90 shadow-lg flex items-center justify-center">
                  <span className="text-[10.5px] font-black italic tracking-tight bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">
                    VS
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Top & Bottom Contrast Scrims */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/75 via-black/30 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080512] via-[#080512]/85 to-transparent pointer-events-none" />

          {/* Top Row: Mode Label (1 VS 1 or PK) + Live Viewer Count */}
          <div className="absolute top-2 left-2 right-2 z-20 flex items-center justify-between gap-1">
            <div className="flex items-center gap-1 min-w-0">
              {isPk ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 text-white text-[9.5px] font-black tracking-wider uppercase shadow-md border border-white/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-ping" />
                  <span>PK</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0E172E]/85 backdrop-blur-md text-cyan-200 text-[9.5px] font-black tracking-wider uppercase border border-cyan-400/50 shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span>1 VS 1</span>
                </span>
              )}
              <FeaturedRankTag rank={featuredRank} />
            </div>

            {isClosing ? (
              <span className="px-1.5 py-0.5 rounded-md bg-rose-600/90 text-white text-[9px] font-extrabold animate-pulse shrink-0">
                Closing
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/12 text-white text-[10px] font-bold tabular-nums shrink-0">
                <Users className="w-2.5 h-2.5 text-zinc-300" />
                <span>{formatCompactCount(viewerCount)}</span>
              </span>
            )}
          </div>

          {/* Bottom Content: Primary Host (Left) + Second Host Identity (Right) */}
          <div className="absolute bottom-2 left-2 right-2 z-20 flex flex-col gap-1.5">
            {/* Shared live PK score bar & scores when PK is active */}
            {isPk && (
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center justify-between text-[9px] font-black tabular-nums leading-none drop-shadow">
                  <span className="text-pink-200">{formatCompactCount(leftScore)}</span>
                  <span className="text-indigo-200">{formatCompactCount(rightScore)}</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-indigo-500/80 overflow-hidden flex border border-white/15">
                  <div
                    className="h-full bg-gradient-to-r from-rose-500 to-pink-400 transition-all duration-300"
                    style={{ width: `${leftPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Dual Identity Strip: Primary Host Title + Opposite Host Identity */}
            <div className="flex items-end justify-between gap-1.5">
              {/* Primary Host (Main Card Title) */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1 mb-0.5">
                  <LevelBadgeIcon level={stream.host.level ?? 0} size="xs" className="shrink-0" />
                  <VipOrSvipBadge user={stream.host} />
                </div>
                <p className="text-[11.5px] font-extrabold text-white truncate leading-tight drop-shadow">
                  {stream.host.displayName}
                </p>
              </div>

              {/* Opposite Host Identity */}
              <div className="min-w-0 max-w-[44%] text-right flex flex-col items-end">
                <div className="flex items-center justify-end gap-1 mb-0.5">
                  <LevelBadgeIcon level={secondHost.level ?? 0} size="xs" className="shrink-0" />
                </div>
                <div className="flex items-center justify-end gap-1 max-w-full">
                  <span className="text-[10px] font-semibold text-zinc-200 truncate leading-tight drop-shadow">
                    {secondHost.displayName}
                  </span>
                  <img
                    src={safeImageSrc(secondHost.avatar, DEFAULT_AVATAR_URL)}
                    alt={secondHost.displayName}
                    referrerPolicy="no-referrer"
                onError={handleCardImageError}
                    className={`w-4 h-4 rounded-full object-cover shrink-0 border ${
                      isPk ? 'border-indigo-400' : 'border-cyan-300'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </button>
    );
  }

  // =========================================================================
  // A. SOLO LIVE CARD
  // =========================================================================
  const soloImage = getThumbnailImageUrl(
    stream.coverImageUrl || stream.thumbnail || stream.host.avatar,
    DEFAULT_AVATAR_URL
  );

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`group relative w-full text-left rounded-2xl overflow-hidden bg-[#140D29] border cursor-pointer active:scale-[0.985] hover:-translate-y-0.5 transition-all duration-200 ${borderClasses}`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1D1339]">
        <img
          src={soloImage}
          alt={stream.host.displayName}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={handleCardImageError}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top & Bottom Scrims */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/70 via-black/25 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080512] via-[#080512]/80 to-transparent pointer-events-none" />

        {/* Top Row: LIVE + SOLO Badge & Viewer Count */}
        <div className="absolute top-2 left-2 right-2 z-10 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1 min-w-0">
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-rose-600/95 text-white text-[9px] font-black tracking-wider uppercase shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span>LIVE</span>
            </span>
            <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/15 text-zinc-100 text-[8.5px] font-extrabold tracking-wider uppercase">
              SOLO
            </span>
            <FeaturedRankTag rank={featuredRank} />
          </div>

          {isClosing ? (
            <span className="px-1.5 py-0.5 rounded-md bg-rose-600/90 text-white text-[9px] font-extrabold animate-pulse shrink-0">
              Closing
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/12 text-white text-[10px] font-bold tabular-nums shrink-0">
              <Users className="w-2.5 h-2.5 text-[#C084FC]" />
              <span>{formatCompactCount(viewerCount)}</span>
            </span>
          )}
        </div>

        {/* Bottom Host Profile, Level, VIP/SVIP & Stream Title */}
        <div className="absolute bottom-2 left-2 right-2 z-10 flex flex-col gap-1">
          <div className="flex items-center gap-1 flex-wrap">
            <LevelBadgeIcon level={stream.host.level ?? 0} size="xs" className="shrink-0" />
            <VipOrSvipBadge user={stream.host} />
          </div>

          <div className="flex items-center gap-1.5 min-w-0">
            <img
              src={getThumbnailImageUrl(stream.host.avatar, DEFAULT_AVATAR_URL, 96)}
              alt={stream.host.displayName}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={handleCardImageError}
              className="w-5 h-5 rounded-full object-cover border border-rose-400/80 shrink-0"
            />
            <span className="text-[11.5px] font-extrabold text-white truncate drop-shadow">
              {stream.host.displayName}
            </span>
            {stream.countryFlag && (
              <span className="text-[10px] shrink-0">{stream.countryFlag}</span>
            )}
          </div>

          {stream.title && (
            <p className="text-[10.5px] font-medium text-zinc-200/95 line-clamp-1 leading-tight drop-shadow">
              {stream.title}
            </p>
          )}
        </div>
      </div>
    </button>
  );
});
LiveDiscoveryCard.displayName = 'LiveDiscoveryCard';

interface PartyDiscoveryCardProps {
  room: PartyRoom;
  featuredRank?: 1 | 2;
  onSelect: (room: PartyRoom) => void;
}

/**
 * Party Room Discovery Card:
 * - Room cover/background (or host avatar fallback)
 * - Clear PARTY label + prominent live viewer count (separate from occupied seats)
 * - Host name, Level, VIP/SVIP badge
 * - Bottom Seat Occupants Preview displaying actual circular DPs of currently seated users
 *   (adapts cleanly for 1-4, 5-8, 9-16 seated users with +N overflow indicator)
 */
export const PartyDiscoveryCard: React.FC<PartyDiscoveryCardProps> = memo(({
  room,
  featuredRank,
  onSelect,
}) => {
  const viewerCount = Math.max(0, Number(room.activeViewers) || 0);
  const seatedUsers = getSeatedOccupants(room);
  const seatedCount = seatedUsers.length;
  const seatCapacity = getPartySeatCapacity(room);
  const isClosing = room.isHostPresent === false;
  const cardBackground = getPartyCardBackground(room);

  // Dynamic avatar preview count: show up to 4 when <=4 seated, or 4-5 with +N badge for 8/12/16-seat rooms
  const maxVisibleDps = seatedCount <= 4 ? 4 : 5;
  const visibleSeatedUsers = seatedUsers.slice(0, maxVisibleDps);
  const overflowCount = Math.max(0, seatedCount - visibleSeatedUsers.length);

  const borderClasses =
    featuredRank === 1
      ? 'border-amber-400/75 hover:border-amber-300 shadow-[0_8px_24px_rgba(245,158,11,0.16)]'
      : featuredRank === 2
      ? 'border-[#C084FC]/70 hover:border-[#E879F9] shadow-[0_8px_24px_rgba(168,85,247,0.18)]'
      : 'border-[#A855F7]/30 hover:border-[#C084FC]/70 shadow-lg shadow-black/40';

  return (
    <button
      type="button"
      onClick={() => onSelect(room)}
      className={`group relative w-full text-left rounded-2xl overflow-hidden bg-[#150D2D] border cursor-pointer active:scale-[0.985] hover:-translate-y-0.5 transition-all duration-200 ${borderClasses}`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1E133D]">
        {/* Room Cover / Background Image */}
        <img
          src={cardBackground}
          alt={room.title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={handleCardImageError}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top & Bottom Contrast Scrims */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/75 via-black/30 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#090514] via-[#090514]/88 to-transparent pointer-events-none" />

        {/* Top Row: PARTY Label + Private Lock + Live Viewer Count */}
        <div className="absolute top-2 left-2 right-2 z-10 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1 min-w-0">
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-[9px] font-black tracking-wider uppercase shadow-sm">
              <Mic className="w-2.5 h-2.5 shrink-0" />
              <span>PARTY</span>
            </span>
            {room.isPrivate && (
              <span
                className="inline-flex items-center justify-center w-4.5 h-4.5 rounded-md bg-amber-500/85 text-amber-950 shadow-sm shrink-0"
                title="Private Party Room"
              >
                <Lock className="w-2.5 h-2.5 stroke-[2.5]" />
              </span>
            )}
            <FeaturedRankTag rank={featuredRank} />
          </div>

          {isClosing ? (
            <span className="px-1.5 py-0.5 rounded-md bg-rose-600/90 text-white text-[9px] font-extrabold animate-pulse shrink-0">
              Closing
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/12 text-white text-[10px] font-bold tabular-nums shrink-0"
              title="Live Viewers"
            >
              <Users className="w-2.5 h-2.5 text-[#E879F9]" />
              <span>{formatCompactCount(viewerCount)}</span>
            </span>
          )}
        </div>

        {/* Bottom Host Info + Title + Real-Time Seat Occupants Preview */}
        <div className="absolute bottom-2 left-2 right-2 z-10 flex flex-col gap-1.5">
          {/* Host Badges & Name */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1 flex-wrap">
              <LevelBadgeIcon level={room.host?.level ?? 0} size="xs" className="shrink-0" />
              <VipOrSvipBadge user={room.host} />
            </div>

            <div className="flex items-center gap-1.5 min-w-0">
              <img
                src={getThumbnailImageUrl(room.host?.avatar, DEFAULT_AVATAR_URL, 96)}
                alt={room.host?.displayName || 'Host'}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={handleCardImageError}
                className="w-5 h-5 rounded-full object-cover border border-[#C084FC] shrink-0"
              />
              <span className="text-[11.5px] font-extrabold text-white truncate drop-shadow">
                {room.host?.displayName || 'Party Host'}
              </span>
              {room.countryFlag && (
                <span className="text-[10px] shrink-0">{room.countryFlag}</span>
              )}
            </div>

            {room.title && (
              <p className="text-[10.5px] font-medium text-zinc-200/95 line-clamp-1 leading-tight drop-shadow">
                {room.title}
              </p>
            )}
          </div>

          {/* Seat Occupants Preview Strip (Actual Seated Users ONLY) */}
          <div className="pt-1.5 border-t border-white/10 flex items-center justify-between gap-1.5">
            {seatedCount > 0 ? (
              <div className="flex items-center min-w-0">
                <div className={`flex items-center ${seatedCount <= 4 ? 'gap-1' : '-space-x-1.5'}`}>
                  {visibleSeatedUsers.map((occupant, idx) => (
                    <img
                      key={occupant.id || `${occupant.displayName}_${idx}`}
                      src={getThumbnailImageUrl(occupant.avatar, DEFAULT_AVATAR_URL, 80)}
                      alt={occupant.displayName || 'Seated user'}
                      title={occupant.displayName}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={handleCardImageError}
                      className="w-6 h-6 rounded-full object-cover border-[1.5px] border-[#120A24] ring-1 ring-[#C084FC]/50 bg-[#231542] shrink-0"
                    />
                  ))}
                  {overflowCount > 0 && (
                    <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] border-[1.5px] border-[#120A24] text-[9px] font-black text-white flex items-center justify-center shrink-0 tabular-nums shadow">
                      +{overflowCount}
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-zinc-300/85">
                <Radio className="w-2.5 h-2.5 text-[#C084FC]" />
                <span>Open Stage</span>
              </span>
            )}

            <span className="text-[9px] font-bold text-[#D8B4FE] tabular-nums shrink-0">
              {seatedCount}/{seatCapacity}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
});
PartyDiscoveryCard.displayName = 'PartyDiscoveryCard';
