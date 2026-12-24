import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { PullToRefresh, RefreshScopeButton } from '../components/common/PullToRefresh';
import { User } from '../types';
import { fetchUsersByIds, searchAllRealUsers } from '../services/userDirectoryService';
import { UserBadgeStrip } from '../components/badges/UserBadgeIcon';
import { VerificationTicks } from '../components/badges/VerificationTicks';
import { DEFAULT_AVATAR_URL, handleAvatarImgError, safeImageSrc } from '../utils/imageHd';
import {
  ArrowLeft,
  Search,
  UserPlus,
  UserCheck,
  MessageCircle,
  Crown,
  Users,
  X,
  Eye,
} from 'lucide-react';

export const SearchScreen: React.FC = () => {
  const {
    currentUser,
    realUsers,
    followingUserIds,
    followerUserIds,
    toggleFollowUser,
    openPublicUserProfile,
    startDirectMessage,
    navigateBack,
    refreshScope,
    userSyncRefreshEpoch,
    searchInitialTab,
    setSearchInitialTab,
  } = useApp();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState('');
  const [directoryTab, setDirectoryTab] = useState<'all' | 'friends' | 'followers' | 'following'>(
    searchInitialTab || 'all'
  );
  const [remoteMatches, setRemoteMatches] = useState<User[]>([]);
  const [hydratedFollowUsers, setHydratedFollowUsers] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);

  // Sync directory tab when navigated directly from Profile (Following / Followers / Friends)
  useEffect(() => {
    if (searchInitialTab) {
      setDirectoryTab(searchInitialTab);
    }
  }, [searchInitialTab]);

  // Hydrate ALL users in Following / Followers / Friends so none are ever missing beyond the 80-user cache
  useEffect(() => {
    const graphIds = Array.from(new Set([...followingUserIds, ...followerUserIds])).filter(
      (id) => id && id !== currentUser.id
    );
    if (graphIds.length === 0) {
      setHydratedFollowUsers([]);
      return;
    }
    const knownIds = new Set(realUsers.map((u) => u.id));
    const missingIds = graphIds.filter((id) => !knownIds.has(id));
    if (missingIds.length === 0) return;

    let cancelled = false;
    fetchUsersByIds(missingIds)
      .then((fetched) => {
        if (!cancelled && fetched.length > 0) {
          setHydratedFollowUsers(fetched);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [followingUserIds, followerUserIds, realUsers, currentUser.id]);

  useEffect(() => {
    let cancelled = false;
    const trimmed = query.trim();
    if (!trimmed && realUsers.length > 0 && userSyncRefreshEpoch === 0) {
      setRemoteMatches([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = window.setTimeout(() => {
      searchAllRealUsers(query, {
        excludeUid: currentUser.id,
        cachedUsers: realUsers,
        maxResults: 80,
      })
        .then((results) => {
          if (!cancelled) {
            setRemoteMatches(results);
          }
        })
        .catch(() => {
          if (!cancelled) setRemoteMatches([]);
        })
        .finally(() => {
          if (!cancelled) setIsSearching(false);
        });
    }, trimmed ? 220 : 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, realUsers, currentUser.id, userSyncRefreshEpoch]);

  const friendUserIds = useMemo(
    () => followingUserIds.filter((id) => followerUserIds.includes(id)),
    [followingUserIds, followerUserIds]
  );

  const mergedDirectoryUsers = useMemo(() => {
    const byId = new Map<string, User>();
    realUsers.forEach((u) => {
      if (u.id && u.id !== currentUser.id) byId.set(u.id, u);
    });
    hydratedFollowUsers.forEach((u) => {
      if (u.id && u.id !== currentUser.id && !byId.has(u.id)) byId.set(u.id, u);
    });
    return Array.from(byId.values());
  }, [realUsers, hydratedFollowUsers, currentUser.id]);

  const displayedUsers = useMemo(() => {
    const trimmed = query.trim().toLowerCase().replace(/^@/, '');
    const base =
      remoteMatches.length > 0 || trimmed
        ? (() => {
            const byId = new Map<string, User>();
            remoteMatches.forEach((u) => {
              if (u.id && u.id !== currentUser.id) byId.set(u.id, u);
            });
            // Ensure hydrated friends/followers/following also match client-side search instantly
            if (trimmed) {
              hydratedFollowUsers.forEach((u) => {
                if (
                  u.id &&
                  u.id !== currentUser.id &&
                  !byId.has(u.id) &&
                  (u.displayName.toLowerCase().includes(trimmed) ||
                    u.username.toLowerCase().includes(trimmed) ||
                    u.uniqueId.toLowerCase().includes(trimmed) ||
                    u.id.toLowerCase().includes(trimmed))
                ) {
                  byId.set(u.id, u);
                }
              });
            }
            return Array.from(byId.values());
          })()
        : mergedDirectoryUsers;

    if (directoryTab === 'friends') {
      return base.filter((u) => friendUserIds.includes(u.id));
    }
    if (directoryTab === 'followers') {
      return base.filter((u) => followerUserIds.includes(u.id));
    }
    if (directoryTab === 'following') {
      return base.filter((u) => followingUserIds.includes(u.id));
    }
    return base;
  }, [
    remoteMatches,
    mergedDirectoryUsers,
    hydratedFollowUsers,
    query,
    currentUser.id,
    directoryTab,
    friendUserIds,
    followerUserIds,
    followingUserIds,
  ]);

  const handleFollowToggle = async (e: React.MouseEvent, targetUser: User) => {
    e.stopPropagation();
    if (busyUserId === targetUser.id) return;
    setBusyUserId(targetUser.id);
    try {
      await toggleFollowUser(targetUser);
    } finally {
      setBusyUserId(null);
    }
  };

  const handleMessageClick = async (e: React.MouseEvent, targetUser: User) => {
    e.stopPropagation();
    await startDirectMessage(targetUser);
  };

  return (
    <div
      ref={scrollContainerRef}
      className="relative w-full h-full min-h-screen bg-[#09070F] text-white overflow-y-auto"
      style={{ paddingBottom: 'calc(var(--app-keyboard-inset, 0px) + 6rem)' }}
    >
      <PullToRefresh
        scrollContainerRef={scrollContainerRef}
        label="Refreshing directory..."
        onRefresh={() => refreshScope('search')}
      />
      {/* Top Search Header */}
      <div className="sticky top-0 z-30 w-full bg-[#09070F]/95 backdrop-blur-md border-b border-[#A855F7]/20 px-4 py-3 space-y-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={navigateBack}
            aria-label="Go back"
            className="w-9 h-9 rounded-full bg-[#1A1133] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C084FC]" />
            <input
              type="text"
              placeholder="Search name, @username or AM ID..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              className="w-full h-11 pl-10 pr-9 rounded-2xl bg-[#140E28] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs focus:border-[#EC4899] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <RefreshScopeButton scope="search" compact className="w-9 h-9 shrink-0" title="Refresh user directory" />
        </div>

        {/* Directory Filter Bar */}
        <div className="flex items-center justify-between gap-2 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1.5 shrink-0">
            {(
              [
                { id: 'all', label: `All (${mergedDirectoryUsers.length})` },
                { id: 'friends', label: `Friends (${friendUserIds.length})` },
                { id: 'followers', label: `Followers (${followerUserIds.length})` },
                { id: 'following', label: `Following (${followingUserIds.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setDirectoryTab(tab.id);
                  setSearchInitialTab(tab.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer shrink-0 ${
                  directoryTab === tab.id
                    ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md shadow-[#7928CA]/25'
                    : 'bg-[#150F2C] text-zinc-400 hover:text-white border border-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Real-Time Users Directory List */}
      <div className="p-4 space-y-2.5">
        <div className="flex items-center justify-between text-[11px] text-zinc-400 px-1">
          <span className="font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#A855F7]" />
            <span>
              {query.trim()
                ? `Matching Users (${displayedUsers.length})`
                : `Registered Alpha Mate Members (${displayedUsers.length})`}
            </span>
          </span>
          {isSearching && <span className="text-[#C084FC] font-semibold">Updating...</span>}
        </div>

        {displayedUsers.length === 0 ? (
          <div className="py-14 px-5 rounded-3xl bg-[#130C24] border border-white/10 text-center space-y-2">
            <Users className="w-9 h-9 text-zinc-500 mx-auto" />
            <h3 className="text-sm font-black text-white">
              {isSearching ? 'Searching Alpha Mate directory...' : 'No matching users found'}
            </h3>
            <p className="text-xs text-zinc-400 max-w-xs mx-auto">
              {query.trim()
                ? 'Try a different name, @username, or Alpha Mate AM_ ID.'
                : 'Real registered Alpha Mate users appear here automatically as members join.'}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {displayedUsers.map((user) => {
              const isFollowing = followingUserIds.includes(user.id);
              const followsMe = followerUserIds.includes(user.id);
              const isBusy = busyUserId === user.id;

              return (
                <div
                  key={user.id}
                  onClick={() => openPublicUserProfile(user)}
                  className="p-3 rounded-2xl bg-[#140D26] hover:bg-[#1B1234] border border-white/10 hover:border-[#A855F7]/45 flex items-center justify-between gap-3 cursor-pointer transition-all"
                >
                  {/* Left: Avatar + Name + Username + Unique ID */}
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="relative shrink-0">
                      <img
                        src={safeImageSrc(user.avatar, DEFAULT_AVATAR_URL)}
                        alt=""
                        referrerPolicy="no-referrer"
                        onError={(e) => handleAvatarImgError(e)}
                        className="w-12 h-12 rounded-full object-cover border border-[#A855F7]/50 bg-[#1F153B]"
                      />
                      {user.countryFlag && (
                        <span className="absolute -bottom-0.5 -right-0.5 text-xs bg-[#140D26] rounded-full px-0.5">
                          {user.countryFlag}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs sm:text-sm font-black text-white truncate max-w-[140px]">
                          {user.displayName}
                        </span>
                        <VerificationTicks
                          isAccountVerified={Boolean(user.isAccountVerified || user.greenTick)}
                          isBlueTickVerified={Boolean(user.isVerified)}
                          size="sm"
                        />
                        {user.vipTier > 0 && (
                          <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[9px] font-black border border-amber-500/30 flex items-center gap-0.5 shrink-0">
                            <Crown className="w-2.5 h-2.5" />
                            <span>VIP {user.vipTier}</span>
                          </span>
                        )}
                        {user.equippedBadgeIds && user.equippedBadgeIds.length > 0 && (
                          <UserBadgeStrip badgeIds={user.equippedBadgeIds} size="xs" />
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-400 truncate mt-0.5">
                        <span className="text-zinc-300 font-semibold">@{user.username}</span>
                        <span>•</span>
                        <span className="font-mono text-[#C084FC]">{user.uniqueId}</span>
                        <span>•</span>
                        <span>Lv.{user.level}</span>
                      </div>

                      {followsMe && (
                        <span className="inline-block mt-1 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[9.5px] font-bold">
                          {isFollowing ? 'Mutual Friends' : 'Follows you'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right: Visit / Follow / Message */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={(e) => handleFollowToggle(e, user)}
                      className={`min-h-[36px] px-3 rounded-xl text-[11px] font-black flex items-center gap-1 transition-all cursor-pointer active:scale-95 disabled:opacity-60 ${
                        isFollowing && followsMe
                          ? 'bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-300'
                          : isFollowing
                          ? 'bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-200'
                          : followsMe
                          ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-md shadow-emerald-500/20'
                          : 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md shadow-[#EC4899]/20'
                      }`}
                    >
                      {isFollowing && followsMe ? (
                        <>
                          <UserCheck className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Friends</span>
                        </>
                      ) : isFollowing ? (
                        <>
                          <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Following</span>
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
                      onClick={(e) => handleMessageClick(e, user)}
                      title={`Chat with ${user.displayName}`}
                      aria-label={`Chat with ${user.displayName}`}
                      className="w-9 h-9 rounded-xl bg-[#1F153B] hover:bg-[#2B1D52] border border-[#A855F7]/30 flex items-center justify-center text-[#C084FC] hover:text-white cursor-pointer transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openPublicUserProfile(user);
                      }}
                      title="Visit Profile"
                      aria-label={`Visit ${user.displayName} profile`}
                      className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer transition-colors hidden sm:flex"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
