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
}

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
}) => {
  const [activeTab, setActiveTab] = useState<'gallery' | 'queue'>('gallery');
  const [localTracks, setLocalTracks] = useState<PartyMusicTrack[]>([]);
  const [isImporting, setIsImporting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [playback, setPlayback] = useState<PartyMusicPlaybackSnapshot>(() =>
    partyMusicPlayer.getSnapshot()
  );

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
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const showNotice = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2800);
  };

  const handlePickAudioFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    e.target.value = '';
    if (!files || files.length === 0) return;

    setIsImporting(true);
    try {
      const { added, skippedNames } = await addGalleryAudioFilesDetailed(files);
      if (added.length === 0) {
        showNotice(
          skippedNames.length > 0
            ? `Unsupported or corrupted audio file: ${skippedNames[0]}`
            : 'Please select valid audio files (MP3, M4A, WAV, OGG, AAC).'
        );
        return;
      }
      setLocalTracks((prev) => [...added, ...prev]);
      const skipSuffix =
        skippedNames.length > 0 ? ` (${skippedNames.length} unsupported skipped)` : '';
      showNotice(
        added.length === 1
          ? `Added "${added[0].title}" from gallery!${skipSuffix}`
          : `Added ${added.length} audio files from gallery!${skipSuffix}`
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
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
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
              <h3 className="text-sm font-black text-white truncate">My Gallery Music</h3>
              <p className="text-[10.5px] text-zinc-400 truncate">
                Play your own audio files from mobile gallery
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
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7928CA]/50 to-[#EC4899]/50 border border-white/15 flex items-center justify-center shrink-0">
                <Music2 className="w-5 h-5 text-pink-200" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-black text-white truncate">
                  {currentTrack ? currentTrack.title : 'No Track Playing'}
                </div>
                <div className="text-[10px] text-zinc-400 truncate">
                  {currentTrack
                    ? `${currentTrack.artist}${musicUpdatedBy ? ` • by ${musicUpdatedBy}` : ''}`
                    : 'Choose an audio file from your phone gallery'}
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

          {/* Add Music from Mobile Gallery Primary Action */}
          <div className="pt-1">
            <button
              type="button"
              disabled={isImporting}
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-11 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#A855F7] to-[#EC4899] hover:brightness-110 active:scale-[0.99] text-white text-xs font-black flex items-center justify-center gap-2 shadow-lg shadow-[#7928CA]/30 cursor-pointer disabled:opacity-60"
            >
              <Upload className="w-4 h-4" />
              <span>
                {isImporting ? 'Adding Audio Files...' : 'Select Music from Mobile Gallery / Files'}
              </span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*,.mp3,.m4a,.wav,.ogg,.aac,.opus,.flac"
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

        {/* Tabs: My Gallery Library | Room Queue */}
        <div className="px-4 pt-3 pb-2 grid grid-cols-2 gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('gallery')}
            className={`h-9 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'gallery'
                ? 'bg-[#2A184E] border border-[#A855F7]/50 text-white'
                : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>My Music ({localTracks.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('queue')}
            className={`h-9 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'queue'
                ? 'bg-[#2A184E] border border-[#A855F7]/50 text-white'
                : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            <ListMusic className="w-3.5 h-3.5" />
            <span>Queue ({musicQueue.length})</span>
          </button>
        </div>

        {/* Scrollable Track List */}
        <div className="flex-1 overflow-y-auto px-4 pb-5 space-y-2">
          {activeTab === 'gallery' ? (
            localTracks.length === 0 ? (
              <div className="py-10 px-4 rounded-2xl bg-white/[0.03] border border-dashed border-white/15 text-center space-y-2">
                <Headphones className="w-9 h-9 text-[#C084FC] mx-auto" />
                <p className="text-xs font-bold text-white">No Gallery Music Added Yet</p>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Tap "Select Music from Mobile Gallery / Files" above to add your favorite MP3, M4A, or WAV songs and play them inside the party room.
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
          ) : musicQueue.length === 0 ? (
            <div className="py-10 px-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <p className="text-xs font-bold text-zinc-300">Music Queue is Empty</p>
              <p className="text-[11px] text-zinc-500 mt-1">
                Tap the + icon on any track in My Music to queue it next.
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
