import React, { Suspense, lazy, useState, useEffect, useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { TopBar } from '../components/navigation/TopBar';
import { CoinSellerAgenciesCarousel } from '../components/home/CoinSellerAgenciesCarousel';
import {
  LiveDiscoveryCard,
  PartyDiscoveryCard,
  getSeatedOccupants,
  resolveLiveStreamMode,
} from '../components/home/DiscoveryCards';
import { LiveStream, PartyRoom, FriendStory } from '../types';

const DailyCheckInModal = lazy(() =>
  import('../components/modals/DailyCheckInModal').then((m) => ({
    default: m.DailyCheckInModal,
  }))
);
const StoryViewerModal = lazy(() =>
  import('../components/story/StoryViewerModal').then((m) => ({
    default: m.StoryViewerModal,
  }))
);
const CreateStoryModal = lazy(() =>
  import('../components/story/CreateStoryModal').then((m) => ({
    default: m.CreateStoryModal,
  }))
);
const PartyPrivatePasswordModal = lazy(() =>
  import('../components/party/PartyPrivatePasswordModal').then((m) => ({
    default: m.PartyPrivatePasswordModal,
  }))
);
import {
  auth,
  getCanonicalLiveStreamId,
  isDiscoveryCardExpired,
  LIVE_STREAM_STALE_MS,
  PARTY_ROOM_STALE_MS,
} from '../services/firebase';
import { getPartyRoomAccessToken } from '../services/partyPrivacyService';
import { DEFAULT_AVATAR_URL, getThumbnailImageUrl } from '../utils/imageHd';
import {
  Radio,
  Sparkles,
  Plus,
  Swords,
  Gift,
  Check,
  Crown,
  Trophy,
  Search,
  X,
  Mic,
} from 'lucide-react';

type HomeFeedTab = 'All' | 'Live' | 'Party' | 'Following';

type DiscoveryFeedItem =
  | {
      kind: 'live';
      key: string;
      id: string;
      stream: LiveStream;
      liveMode: 'solo' | '1v1' | 'pk';
      score: number;
      viewerCount: number;
    }
  | {
      kind: 'party';
      key: string;
      id: string;
      room: PartyRoom;
      seatedCount: number;
      score: number;
      viewerCount: number;
    };

export const HomeScreen: React.FC = () => {
  const {
    liveStreams,
    partyRooms,
    openLiveStream,
    openPartyRoom,
    currentUser,
    firebaseUser,
    loginWithFirebaseGoogle,
    setCurrentScreen,
    dailyCheckInState,
    showDailyCheckInModal,
    setShowDailyCheckInModal,
    friendStories,
    myStories,
    addMyStory,
    toggleLikeStory,
    reactToStory,
    markStorySeen,
    openLeaderboard,
    followingUserIds,
    adminModerationState,
    setActiveFeatureRestrictionModal,
  } = useApp();

  const [activeCategory, setActiveCategory] = useState<HomeFeedTab>('All');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [broadcastQuery, setBroadcastQuery] = useState<string>('');
  const [showGoLiveModal, setShowGoLiveModal] = useState<boolean>(false);
  const [pendingPrivateRoom, setPendingPrivateRoom] = useState<PartyRoom | null>(null);
  const [customRoomTitle, setCustomRoomTitle] = useState<string>('Live on Alpha Mate! 💜 Drop in');
  const [goLiveAuthError, setGoLiveAuthError] = useState<string | null>(null);
  const [isSigningInToLive, setIsSigningInToLive] = useState<boolean>(false);

  // Stories modal state
  const [viewingStoryFriend, setViewingStoryFriend] = useState<FriendStory | null>(null);
  const [isViewingMyStory, setIsViewingMyStory] = useState<boolean>(false);
  const [showCreateStoryModal, setShowCreateStoryModal] = useState<boolean>(false);

  const tags = ['All', 'Solo Live', '1v1 & PK', 'Party', 'Music', 'Dancing', 'Gaming', 'Chat'];

  // Auto-prompt Daily Check-In modal on HomeScreen if today is not yet claimed
  useEffect(() => {
    if (!dailyCheckInState.isClaimedToday) {
      const promptedSession = sessionStorage.getItem('alphamate_checkin_session_prompted');
      if (!promptedSession) {
        const timer = setTimeout(() => {
          setShowDailyCheckInModal(true);
          sessionStorage.setItem('alphamate_checkin_session_prompted', 'true');
        }, 1100);
        return () => clearTimeout(timer);
      }
    }
  }, [dailyCheckInState.isClaimedToday, setShowDailyCheckInModal]);

  // Strictly active & deduplicated Live Streams
  const activeLiveStreams = useMemo(() => {
    const now = Date.now();
    const seenIds = new Set<string>();
    const result: LiveStream[] = [];

    for (const stream of liveStreams) {
      if (!stream?.id || seenIds.has(stream.id)) continue;
      if (!stream.host?.id || stream.isActive === false) continue;
      if (isDiscoveryCardExpired(stream, LIVE_STREAM_STALE_MS, now)) continue;
      seenIds.add(stream.id);
      result.push(stream);
    }

    return result;
  }, [liveStreams]);

  // Strictly active & deduplicated Party Rooms
  const activePartyRooms = useMemo(() => {
    const now = Date.now();
    const seenIds = new Set<string>();
    const result: PartyRoom[] = [];

    for (const room of partyRooms) {
      if (!room?.id || seenIds.has(room.id)) continue;
      if (!room.host?.id || room.isActive === false) continue;
      if ((room as any).roomStatus === 'ended') continue;
      if (isDiscoveryCardExpired(room, PARTY_ROOM_STALE_MS, now)) continue;
      seenIds.add(room.id);
      result.push(room);
    }

    return result;
  }, [partyRooms]);

  // Unified real-time discovery feed combining Live Streaming Cards + Party Room Cards
  const discoveryItems = useMemo<DiscoveryFeedItem[]>(() => {
    const q = broadcastQuery.trim().toLowerCase();
    const items: DiscoveryFeedItem[] = [];

    const includeLive =
      activeCategory !== 'Party' && selectedTag !== 'Party';
    const includeParty =
      activeCategory !== 'Live' &&
      selectedTag !== 'Solo Live' &&
      selectedTag !== '1v1 & PK';

    if (includeLive) {
      for (const stream of activeLiveStreams) {
        if (activeCategory === 'Following' && !followingUserIds.includes(stream.host.id)) {
          continue;
        }
        const { mode, secondHost } = resolveLiveStreamMode(stream);

        if (selectedTag === 'Solo Live' && mode !== 'solo') continue;
        if (selectedTag === '1v1 & PK' && mode !== 'pk' && mode !== '1v1') continue;
        if (
          selectedTag !== 'All' &&
          selectedTag !== 'Solo Live' &&
          selectedTag !== '1v1 & PK' &&
          stream.category !== selectedTag
        ) {
          continue;
        }

        if (q) {
          const matches =
            (stream.title || '').toLowerCase().includes(q) ||
            (stream.host.displayName || '').toLowerCase().includes(q) ||
            (stream.host.username || '').toLowerCase().includes(q) ||
            (stream.host.uniqueId || '').toLowerCase().includes(q) ||
            (secondHost?.displayName || '').toLowerCase().includes(q) ||
            (stream.category || '').toLowerCase().includes(q) ||
            mode.includes(q);
          if (!matches) continue;
        }

        const viewerCount = Math.max(0, Number(stream.viewerCount) || 0);
        const modeBonus = mode === 'pk' ? 120 : mode === '1v1' ? 60 : 0;
        const score = (stream.totalGiftCoins || 0) * 1.5 + viewerCount * 50 + modeBonus;

        items.push({
          kind: 'live',
          key: `live:${stream.id}`,
          id: stream.id,
          stream,
          liveMode: mode,
          score,
          viewerCount,
        });
      }
    }

    if (includeParty) {
      for (const room of activePartyRooms) {
        if (activeCategory === 'Following' && !followingUserIds.includes(room.host.id)) {
          continue;
        }

        if (selectedTag !== 'All' && selectedTag !== 'Party') {
          const roomCat = (room.category || '').toLowerCase();
          const target = selectedTag.toLowerCase();
          const matchesMusic = target === 'music' && (roomCat === 'music' || roomCat === 'singing');
          if (!matchesMusic && roomCat !== target) {
            continue;
          }
        }

        const seatedUsers = getSeatedOccupants(room);

        if (q) {
          const matchesSeated = seatedUsers.some((u) =>
            (u.displayName || '').toLowerCase().includes(q)
          );
          const matches =
            (room.title || '').toLowerCase().includes(q) ||
            (room.host.displayName || '').toLowerCase().includes(q) ||
            (room.host.username || '').toLowerCase().includes(q) ||
            (room.host.uniqueId || '').toLowerCase().includes(q) ||
            (room.category || '').toLowerCase().includes(q) ||
            'party'.includes(q) ||
            matchesSeated;
          if (!matches) continue;
        }

        const viewerCount = Math.max(0, Number(room.activeViewers) || 0);
        const score =
          (room.totalGiftCoins || 0) * 1.5 + viewerCount * 50 + seatedUsers.length * 15;

        items.push({
          kind: 'party',
          key: `party:${room.id}`,
          id: room.id,
          room,
          seatedCount: seatedUsers.length,
          score,
          viewerCount,
        });
      }
    }

    return items.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.viewerCount - a.viewerCount;
    });
  }, [
    activeLiveStreams,
    activePartyRooms,
    activeCategory,
    selectedTag,
    broadcastQuery,
    followingUserIds,
  ]);

  const showFeaturedSection = discoveryItems.length > 2 && !broadcastQuery.trim();
  const featuredItems = useMemo(
    () => (showFeaturedSection ? discoveryItems.slice(0, 2) : []),
    [discoveryItems, showFeaturedSection]
  );
  const gridItems = useMemo(
    () => (showFeaturedSection ? discoveryItems.slice(2) : discoveryItems),
    [discoveryItems, showFeaturedSection]
  );

  const liveCountInFeed = useMemo(
    () => discoveryItems.filter((item) => item.kind === 'live').length,
    [discoveryItems]
  );
  const partyCountInFeed = useMemo(
    () => discoveryItems.filter((item) => item.kind === 'party').length,
    [discoveryItems]
  );

  // Navigate directly to the exact Live Stream (Solo, 1 VS 1, or active PK match)
  const handleSelectLiveStream = useCallback(
    (stream: LiveStream) => {
      openLiveStream(stream);
    },
    [openLiveStream]
  );

  // Navigate directly to the exact Party Room (gating private rooms behind password modal)
  const handleSelectPartyRoom = useCallback(
    (room: PartyRoom) => {
      const uid = auth.currentUser?.uid || currentUser.id;
      const isRoomOwner = Boolean(uid && room.host?.id === uid);
      if (room.isPrivate && !isRoomOwner) {
        const existingToken = getPartyRoomAccessToken(room.id, room.passwordVersion);
        if (!existingToken) {
          setPendingPrivateRoom(room);
          return;
        }
      }
      openPartyRoom(room);
    },
    [currentUser.id, openPartyRoom]
  );

  const launchBroadcastWithUid = (uid: string) => {
    setGoLiveAuthError(null);
    setShowGoLiveModal(false);

    const nowMs = Date.now();
    const myStream: LiveStream = {
      id: getCanonicalLiveStreamId(uid),
      broadcastSessionId: `live_${nowMs}_${Math.random().toString(36).slice(2, 7)}`,
      broadcastStartedAtMs: nowMs,
      createdAt: new Date(nowMs).toISOString(),
      title: customRoomTitle || 'My Live Stream',
      host: {
        ...currentUser,
        id: uid,
      },
      viewerCount: 1,
      thumbnail: currentUser.avatar,
      category: 'Chat',
      tag: 'Broadcasting',
      isPK: false,
      liveMode: 'solo',
      isPkMatchActive: false,
      pkStatus: 'idle',
      durationMinutes: 0,
      moderatorIds: [],
      kickedUserIds: [],
      blockedUserIds: [],
      hostGiftCoinsReceived: 0,
      totalGiftCoins: 0,
      isActive: false,
    };
    openLiveStream(myStream);
  };

  const handleOpenGoLiveModal = () => {
    if (adminModerationState.isLiveRestricted && adminModerationState.liveRestriction) {
      setActiveFeatureRestrictionModal({
        scope: 'live',
        detail: adminModerationState.liveRestriction,
      });
      return;
    }
    setShowGoLiveModal(true);
  };

  const handleStartBroadcast = () => {
    if (adminModerationState.isLiveRestricted && adminModerationState.liveRestriction) {
      setShowGoLiveModal(false);
      setActiveFeatureRestrictionModal({
        scope: 'live',
        detail: adminModerationState.liveRestriction,
      });
      return;
    }
    const fbUser = auth.currentUser;
    if (!fbUser) {
      setGoLiveAuthError(
        'Sign in with Google or your Alpha Mate email account first to broadcast live.'
      );
      return;
    }
    launchBroadcastWithUid(fbUser.uid);
  };

  const handleGoogleSignInAndGoLive = async () => {
    setIsSigningInToLive(true);
    setGoLiveAuthError(null);
    const res = await loginWithFirebaseGoogle({ skipRedirect: true });
    setIsSigningInToLive(false);
    if (!res.success || !auth.currentUser) {
      setGoLiveAuthError(
        res.error || 'Google sign-in did not complete. Please allow popups or sign in with Email.'
      );
      return;
    }
    launchBroadcastWithUid(auth.currentUser.uid);
  };

  const handlePkArenaShortcut = () => {
    const activePkOr1v1 = activeLiveStreams.find((s) => {
      const { mode } = resolveLiveStreamMode(s);
      return mode === 'pk' || mode === '1v1';
    });
    if (activePkOr1v1) {
      openLiveStream(activePkOr1v1);
      return;
    }
    setActiveCategory('Live');
    setSelectedTag('1v1 & PK');
  };

  return (
    <div className="relative w-full h-full pb-24 bg-[#09070F] text-white overflow-y-auto overscroll-contain">
      {/* Top Bar */}
      <TopBar />

      {/* Primary Discovery Tabs: All | Live | Party | Following + Leaderboard & PK Arena */}
      <div className="px-4 pt-1 pb-1.5 flex flex-wrap items-center justify-between gap-2 bg-transparent">
        <div className="flex items-center gap-3.5 sm:gap-5">
          {(['All', 'Live', 'Party', 'Following'] as const).map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  if (cat === 'Party' && (selectedTag === 'Solo Live' || selectedTag === '1v1 & PK')) {
                    setSelectedTag('All');
                  } else if (cat === 'Live' && selectedTag === 'Party') {
                    setSelectedTag('All');
                  }
                }}
                className={`relative pb-2 text-xs sm:text-sm font-bold tracking-wide transition-colors cursor-pointer whitespace-nowrap ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {cat}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#7928CA] via-[#A855F7] to-[#EC4899] shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-auto">
          {/* Global Leaderboard Shortcut */}
          <button
            type="button"
            onClick={() => openLeaderboard('global')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-[#7928CA]/25 border border-amber-400/45 text-amber-300 text-[10.5px] sm:text-[11px] font-bold hover:brightness-110 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            title="View Global & Weekly Leaderboard"
          >
            <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Leaderboard</span>
          </button>

          {/* Quick PK Arena Shortcut */}
          <button
            type="button"
            onClick={handlePkArenaShortcut}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-[#EC4899]/20 to-[#7928CA]/20 border border-[#EC4899]/40 text-[#EC4899] text-[10.5px] sm:text-[11px] font-bold hover:brightness-110 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
          >
            <Swords className="w-3.5 h-3.5 shrink-0" />
            <span>PK Arena</span>
          </button>
        </div>
      </div>

      {/* Daily Check-In Reward Banner */}
      <div className="px-4 pt-2.5 pb-1">
        <div
          onClick={() => setShowDailyCheckInModal(true)}
          className="relative w-full rounded-2xl p-[1px] bg-gradient-to-r from-amber-500/80 via-[#EC4899]/70 to-[#7928CA]/80 shadow-lg shadow-purple-900/30 cursor-pointer group active:scale-[0.99] transition-all"
        >
          <div className="w-full rounded-[15px] bg-gradient-to-r from-[#1D113A] via-[#1A0F33] to-[#140A28] px-3.5 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 via-amber-500 to-yellow-300 flex items-center justify-center text-amber-950 shadow-md group-hover:scale-105 transition-transform shrink-0">
                <Gift className="w-5 h-5 fill-amber-900" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-black text-white">Daily Check-In Rewards</span>
                  <span className="px-1.5 py-0.2 rounded-full bg-amber-400/20 text-amber-300 text-[9px] font-bold border border-amber-400/30">
                    Day{' '}
                    {dailyCheckInState.streak === 7
                      ? 1
                      : dailyCheckInState.isClaimedToday
                      ? dailyCheckInState.streak
                      : dailyCheckInState.streak + 1}
                  </span>
                </div>
                <span className="text-[10px] text-zinc-300 block mt-0.5">
                  {!dailyCheckInState.isClaimedToday
                    ? 'Free Alpha Coins available to claim now!'
                    : `Claimed for today (${dailyCheckInState.streak} Day streak 🔥) • Tap to view ladder`}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {!dailyCheckInState.isClaimedToday ? (
                <span className="px-3 py-1 rounded-xl bg-gradient-to-r from-amber-400 to-[#EC4899] text-white font-black text-[11px] shadow-sm animate-pulse flex items-center gap-1">
                  <span>Claim</span>
                  <Sparkles className="w-3 h-3 text-yellow-200" />
                </span>
              ) : (
                <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-[10px] flex items-center gap-1">
                  <Check className="w-3 h-3 stroke-[3]" />
                  <span>Done</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Official Coin Seller Agencies Auto-Rotating & Swipeable Carousel */}
      <CoinSellerAgenciesCarousel />

      {/* Horizontal Strip of Friends & Stories */}
      <div className="pt-2 pb-2 px-4 border-b border-[#A855F7]/10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold tracking-wider uppercase text-zinc-300">
              Friends
            </span>
            <span className="px-1.5 py-0.2 rounded-full bg-[#EC4899]/20 text-[#EC4899] text-[9px] font-extrabold uppercase">
              Stories
            </span>
          </div>
          <span className="text-[10px] text-[#C084FC] font-semibold">
            {friendStories.filter((f) => f.isLive).length} Live •{' '}
            {friendStories.filter((f) => f.hasStory).length + (myStories.length > 0 ? 1 : 0)}{' '}
            Stories
          </span>
        </div>

        <div className="flex items-center gap-3.5 overflow-x-auto pb-1 scrollbar-none">
          {/* Current User Profile ("You") */}
          <div
            onClick={() => {
              if (myStories.length > 0) {
                setIsViewingMyStory(true);
              } else {
                setShowCreateStoryModal(true);
              }
            }}
            className="flex flex-col items-center gap-1 shrink-0 cursor-pointer group"
          >
            <div
              className={`relative w-15 h-15 rounded-full p-[2px] transition-transform group-hover:scale-105 ${
                myStories.length > 0
                  ? 'bg-gradient-to-tr from-[#EC4899] via-[#A855F7] to-[#06B6D4] ring-2 ring-[#EC4899]/40 shadow-md shadow-[#EC4899]/25 animate-spin-slow'
                  : 'bg-[#2A1F4D] border border-dashed border-[#A855F7]/40'
              }`}
            >
              <img
                src={getThumbnailImageUrl(currentUser.avatar, DEFAULT_AVATAR_URL, 160)}
                alt={currentUser.displayName}
                decoding="async"
                className="w-full h-full rounded-full object-cover"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowCreateStoryModal(true);
                }}
                title="Add Story"
                className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] border-2 border-[#0D091F] flex items-center justify-center text-white shadow-md hover:scale-110 transition-transform cursor-pointer"
              >
                <Plus className="w-3 h-3 stroke-[3]" />
              </button>
            </div>
            <span className="text-[10px] font-bold text-white tracking-tight flex items-center gap-0.5">
              <span>You</span>
              {myStories.length > 0 && <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />}
            </span>
          </div>

          {/* Friends List (Live & Stories) */}
          {friendStories.map((friend) => {
            const isLive = friend.isLive;
            const hasStory = friend.hasStory && friend.stories.length > 0;
            const isSeen = friend.isSeen;

            return (
              <div
                key={friend.id}
                onClick={() => {
                  if (isLive && friend.liveStreamId) {
                    const matchedStream = activeLiveStreams.find(
                      (s) => s.id === friend.liveStreamId
                    );
                    if (matchedStream) {
                      openLiveStream(matchedStream);
                      return;
                    }
                  }
                  if (hasStory) {
                    markStorySeen(friend.id);
                    setViewingStoryFriend(friend);
                  } else if (isLive && activeLiveStreams.length > 0) {
                    openLiveStream(activeLiveStreams[0]);
                  }
                }}
                className="flex flex-col items-center gap-1 shrink-0 cursor-pointer group"
              >
                <div
                  className={`relative w-15 h-15 rounded-full p-[2px] transition-transform group-hover:scale-105 ${
                    isLive
                      ? 'bg-gradient-to-tr from-[#EF4444] via-[#EC4899] to-[#8B5CF6] animate-pulse ring-2 ring-red-500/50'
                      : hasStory
                      ? isSeen
                        ? 'bg-zinc-700/60 ring-1 ring-zinc-600'
                        : 'bg-gradient-to-tr from-[#EC4899] via-[#A855F7] to-[#06B6D4] ring-2 ring-[#A855F7]/40 animate-spin-slow'
                      : 'bg-[#21183E]'
                  }`}
                >
                  <img
                    src={getThumbnailImageUrl(friend.user.avatar, DEFAULT_AVATAR_URL, 160)}
                    alt={friend.user.displayName}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full rounded-full object-cover"
                  />

                  {isLive ? (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-0.2 rounded-full bg-red-600 text-[8px] font-black tracking-widest text-white uppercase shadow-md animate-bounce">
                      LIVE
                    </span>
                  ) : hasStory && !isSeen ? (
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-[#06B6D4] to-[#A855F7] border border-[#0D091F] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                    </span>
                  ) : null}
                </div>

                <span className="text-[10px] font-medium text-zinc-300 max-w-[62px] truncate text-center">
                  {friend.user.displayName.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Discovery Mode & Category Filter Chips */}
      <div className="px-4 py-2.5 flex items-center gap-2 overflow-x-auto scrollbar-none">
        {tags.map((tag) => {
          const isSelected = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setSelectedTag(tag);
                if (tag === 'Party') {
                  setActiveCategory('All');
                } else if (tag === 'Solo Live' || tag === '1v1 & PK') {
                  if (activeCategory === 'Party') setActiveCategory('All');
                }
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-[#7928CA] to-[#A855F7] text-white shadow-md shadow-[#7928CA]/30'
                  : 'bg-[#181131] text-zinc-400 hover:text-white border border-[#A855F7]/15'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Unified Live & Party Discovery Feed */}
      <div className="px-4 py-1.5 space-y-4">
        {/* Featured Top 2 Active Live / Party Cards */}
        {featuredItems.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black tracking-wider uppercase text-amber-300 flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>Top Live &amp; Party</span>
              </span>
              <span className="text-[10px] text-zinc-400 font-medium">
                Real-Time Active Rooms
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {featuredItems.map((item, idx) => {
                const rank = (idx === 0 ? 1 : 2) as 1 | 2;
                if (item.kind === 'live') {
                  return (
                    <LiveDiscoveryCard
                      key={item.key}
                      stream={item.stream}
                      featuredRank={rank}
                      onSelect={handleSelectLiveStream}
                    />
                  );
                }
                return (
                  <PartyDiscoveryCard
                    key={item.key}
                    room={item.room}
                    featuredRank={rank}
                    onSelect={handleSelectPartyRoom}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* All Active Live & Party Rooms Section */}
        <div>
          <div className="flex items-center justify-between mb-2 pt-0.5">
            <span className="text-[11px] font-bold tracking-wider uppercase text-zinc-400">
              {activeCategory === 'Live'
                ? 'Active Live Streams'
                : activeCategory === 'Party'
                ? 'Active Party Rooms'
                : activeCategory === 'Following'
                ? 'Following Live & Party'
                : showFeaturedSection
                ? 'More Live & Party'
                : 'Live & Party Discovery'}
            </span>
            <span className="text-[10px] text-[#C084FC] font-semibold tabular-nums">
              {liveCountInFeed > 0 && partyCountInFeed > 0
                ? `${liveCountInFeed} Live • ${partyCountInFeed} Party`
                : `${discoveryItems.length} active`}
            </span>
          </div>

          {/* Unified Discovery Search Bar */}
          <div className="relative mb-3">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={broadcastQuery}
              onChange={(e) => setBroadcastQuery(e.target.value)}
              placeholder="Search live hosts, PK battles, or party rooms..."
              className="w-full h-9 pl-9 pr-8 rounded-xl bg-[#150E2A] border border-[#A855F7]/20 focus:border-[#EC4899] text-xs text-white placeholder-zinc-500 focus:outline-none"
            />
            {broadcastQuery && (
              <button
                type="button"
                onClick={() => setBroadcastQuery('')}
                aria-label="Clear discovery search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {discoveryItems.length === 0 ? (
            <div className="py-10 px-4 rounded-3xl bg-gradient-to-b from-[#170E2E]/80 to-[#0F0820]/90 border border-[#A855F7]/20 text-center flex flex-col items-center justify-center my-2">
              <div className="w-15 h-15 rounded-2xl bg-gradient-to-tr from-[#7928CA]/30 to-[#EC4899]/30 border border-[#A855F7]/30 flex items-center justify-center text-[#EC4899] mb-3 shadow-lg">
                {activeCategory === 'Party' || selectedTag === 'Party' ? (
                  <Mic className="w-7 h-7 text-[#C084FC]" />
                ) : selectedTag === '1v1 & PK' ? (
                  <Swords className="w-7 h-7 text-[#EC4899]" />
                ) : (
                  <Radio className="w-7 h-7 text-[#EC4899]" />
                )}
              </div>
              <h3 className="text-sm font-bold text-white mb-1">
                {broadcastQuery.trim()
                  ? 'No Matching Active Rooms'
                  : selectedTag === '1v1 & PK'
                  ? 'No Active 1 VS 1 or PK Matches'
                  : activeCategory === 'Party' || selectedTag === 'Party'
                  ? 'No Active Party Rooms Right Now'
                  : activeCategory === 'Following'
                  ? 'None of Your Followed Hosts Are Live'
                  : 'No Active Live or Party Rooms'}
              </h3>
              <p className="text-xs text-zinc-400 max-w-xs mb-4 leading-relaxed">
                {broadcastQuery.trim()
                  ? 'Try another host name, room title, or clear your filter to see all live rooms.'
                  : 'Start a Solo Live broadcast or open a Voice Party Room and appear live on Alpha Mate immediately.'}
              </p>
              <div className="flex items-center justify-center gap-2.5 flex-wrap">
                {broadcastQuery.trim() || selectedTag !== 'All' || activeCategory !== 'All' ? (
                  <button
                    type="button"
                    onClick={() => {
                      setBroadcastQuery('');
                      setSelectedTag('All');
                      setActiveCategory('All');
                    }}
                    className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    Show All Rooms
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={handleOpenGoLiveModal}
                  className="px-4 py-2.5 rounded-full bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white text-xs font-bold shadow-lg shadow-purple-600/30 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Radio className="w-3.5 h-3.5" />
                  <span>Go Live</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentScreen('party')}
                  className="px-4 py-2.5 rounded-full bg-[#1C1238] hover:bg-[#24164A] border border-[#A855F7]/35 text-[#E9D5FF] text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Mic className="w-3.5 h-3.5 text-[#C084FC]" />
                  <span>Party Hub</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {gridItems.map((item) => {
                if (item.kind === 'live') {
                  return (
                    <LiveDiscoveryCard
                      key={item.key}
                      stream={item.stream}
                      onSelect={handleSelectLiveStream}
                    />
                  );
                }
                return (
                  <PartyDiscoveryCard
                    key={item.key}
                    room={item.room}
                    onSelect={handleSelectPartyRoom}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Floating "Go Live" Button */}
      <div className="fixed bottom-[calc(4.75rem+var(--app-safe-bottom,0px))] right-4 sm:right-[max(1rem,calc(50%-185px))] z-30 pointer-events-auto">
        <button
          type="button"
          onClick={handleOpenGoLiveModal}
          className="group flex items-center gap-2 pl-3 pr-3.5 sm:pl-3.5 sm:pr-4 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-bold text-xs shadow-xl shadow-[#7928CA]/60 hover:shadow-[#A855F7]/80 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <div className="w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-full bg-white/20 flex items-center justify-center">
            <Radio className="w-3 h-3 sm:w-3.5 sm:h-3.5 animate-pulse" />
          </div>
          <span className="tracking-wide uppercase text-[11px] sm:text-xs">Go Live</span>
        </button>
      </div>

      {/* Go Live Setup Modal */}
      {showGoLiveModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-[#171030] border border-[#A855F7]/30 p-6 shadow-2xl animate-scale-up">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white">
                  <Radio className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Start Live Stream</h3>
                  <p className="text-[11px] text-zinc-400">Broadcast to Alpha Mate audience</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGoLiveModal(false)}
                className="text-zinc-400 hover:text-white text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-zinc-300 font-semibold block mb-1.5">
                  Live Stream Title
                </label>
                <input
                  type="text"
                  value={customRoomTitle}
                  onChange={(e) => setCustomRoomTitle(e.target.value)}
                  placeholder="What's your stream about?"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#0F0A20] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs sm:text-sm focus:border-[#EC4899] focus:outline-none"
                />
              </div>

              <div className="p-3 rounded-xl bg-[#120B24] border border-[#A855F7]/15 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-zinc-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Camera &amp; Microphone Ready</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold uppercase">1080p HD</span>
              </div>

              {!(firebaseUser || auth.currentUser) && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/35 space-y-2.5">
                  <p className="text-[11px] text-amber-200 font-semibold leading-snug">
                    {goLiveAuthError ||
                      'Sign in with Google or Email to unlock Live Broadcasting.'}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isSigningInToLive}
                      onClick={handleGoogleSignInAndGoLive}
                      className="flex-1 h-9 rounded-lg bg-white text-zinc-900 text-[11px] font-bold hover:bg-zinc-100 disabled:opacity-60 cursor-pointer"
                    >
                      {isSigningInToLive ? 'Signing in...' : 'Google & Go Live'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowGoLiveModal(false);
                        setGoLiveAuthError(null);
                        setCurrentScreen('signin');
                      }}
                      className="h-9 px-3 rounded-lg bg-purple-600/30 border border-purple-400/40 text-purple-100 text-[11px] font-bold hover:bg-purple-600/50 cursor-pointer"
                    >
                      Email Sign In
                    </button>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setGoLiveAuthError(null);
                    setShowGoLiveModal(false);
                  }}
                  className="flex-1 h-12 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleStartBroadcast}
                  className="flex-1 h-12 rounded-xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white text-xs font-bold shadow-lg shadow-[#7928CA]/40 hover:opacity-95 cursor-pointer"
                >
                  Go Live Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lazy-loaded Home modals (never parsed or mounted until opened) */}
      <Suspense fallback={null}>
        {showDailyCheckInModal && <DailyCheckInModal />}

        {(viewingStoryFriend || isViewingMyStory) && (
          <StoryViewerModal
            friend={viewingStoryFriend}
            isMyStory={isViewingMyStory}
            currentUser={currentUser}
            myStories={myStories}
            allFriends={friendStories}
            onClose={() => {
              setViewingStoryFriend(null);
              setIsViewingMyStory(false);
            }}
            onOpenLiveStream={(streamId) => {
              const stream = activeLiveStreams.find((s) => s.id === streamId);
              if (stream) openLiveStream(stream);
            }}
            onToggleLike={toggleLikeStory}
            onReact={reactToStory}
            onOpenCreateStory={() => setShowCreateStoryModal(true)}
          />
        )}

        {showCreateStoryModal && (
          <CreateStoryModal
            currentUser={currentUser}
            onClose={() => setShowCreateStoryModal(false)}
            onSubmit={(newStory) => {
              addMyStory(newStory);
            }}
          />
        )}

        {pendingPrivateRoom && (
          <PartyPrivatePasswordModal
            room={pendingPrivateRoom}
            onVerified={(verifiedRoom) => {
              setPendingPrivateRoom(null);
              openPartyRoom(verifiedRoom);
            }}
            onClose={() => setPendingPrivateRoom(null)}
          />
        )}
      </Suspense>
    </div>
  );
};
