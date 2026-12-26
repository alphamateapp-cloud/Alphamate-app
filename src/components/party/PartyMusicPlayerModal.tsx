import React, { useEffect, useRef, useState } from 'react';
import {
  Disc3,
  X,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Plus,
  Trash2,
  Repeat,
  ListMusic,
  Square,
  Upload,
  Music2,
  FolderOpen,
  Headphones,
  Search,
  Globe,
  Loader2,
  Send,
} from 'lucide-react';
import type { PartyMusicTrack, PartyMusicRequest } from '../../types';
import {
  addGalleryAudioFilesDetailed,
  formatLocalMusicDuration,
  loadSavedGalleryAudioTracks,
  removeSavedGalleryAudioTrack,
} from '../../services/localMusicStore';
import {
  partyMusicPlayer,
  PartyMusicPlaybackSnapshot,
} from '../../services/partyMusicPlayer';
import {
  fetchTrendingPartyMusic,
  searchPartyMusic,
  type PartyMusicCategory,
} from '../../services/partyMusicService';

interface PartyMusicPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  canControlRoomMusic: boolean;
  isRoomMusicPlaying: boolean;
  currentTrack: PartyMusicTrack | null;
  musicQueue: PartyMusicTrack[];
  musicLoop: boolean;
  musicUpdatedBy?: string;
  songRequests: PartyMusicRequest[];
  isSpeakerOn: boolean;
  onPlayTrackForRoom: (track: PartyMusicTrack) => void;
  onToggleRoomPlayPause: () => void;
  onStopRoomMusic: () => void;
  onSkipPrev?: () => void;
  onSkipNext: () => void;
  onToggleLoop: () => void;
  onAddToQueue: (track: PartyMusicTrack) => void;
  onRemoveFromQueue: (trackId: string, index: number) => void;
  onRequestTrack: (track: PartyMusicTrack) => void;
  onDismissRequest: (requestId: string) => void;
  roomLabel?: string;
}

const ONLINE_MUSIC_CATEGORIES: ReadonlyArray<{ id: PartyMusicCategory; label: string }> = [
  { id: 'all', label: 'Trending' },
  { id: 'urdu', label: 'Urdu' },
  { id: 'bollywood', label: 'Bollywood' },
  { id: 'punjabi', label: 'Punjabi' },
  { id: 'lofi', label: 'Lo-Fi' },
  { id: 'pop', label: 'Pop' },
];

export const PartyMusicPlayerModal: React.FC<PartyMusicPlayerModalProps> = ({
  isOpen,
  onClose,
  canControlRoomMusic,
  isRoomMusicPlaying,
  currentTrack,
  musicQueue,
  musicLoop,
  musicUpdatedBy,
  isSpeakerOn,
  onPlayTrackForRoom,
  onToggleRoomPlayPause,
  onStopRoomMusic,
  onSkipPrev,
  onSkipNext,
  onToggleLoop,
  onAddToQueue,
  onRemoveFromQueue,
  onRequestTrack,
  roomLabel = 'Party',
}) => {
  const [activeTab, setActiveTab] = useState<'gallery' | 'online' | 'queue'>('gallery');
  const [localTracks, setLocalTracks] = useState<PartyMusicTrack[]>([]);
  const [isImporting, setIsImporting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [playback, setPlayback] = useState<PartyMusicPlaybackSnapshot>(() =>
    partyMusicPlayer.getSnapshot()
  );

  // Online music search state
  const [onlineQuery, setOnlineQuery] = useState('');
  const [onlineCategory, setOnlineCategory] = useState<PartyMusicCategory>('all');
  const [onlineTracks, setOnlineTracks] = useState<PartyMusicTrack[]>([]);
  const [isSearchingOnline, setIsSearchingOnline] = useState(false);
  const [onlineError, setOnlineError] = useState<string | null>(null);
  const onlineSearchTimerRef = useRef<number | null>(null);
  const onlineRequestSeqRef = useRef<number>(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    loadSavedGalleryAudioTracks().then((tracks) => {
      if (active) setLocalTracks(tracks);
    });
    const unsub = partyMusicPlayer.subscribe(setPlayback);
    return () => {
      active = false;
      unsub();
      partyMusicPlayer.stopPreview();
      if (onlineSearchTimerRef.current !== null) {
        window.clearTimeout(onlineSearchTimerRef.current);
      }
      onlineRequestSeqRef.current += 1;
    };
  }, [isOpen]);

  // Load trending online music when switching to Online Search tab
  useEffect(() => {
    if (!isOpen || activeTab !== 'online') return;
    if (onlineQuery.trim()) return;
    let cancelled = false;
    const reqSeq = ++onlineRequestSeqRef.current;
    setIsSearchingOnline(true);
    setOnlineError(null);
    fetchTrendingPartyMusic(onlineCategory, 18)
      .then((tracks) => {
        if (!cancelled && reqSeq === onlineRequestSeqRef.current) {
          setOnlineTracks(tracks);
        }
      })
      .catch(() => {
        if (!cancelled && reqSeq === onlineRequestSeqRef.current) {
          setOnlineError('Could not load online tracks right now. Try searching by name.');
        }
      })
      .finally(() => {
        if (!cancelled && reqSeq === onlineRequestSeqRef.current) {
          setIsSearchingOnline(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, activeTab, onlineCategory, onlineQuery]);

  if (!isOpen) return null;

  const showNotice = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2800);
  };

  const runOnlineSearch = async (queryText: string) => {
    const trimmed = queryText.trim();
    const reqSeq = ++onlineRequestSeqRef.current;
    if (!trimmed) {
      setOnlineError(null);
      return;
    }
    setIsSearchingOnline(true);
    setOnlineError(null);
    try {
      const results = await searchPartyMusic(trimmed, 'all', 20);
      if (reqSeq !== onlineRequestSeqRef.current) return;
      setOnlineTracks(results);
      if (results.length === 0) {
        setOnlineError(`No songs found for "${trimmed}". Try another title or artist.`);
      }
    } catch {
      if (reqSeq === onlineRequestSeqRef.current) {
        setOnlineError('Music search unavailable right now. Please try again.');
      }
    } finally {
      if (reqSeq === onlineRequestSeqRef.current) {
        setIsSearchingOnline(false);
      }
    }
  };

  const handleOnlineQueryChange = (value: string) => {
    setOnlineQuery(value);
    if (onlineSearchTimerRef.current !== null) {
      window.clearTimeout(onlineSearchTimerRef.current);
    }
    if (!value.trim()) return;
    onlineSearchTimerRef.current = window.setTimeout(() => {
      void runOnlineSearch(value);
    }, 380);
  };

  const handlePickAudioFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    // CRITICAL: Copy FileList into an array BEFORE resetting e.target.value,
    // otherwise Android WebView / Chromium clears the live FileList immediately!
    const selectedFiles = Array.from(e.target.files || []);
    e.target.value = '';
    if (selectedFiles.length === 0) return;

    setIsImporting(true);
    try {
      const { added, skippedNames } = await addGalleryAudioFilesDetailed(selectedFiles);
      if (added.length === 0) {
        showNotice(
          skippedNames.length > 0
            ? `Unsupported audio file: ${skippedNames[0]}`
            : 'Please select valid audio files (MP3, M4A, WAV, OGG, AAC).'
        );
        return;
      }
      setLocalTracks((prev) => [...added, ...prev]);
      setActiveTab('gallery');
      const skipSuffix =
        skippedNames.length > 0 ? ` (${skippedNames.length} unsupported skipped)` : '';
      showNotice(
        added.length === 1
          ? `Added "${added[0].title}" from files!${skipSuffix}`
          : `Added ${added.length} audio files!${skipSuffix}`
      );
      if (canControlRoomMusic && !currentTrack) {
        onPlayTrackForRoom(added[0]);
      }
    } finally {
      setIsImporting(false);
    }
  };

  const handleDeleteLocalTrack = async (track: PartyMusicTrack) => {
    await removeSavedGalleryAudioTrack(track.id);
    setLocalTracks((prev) => prev.filter((t) => t.id !== track.id));
    if (currentTrack?.id === track.id) {
      onStopRoomMusic();
    }
    showNotice('Removed track from device library.');
  };

  const handlePlayTrack = (track: PartyMusicTrack) => {
    if (canControlRoomMusic) {
      onPlayTrackForRoom(track);
      showNotice(`Playing "${track.title}"`);
    } else if (playback.isPreviewMode && playback.previewTrackId === track.id) {
      partyMusicPlayer.stopPreview();
    } else {
      partyMusicPlayer.startPreview(track);
    }
  };

  const progressPct =
    playback.durationSec > 0 ? Math.min(100, (playback.currentTimeSec / playback.durationSec) * 100) : 0;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[85] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[88dvh] rounded-t-3xl sm:rounded-3xl bg-gradient-to-b from-[#1A0E33] via-[#120923] to-[#0B0516] border border-[#A855F7]/35 shadow-2xl flex flex-col overflow-hidden text-white"
      >
        {/* Header */}
        <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shrink-0">
              <Disc3 className={`w-5 h-5 text-white ${isRoomMusicPlaying ? 'animate-spin' : ''}`} />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-black text-white truncate">{roomLabel} Music Gallery</h3>
              <p className="text-[10.5px] text-zinc-400 truncate">
                Import device songs or search music online
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close music player"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Now Playing Bar */}
        <div className="px-4 py-3 bg-[#150B2B] border-b border-white/10 space-y-2.5 shrink-0">
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              {currentTrack?.artworkUrl ? (
                <img
                  src={currentTrack.artworkUrl}
                  alt={currentTrack.title}
                  className="w-11 h-11 rounded-xl object-cover border border-white/15 shrink-0"
                />
              ) : (
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7928CA]/50 to-[#EC4899]/50 border border-white/15 flex items-center justify-center shrink-0">
                  <Music2 className="w-5 h-5 text-pink-200" />
                </div>
              )}
              <div className="min-w-0">
                <div className="text-xs font-black text-white truncate">
                  {currentTrack ? currentTrack.title : 'No Track Playing'}
                </div>
                <div className="text-[10px] text-zinc-400 truncate">
                  {currentTrack
                    ? `${currentTrack.artist}${musicUpdatedBy ? ` • by ${musicUpdatedBy}` : ''}`
                    : 'Import local music or search songs online below'}
                </div>
              </div>
            </div>

            {canControlRoomMusic && currentTrack && (
              <div className="flex items-center gap-1.5 shrink-0">
                {onSkipPrev && (
                  <button
                    type="button"
                    onClick={onSkipPrev}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-zinc-200 cursor-pointer"
                    title="Previous track"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onToggleRoomPlayPause}
                  className="w-9 h-9 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shadow cursor-pointer"
                  title={isRoomMusicPlaying ? 'Pause' : 'Play'}
                >
                  {isRoomMusicPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={onSkipNext}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-zinc-200 cursor-pointer"
                  title="Next track"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onToggleLoop}
                  className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${
                    musicLoop
                      ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/40'
                      : 'bg-white/10 text-zinc-300'
                  }`}
                  title="Loop track"
                >
                  <Repeat className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onStopRoomMusic}
                  className="w-8 h-8 rounded-full bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 flex items-center justify-center cursor-pointer"
                  title="Stop music"
                >
                  <Square className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Progress bar + Volume */}
          {currentTrack && (
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#A855F7] to-[#EC4899] transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] text-zinc-400 tabular-nums">
                  {formatLocalMusicDuration(playback.currentTimeSec)} /{' '}
                  {formatLocalMusicDuration(playback.durationSec || currentTrack.durationSec)}
                </span>
                <div className="flex items-center gap-1.5 flex-1 max-w-[150px]">
                  <button
                    type="button"
                    onClick={() => partyMusicPlayer.setLocalMuted(!playback.localMuted)}
                    className="text-zinc-300 hover:text-white cursor-pointer"
                  >
                    {playback.localMuted || !isSpeakerOn ? (
                      <VolumeX className="w-3.5 h-3.5 text-rose-400" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-[#C084FC]" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={playback.localVolume}
                    onChange={(e) => partyMusicPlayer.setLocalVolume(Number(e.target.value))}
                    className="w-full accent-[#EC4899] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Add Music from Mobile File Manager / Gallery */}
          <div className="pt-1">
            <button
              type="button"
              disabled={isImporting}
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-11 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#A855F7] to-[#EC4899] hover:brightness-110 active:scale-[0.99] text-white text-xs font-black flex items-center justify-center gap-2 shadow-lg shadow-[#7928CA]/30 cursor-pointer disabled:opacity-60"
            >
              <Upload className="w-4 h-4" />
              <span>
                {isImporting ? 'Importing Audio Files...' : 'Import Music from Device / File Manager'}
              </span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*,video/mp4,.mp3,.m4a,.wav,.ogg,.aac,.opus,.flac,.webm,.amr,.3gp"
              multiple
              onChange={handlePickAudioFiles}
              className="hidden"
            />
          </div>

          {feedback && (
            <div className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-[11px] text-emerald-200 font-semibold text-center">
              {feedback}
            </div>
          )}
        </div>

        {/* Tabs: My Music | Online Search | Queue */}
        <div className="px-4 pt-3 pb-2 grid grid-cols-3 gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('gallery')}
            className={`h-9 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${
              activeTab === 'gallery'
                ? 'bg-[#2A184E] border border-[#A855F7]/50 text-white'
                : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            <FolderOpen className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">My Files ({localTracks.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('online')}
            className={`h-9 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${
              activeTab === 'online'
                ? 'bg-gradient-to-r from-[#7928CA]/80 to-[#EC4899]/80 border border-pink-400/50 text-white'
                : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Search Online</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('queue')}
            className={`h-9 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${
              activeTab === 'queue'
                ? 'bg-[#2A184E] border border-[#A855F7]/50 text-white'
                : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            <ListMusic className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Queue ({musicQueue.length})</span>
          </button>
        </div>

        {/* Online Search Controls when Online tab is active */}
        {activeTab === 'online' && (
          <div className="px-4 pb-2 space-y-2 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void runOnlineSearch(onlineQuery);
              }}
              className="flex items-center gap-1.5"
            >
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={onlineQuery}
                  onChange={(e) => handleOnlineQueryChange(e.target.value)}
                  placeholder="Search any song or artist by name..."
                  className="w-full h-9 pl-8 pr-8 rounded-xl bg-[#1A0F33] border border-[#A855F7]/30 text-xs text-white placeholder-zinc-400 focus:outline-none focus:border-[#EC4899]"
                />
                {onlineQuery && (
                  <button
                    type="button"
                    onClick={() => setOnlineQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                disabled={isSearchingOnline}
                className="h-9 px-3 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold cursor-pointer shrink-0 disabled:opacity-60"
              >
                Search
              </button>
            </form>

            {!onlineQuery.trim() && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
                {ONLINE_MUSIC_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setOnlineCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold shrink-0 cursor-pointer transition-colors ${
                      onlineCategory === cat.id
                        ? 'bg-[#EC4899] text-white'
                        : 'bg-white/5 text-zinc-300 hover:bg-white/10'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Scrollable Track List */}
        <div className="flex-1 overflow-y-auto px-4 pb-5 space-y-2">
          {activeTab === 'gallery' ? (
            localTracks.length === 0 ? (
              <div className="py-10 px-4 rounded-2xl bg-white/[0.03] border border-dashed border-white/15 text-center space-y-2">
                <Headphones className="w-9 h-9 text-[#C084FC] mx-auto" />
                <p className="text-xs font-bold text-white">No Device Music Added Yet</p>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Tap "Import Music from Device / File Manager" above to select MP3, M4A, or WAV songs from your phone, or switch to Search Online.
                </p>
              </div>
            ) : (
              localTracks.map((track) => {
                const isCurrent = currentTrack?.id === track.id;
                const isPreviewing = playback.previewTrackId === track.id;
                return (
                  <div
                    key={track.id}
                    className={`p-2.5 rounded-2xl border flex items-center justify-between gap-2 transition-colors ${
                      isCurrent
                        ? 'bg-[#2A164F] border-[#EC4899]/60'
                        : 'bg-[#150D29] border-white/10 hover:border-[#A855F7]/40'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handlePlayTrack(track)}
                      className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isCurrent || isPreviewing
                            ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white'
                            : 'bg-white/10 text-[#C084FC]'
                        }`}
                      >
                        {(isCurrent && isRoomMusicPlaying) || isPreviewing ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4 ml-0.5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">{track.title}</div>
                        <div className="text-[10px] text-zinc-400 truncate">
                          {track.artist} • {formatLocalMusicDuration(track.durationSec)}
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      {canControlRoomMusic && (
                        <button
                          type="button"
                          onClick={() => {
                            onAddToQueue(track);
                            showNotice(`Queued "${track.title}"`);
                          }}
                          className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer"
                          title="Add to queue"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteLocalTrack(track)}
                        className="w-8 h-8 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 flex items-center justify-center text-rose-300 cursor-pointer"
                        title="Remove from device library"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )
          ) : activeTab === 'online' ? (
            isSearchingOnline ? (
              <div className="py-12 flex flex-col items-center justify-center gap-2 text-zinc-300">
                <Loader2 className="w-6 h-6 text-[#EC4899] animate-spin" />
                <span className="text-xs font-semibold">Searching songs...</span>
              </div>
            ) : onlineError && onlineTracks.length === 0 ? (
              <div className="py-10 px-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center space-y-2">
                <Search className="w-8 h-8 text-zinc-500 mx-auto" />
                <p className="text-xs text-zinc-300">{onlineError}</p>
              </div>
            ) : (
              onlineTracks.map((track) => {
                const isCurrent = currentTrack?.id === track.id;
                const isPreviewing = playback.previewTrackId === track.id;
                return (
                  <div
                    key={track.id}
                    className={`p-2.5 rounded-2xl border flex items-center justify-between gap-2 transition-colors ${
                      isCurrent
                        ? 'bg-[#2A164F] border-[#EC4899]/60'
                        : 'bg-[#150D29] border-white/10 hover:border-[#A855F7]/40'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handlePlayTrack(track)}
                      className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-white/10 shrink-0 flex items-center justify-center">
                        {track.artworkUrl ? (
                          <img
                            src={track.artworkUrl}
                            alt={track.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Music2 className="w-4 h-4 text-[#C084FC]" />
                        )}
                        <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                          {(isCurrent && isRoomMusicPlaying) || isPreviewing ? (
                            <Pause className="w-4 h-4 text-white" />
                          ) : (
                            <Play className="w-4 h-4 text-white ml-0.5" />
                          )}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">{track.title}</div>
                        <div className="text-[10px] text-zinc-400 truncate">
                          {track.artist} • {formatLocalMusicDuration(track.durationSec)}
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      {canControlRoomMusic ? (
                        <button
                          type="button"
                          onClick={() => {
                            onAddToQueue(track);
                            showNotice(`Queued "${track.title}"`);
                          }}
                          className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer"
                          title="Add to queue"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            onRequestTrack(track);
                            showNotice(`Requested "${track.title}"`);
                          }}
                          className="px-2.5 h-8 rounded-xl bg-[#7928CA]/40 hover:bg-[#7928CA]/65 border border-[#A855F7]/40 text-[10px] font-bold text-white flex items-center gap-1 cursor-pointer"
                          title="Request song for room"
                        >
                          <Send className="w-3 h-3" />
                          <span>Request</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )
          ) : musicQueue.length === 0 ? (
            <div className="py-10 px-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <p className="text-xs font-bold text-zinc-300">Music Queue is Empty</p>
              <p className="text-[11px] text-zinc-500 mt-1">
                Tap the + icon on any local or online track to queue it next.
              </p>
            </div>
          ) : (
            musicQueue.map((track, idx) => (
              <div
                key={`${track.id}_${idx}`}
                className="p-2.5 rounded-2xl bg-[#150D29] border border-white/10 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[10px] font-black text-zinc-400 w-5 text-center">
                    #{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{track.title}</div>
                    <div className="text-[10px] text-zinc-400 truncate">
                      {track.artist} • {formatLocalMusicDuration(track.durationSec)}
                    </div>
                  </div>
                </div>
                {canControlRoomMusic && (
                  <button
                    type="button"
                    onClick={() => onRemoveFromQueue(track.id, idx)}
                    className="w-8 h-8 rounded-xl bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
