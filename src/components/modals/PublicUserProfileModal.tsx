import React, { useEffect, useState } from 'react';
import {
  X,
  UserPlus,
  UserCheck,
  MessageCircle,
  Crown,
  Copy,
  Check,
  Users,
  Sparkles,
  Heart,
  Eye,
  Play,
  Film,
  MapPin,
  Shield,
} from 'lucide-react';
import { formatGiftNumber } from '../../utils/numberFormat';
import { useApp } from '../../context/AppContext';
import { User, UserBadgeId } from '../../types';
import { fetchUserFollowCounts } from '../../services/userDirectoryService';
import { subscribeToPublicUserProfile } from '../../services/firebase';
import { subscribeToUserBadgeStats } from '../../services/badgeService';
import { subscribeToCreatorReels, Reel } from '../../services/reelsService';
import { UserBadgeStrip } from '../badges/UserBadgeIcon';
import { copyToClipboard } from '../../utils/clipboard';
import {
  cacheUserProfileSnippet,
  getCachedUserProfileSnippet,
} from '../../services/profileSnippetCache';
import {
  resolveUserBlueTickVerified,
  resolveUserGreenTickVerified,
} from '../../services/adminModerationService';
import { VerificationTicksInfoModal } from '../badges/VerificationTicks';
import { VerificationBadge } from '../badges/VerificationBadge';
import { DEFAULT_AVATAR_URL, handleAvatarImgError, safeImageSrc } from '../../utils/imageHd';
import { LinkedBioText } from '../../utils/bioLinkHelper';

export const PublicUserProfileModal: React.FC = () => {
  const {
    viewingPublicUser,
    closePublicUserProfile,
    currentUser,
    followingUserIds,
    followerUserIds,
    toggleFollowUser,
    startDirectMessage,
    videos,
  } = useApp();

  const [followBusy, setFollowBusy] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [counts, setCounts] = useState<{ followersCount: number; followingCount: number; friendsCount: number }>({
    followersCount: 0,
    followingCount: 0,
    friendsCount: 0,
  });
  const [creatorReels, setCreatorReels] = useState<Reel[]>([]);
  const [badgeIds, setBadgeIds] = useState<UserBadgeId[]>([]);
  const [liveProfile, setLiveProfile] = useState<Record<string, any> | null>(null);
  const [showTicksInfo, setShowTicksInfo] = useState(false);
  const [playingVideo, setPlayingVideo] = useState<{
    id: string;
    title: string;
    description?: string;
    videoUrl?: string;
    thumbnail?: string;
    likes: number;
    views: number;
    comments: number;
  } | null>(null);

  useEffect(() => {
    if (!viewingPublicUser?.id) return;
    let cancelled = false;
    setLiveProfile(null);
    setBadgeIds(viewingPublicUser.equippedBadgeIds || []);
    setCounts({
      followersCount: Number(viewingPublicUser.followersCount ?? 0),
      followingCount: Number(viewingPublicUser.followingCount ?? 0),
      friendsCount: 0,
    });

    // Hydrate immediately from Service Worker Cache Storage for instant load & offline viewing
    getCachedUserProfileSnippet(viewingPublicUser.id)
      .then((snippet) => {
        if (cancelled || !snippet) return;
        setLiveProfile((prev) => prev || snippet);
        if (Array.isArray(snippet.equippedBadgeIds) && snippet.equippedBadgeIds.length > 0) {
          setBadgeIds((prev) => (prev.length > 0 ? prev : snippet.equippedBadgeIds || []));
        }
        setCounts((prev) => ({
          followersCount: prev.followersCount || snippet.followersCount,
          followingCount: prev.followingCount || snippet.followingCount,
          friendsCount: prev.friendsCount,
        }));
      })
      .catch(() => {});

    // Cache the base snippet immediately so even quick previews remain available offline
    void cacheUserProfileSnippet(viewingPublicUser);

    fetchUserFollowCounts(viewingPublicUser.id)
      .then((res) => {
        if (!cancelled) {
          setCounts({
            followersCount: res.followersCount,
            followingCount: res.followingCount,
            friendsCount: res.friendsCount,
          });
        }
      })
      .catch(() => {});

    const unsubProfile = subscribeToPublicUserProfile(viewingPublicUser.id, (data) => {
      if (!cancelled && data) {
        setLiveProfile(data);
        if (Array.isArray(data.equippedBadgeIds)) {
          setBadgeIds(data.equippedBadgeIds);
        }
        void cacheUserProfileSnippet({
          ...viewingPublicUser,
          ...data,
          id: viewingPublicUser.id,
        });
      }
    });

    const unsubBadges = subscribeToUserBadgeStats(viewingPublicUser.id, (stats) => {
      if (!cancelled && stats?.equippedBadgeIds?.length) {
        setBadgeIds(stats.equippedBadgeIds);
      }
    });

    const unsubCreatorReels = subscribeToCreatorReels(viewingPublicUser.id, (reels) => {
      if (!cancelled) {
        setCreatorReels(reels);
      }
    });

    return () => {
      cancelled = true;
      unsubProfile();
      unsubBadges();
      unsubCreatorReels();
    };
  }, [viewingPublicUser]);

  if (!viewingPublicUser) return null;

  const profileUser: User = {
    ...viewingPublicUser,
    displayName: String(liveProfile?.displayName || viewingPublicUser.displayName || 'Alpha Mate'),
    username: String(liveProfile?.username || viewingPublicUser.username || 'user'),
    uniqueId: String(liveProfile?.uniqueId || viewingPublicUser.uniqueId || viewingPublicUser.id),
    avatar:
      safeImageSrc(
        liveProfile?.avatar || liveProfile?.photoURL || viewingPublicUser.avatar,
        DEFAULT_AVATAR_URL
      ) || DEFAULT_AVATAR_URL,
    bio: liveProfile?.bio !== undefined ? String(liveProfile.bio || '') : (viewingPublicUser.bio || ''),
    level: Math.max(0, Number(liveProfile?.level ?? viewingPublicUser.level ?? 0)),
    vipTier: Math.max(0, Number(liveProfile?.vipTier ?? viewingPublicUser.vipTier ?? 0)),
    isVerified: liveProfile
      ? resolveUserBlueTickVerified(liveProfile, false)
      : resolveUserBlueTickVerified(viewingPublicUser as Record<string, any>, false),
    isAccountVerified: false,
    countryFlag: liveProfile?.countryFlag ?? viewingPublicUser.countryFlag,
  };

  const isMe = profileUser.id === currentUser.id;
  const isFollowing = followingUserIds.includes(profileUser.id);
  const followsMe = followerUserIds.includes(profileUser.id);

  // Real-time aggregated Moments/Reels engagement counts & playable videos list for this creator
  const creatorVideoItems: Array<{
    id: string;
    title: string;
    description?: string;
    videoUrl?: string;
    thumbnail?: string;
    likes: number;
    comments: number;
    views: number;
  }> = [];
  const seenVideoIds = new Set<string>();
  creatorReels.forEach((r) => {
    if (seenVideoIds.has(r.id)) return;
    seenVideoIds.add(r.id);
    creatorVideoItems.push({
      id: r.id,
      title: r.title || 'Uploaded Video',
      description: r.caption,
      videoUrl: r.videoUrl,
      thumbnail: r.thumbnailUrl,
      likes: Math.max(0, r.likesCount || 0),
      comments: Math.max(0, r.commentsCount || 0),
      views: Math.max(0, r.viewsCount || 0),
    });
  });
  videos.forEach((v) => {
    if (v.user.id === profileUser.id && !seenVideoIds.has(v.id)) {
      seenVideoIds.add(v.id);
      creatorVideoItems.push({
        id: v.id,
        title: v.title || 'Uploaded Video',
        description: v.description,
        videoUrl: v.videoUrl,
        thumbnail: v.thumbnail,
        likes: Math.max(0, v.likes || 0),
        comments: Math.max(0, v.commentsCount || 0),
        views: Math.max(0, v.viewsCount || 0),
      });
    }
  });
  let totalCreatorLikes = 0;
  let totalCreatorComments = 0;
  let totalCreatorViews = 0;
  creatorVideoItems.forEach((entry) => {
    totalCreatorLikes += entry.likes;
    totalCreatorComments += entry.comments;
    totalCreatorViews += entry.views;
  });

  const handleToggleFollow = async () => {
    if (isMe || followBusy) return;
    setFollowBusy(true);
    try {
      const next = await toggleFollowUser(profileUser);
      setCounts((prev) => ({
        ...prev,
        followersCount: Math.max(0, prev.followersCount + (next ? 1 : -1)),
        friendsCount: followsMe
          ? Math.max(0, prev.friendsCount + (next ? 1 : -1))
          : prev.friendsCount,
      }));
    } finally {
      setFollowBusy(false);
    }
  };

  const handleCopyId = async () => {
    await copyToClipboard(profileUser.uniqueId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1800);
  };

  const handleMessage = async () => {
    const target: User = profileUser;
    closePublicUserProfile();
    await startDirectMessage(target);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${profileUser.displayName} profile`}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={closePublicUserProfile}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#110A22] border border-[#A855F7]/35 shadow-2xl text-white"
      >
        {/* Top Cover Header */}
        <div className="relative h-24 bg-gradient-to-r from-[#581C87] via-[#7928CA] to-[#EC4899]">
          <button
            type="button"
            onClick={closePublicUserProfile}
            aria-label="Close profile"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 border border-white/15 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 pb-6 -mt-10 relative">
          <div className="flex items-end justify-between gap-3">
            <div className="relative shrink-0 mb-1.5">
              <img
                src={safeImageSrc(profileUser.avatar, DEFAULT_AVATAR_URL)}
                alt=""
                referrerPolicy="no-referrer"
                onError={(e) => handleAvatarImgError(e)}
                className="w-20 h-20 rounded-full object-cover border-4 border-[#110A22] shadow-xl bg-[#1A1033]"
              />
              {profileUser.countryFlag && (
                <span className="absolute top-0 right-0 text-sm bg-[#110A22] rounded-full px-1 shadow">
                  {profileUser.countryFlag}
                </span>
              )}
              <VerificationBadge
                isVerified={Boolean(profileUser.isAccountVerified)}
                isRespected={Boolean(profileUser.isVerified)}
                size="sm"
                position="bottom-center"
                onClick={() => setShowTicksInfo(true)}
              />
            </div>

            {!isMe && (
              <div className="flex items-center gap-2 pb-1">
                <button
                  type="button"
                  disabled={followBusy}
                  onClick={handleToggleFollow}
                  className={`min-h-[40px] px-4 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 disabled:opacity-60 ${
                    isFollowing && followsMe
                      ? 'bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/45 text-emerald-300'
                      : isFollowing
                      ? 'bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-200'
                      : followsMe
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25'
                      : 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-lg shadow-[#EC4899]/25'
                  }`}
                >
                  {isFollowing ? (
                    <>
                      <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{followsMe ? 'Friends' : 'Following'}</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>{followsMe ? 'Follow Back' : 'Follow'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleMessage}
                  className="min-h-[40px] px-3.5 rounded-xl bg-[#1E133B] hover:bg-[#2A1B52] border border-[#A855F7]/35 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#EC4899]" />
                  <span>Chat</span>
                </button>
              </div>
            )}
          </div>

          {/* Identity */}
          <div className="mt-3 space-y-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h2 className="text-lg font-black text-white">{profileUser.displayName}</h2>
              {badgeIds.length > 0 && <UserBadgeStrip badgeIds={badgeIds} size="sm" />}
            </div>

            <div className="flex items-center gap-2 flex-wrap text-xs text-zinc-400">
              <span>@{profileUser.username}</span>
              <span>•</span>
              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-[11px] cursor-pointer"
              >
                <span>ID: {profileUser.uniqueId}</span>
                {copiedId ? (
                  <Check className="w-3 h-3 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3 text-zinc-400" />
                )}
              </button>
            </div>

            {followsMe && !isMe && (
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-bold text-emerald-300">
                <Sparkles className="w-3 h-3" />
                <span>{isFollowing ? 'Mutual Friends' : 'Follows you'}</span>
              </div>
            )}

            <p dir="auto" className="text-xs text-zinc-300 pt-1 leading-relaxed break-words whitespace-pre-wrap">
              <LinkedBioText text={profileUser.bio || 'Alpha Mate Member'} />
            </p>
          </div>

          {/* Level / VIP & Real-Time Engagement Stats */}
          <div className="mt-4 grid grid-cols-4 gap-1.5">
            <div className="p-2 rounded-2xl bg-[#180E30] border border-white/10 text-center">
              <div className="text-sm font-black text-white tabular-nums">
                {counts.followersCount.toLocaleString()}
              </div>
              <div className="text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5">
                <Users className="w-2.5 h-2.5" />
                <span>Followers</span>
              </div>
            </div>
            <div className="p-2 rounded-2xl bg-[#180E30] border border-white/10 text-center">
              <div className="text-sm font-black text-white tabular-nums">
                {counts.followingCount.toLocaleString()}
              </div>
              <div className="text-[9.5px] text-zinc-400 mt-0.5">Following</div>
            </div>
            <div className="p-2 rounded-2xl bg-[#180E30] border border-emerald-500/20 text-center">
              <div className="text-sm font-black text-emerald-300 tabular-nums">
                {counts.friendsCount.toLocaleString()}
              </div>
              <div className="text-[9.5px] text-emerald-300/80 mt-0.5">Friends</div>
            </div>
            <div className="p-2 rounded-2xl bg-[#180E30] border border-white/10 text-center">
              <div className="text-sm font-black text-amber-300 flex items-center justify-center gap-0.5">
                {profileUser.vipTier > 0 ? (
                  <>
                    <Crown className="w-3 h-3" />
                    <span>VIP {profileUser.vipTier}</span>
                  </>
                ) : (
                  <span>Lv.{profileUser.level}</span>
                )}
              </div>
              <div className="text-[9.5px] text-zinc-400 mt-0.5">
                {profileUser.vipTier > 0 ? `Lv.${profileUser.level}` : 'Tier Rank'}
              </div>
            </div>
          </div>

          {/* Complete Profile Info Tags (Country, Agency/Family, Gifted Total) */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {(liveProfile?.country || profileUser.country) && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-[10.5px] text-zinc-200">
                <MapPin className="w-3 h-3 text-[#EC4899]" />
                <span>
                  {profileUser.countryFlag ? `${profileUser.countryFlag} ` : ''}
                  {liveProfile?.country || profileUser.country}
                </span>
              </span>
            )}
            {(liveProfile?.familyCrew || profileUser.familyCrew) && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#7928CA]/20 border border-[#A855F7]/35 text-[10.5px] text-purple-200 font-semibold">
                <Shield className="w-3 h-3 text-[#C084FC]" />
                <span>{liveProfile?.familyCrew || profileUser.familyCrew}</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-400/30 text-[10.5px] text-amber-200 font-semibold">
              <Film className="w-3 h-3 text-amber-300" />
              <span>{creatorVideoItems.length} Uploaded Videos</span>
            </span>
          </div>

          {/* Real-Time Moments Stats: Videos, Likes, Views, Comments */}
          <div className="mt-2.5 grid grid-cols-4 gap-1.5">
            <div className="p-2 rounded-2xl bg-[#180E30]/80 border border-white/10 text-center">
              <div className="text-sm font-black text-amber-300 tabular-nums">
                {formatGiftNumber(creatorVideoItems.length)}
              </div>
              <div className="text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5">
                <Film className="w-2.5 h-2.5 text-amber-300" />
                <span>Videos</span>
              </div>
            </div>
            <div className="p-2 rounded-2xl bg-[#180E30]/80 border border-white/10 text-center">
              <div className="text-sm font-black text-rose-300 tabular-nums">
                {formatGiftNumber(totalCreatorLikes)}
              </div>
              <div className="text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5">
                <Heart className="w-2.5 h-2.5 text-rose-400" />
                <span>Likes</span>
              </div>
            </div>
            <div className="p-2 rounded-2xl bg-[#180E30]/80 border border-white/10 text-center">
              <div className="text-sm font-black text-cyan-200 tabular-nums">
                {formatGiftNumber(totalCreatorViews)}
              </div>
              <div className="text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5">
                <Eye className="w-2.5 h-2.5 text-cyan-300" />
                <span>Views</span>
              </div>
            </div>
            <div className="p-2 rounded-2xl bg-[#180E30]/80 border border-white/10 text-center">
              <div className="text-sm font-black text-purple-200 tabular-nums">
                {formatGiftNumber(totalCreatorComments)}
              </div>
              <div className="text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5">
                <MessageCircle className="w-2.5 h-2.5 text-purple-300" />
                <span>Replies</span>
              </div>
            </div>
          </div>

          {/* Uploaded Videos Gallery (Tap any video to watch) */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-[#EC4899]" />
                <span>Uploaded Videos ({creatorVideoItems.length})</span>
              </h3>
              <span className="text-[10px] text-zinc-500">Tap to watch</span>
            </div>

            {creatorVideoItems.length === 0 ? (
              <div className="py-5 px-3 rounded-2xl bg-[#180E30]/60 border border-white/5 text-center text-[11px] text-zinc-400">
                No uploaded videos yet.
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {creatorVideoItems.map((vid) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setPlayingVideo(vid)}
                    className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#180E30] border border-white/10 hover:border-[#EC4899]/60 group text-left cursor-pointer"
                  >
                    {vid.thumbnail ? (
                      <img
                        src={safeImageSrc(vid.thumbnail, DEFAULT_AVATAR_URL)}
                        alt={vid.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : vid.videoUrl ? (
                      <video
                        src={vid.videoUrl}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#211340]">
                        <Film className="w-6 h-6 text-zinc-500" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                    <div className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center text-white">
                      <Play className="w-3 h-3 fill-white" />
                    </div>
                    <div className="absolute bottom-1.5 left-1.5 right-1.5">
                      <p className="text-[10px] font-bold text-white truncate">{vid.title}</p>
                      <div className="flex items-center gap-1.5 text-[9px] text-zinc-300">
                        <span>👁 {formatGiftNumber(vid.views)}</span>
                        <span>♥ {formatGiftNumber(vid.likes)}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full Video Player Modal for Creator Videos */}
      {playingVideo && (
        <div
          onClick={() => setPlayingVideo(null)}
          className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-md flex items-center justify-center p-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#110A22] border border-[#A855F7]/40 overflow-hidden shadow-2xl"
          >
            <div className="px-4 py-3 flex items-center justify-between border-b border-white/10">
              <div className="min-w-0">
                <h4 className="text-xs font-black text-white truncate">{playingVideo.title}</h4>
                <p className="text-[10px] text-zinc-400 truncate">
                  {profileUser.displayName} • 👁 {formatGiftNumber(playingVideo.views)} • ♥{' '}
                  {formatGiftNumber(playingVideo.likes)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPlayingVideo(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black aspect-[9/14] max-h-[70dvh] flex items-center justify-center">
              {playingVideo.videoUrl ? (
                <video
                  src={playingVideo.videoUrl}
                  poster={playingVideo.thumbnail}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-center p-6 text-xs text-zinc-400">
                  Video file preview unavailable.
                </div>
              )}
            </div>
            {playingVideo.description && (
              <div className="px-4 py-2.5 text-[11px] text-zinc-300 border-t border-white/10">
                {playingVideo.description}
              </div>
            )}
          </div>
        </div>
      )}

      <VerificationTicksInfoModal
        isOpen={showTicksInfo}
        onClose={() => setShowTicksInfo(false)}
        displayName={profileUser.displayName}
        isAccountVerified={Boolean(profileUser.isAccountVerified)}
        isBlueTickVerified={Boolean(profileUser.isVerified)}
        isOwnProfile={isMe}
      />
    </div>
  );
};
