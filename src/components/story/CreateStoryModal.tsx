import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Sparkles,
  Send,
  Music,
  Check,
  Search,
  Play,
  Pause,
  Loader2,
  Upload,
  Film,
  Image as ImageIcon,
} from 'lucide-react';
import { User, PartyMusicTrack } from '../../types';
import { DEFAULT_AVATAR_URL, safeImageSrc } from '../../utils/imageHd';
import {
  searchPartyMusic,
  fetchTrendingPartyMusic,
  resolvePlayableStreamUrls,
  formatMusicDuration,
  PartyMusicCategory,
} from '../../services/partyMusicService';
import { compressImage } from '../../utils/imageCompressor';

interface CreateStoryModalProps {
  currentUser: User;
  onClose: () => void;
  onSubmit: (story: {
    mediaUrl: string;
    mediaType?: 'image' | 'video';
    caption?: string;
    musicTitle?: string;
    musicArtist?: string;
    musicUrl?: string;
    backgroundColor?: string;
    stickers?: string[];
  }) => void;
}

const SAMPLE_STORY_IMAGES = [
  {
    title: 'Neon Chill',
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Party Lights',
    url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'City Sunset',
    url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Stage Concert',
    url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Coffee & Books',
    url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Cyber Studio',
    url: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=800&q=80',
  },
];

const BACKGROUND_GRADIENTS = [
  'from-[#7928CA] via-[#1A0B2E] to-[#EC4899]',
  'from-[#06B6D4] via-[#0F172A] to-[#3B82F6]',
  'from-[#F59E0B] via-[#451A03] to-[#EF4444]',
  'from-[#10B981] via-[#064E3B] to-[#047857]',
  'from-[#8B5CF6] via-[#2E1065] to-[#D946EF]',
];

const MUSIC_CATEGORIES: Array<{ id: PartyMusicCategory; label: string }> = [
  { id: 'all', label: 'Trending' },
  { id: 'urdu', label: 'Urdu' },
  { id: 'bollywood', label: 'Bollywood' },
  { id: 'punjabi', label: 'Punjabi' },
  { id: 'lofi', label: 'Lo-Fi' },
  { id: 'pop', label: 'Pop' },
];

const STICKER_PRESETS = ['🔥 VIBE', '✨ MOOD', '👑 VIP', '🎉 PARTY', '💖 LOVE', '⚡ ALPHA'];

export const CreateStoryModal: React.FC<CreateStoryModalProps> = ({
  currentUser,
  onClose,
  onSubmit,
}) => {
  const [selectedMedia, setSelectedMedia] = useState<string>(SAMPLE_STORY_IMAGES[0].url);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [caption, setCaption] = useState('');
  const [selectedGradient] = useState<string>(BACKGROUND_GRADIENTS[0]);
  const [activeSticker, setActiveSticker] = useState<string | null>('🔥 VIBE');
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);

  // Music search & preview state
  const [musicQuery, setMusicQuery] = useState('');
  const [musicCategory, setMusicCategory] = useState<PartyMusicCategory>('all');
  const [musicTracks, setMusicTracks] = useState<PartyMusicTrack[]>([]);
  const [isLoadingMusic, setIsLoadingMusic] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<PartyMusicTrack | null>(null);
  const [previewTrackId, setPreviewTrackId] = useState<string | null>(null);

  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stopPreviewAudio = () => {
    const audio = previewAudioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    setPreviewTrackId(null);
  };

  useEffect(() => {
    return () => {
      stopPreviewAudio();
    };
  }, []);

  // Load trending music or search by query (debounced)
  useEffect(() => {
    let cancelled = false;
    const trimmed = musicQuery.trim();
    const timer = setTimeout(async () => {
      setIsLoadingMusic(true);
      try {
        const results = trimmed
          ? await searchPartyMusic(trimmed, 'all', 16)
          : await fetchTrendingPartyMusic(musicCategory, 14);
        if (!cancelled) {
          setMusicTracks(results);
        }
      } catch {
        if (!cancelled) setMusicTracks([]);
      } finally {
        if (!cancelled) setIsLoadingMusic(false);
      }
    }, trimmed ? 320 : 60);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [musicQuery, musicCategory]);

  const handleTogglePreview = (track: PartyMusicTrack) => {
    if (previewTrackId === track.id) {
      stopPreviewAudio();
      return;
    }

    const { primaryUrl, fallbackUrl } = resolvePlayableStreamUrls(track);
    if (!primaryUrl && !fallbackUrl) return;

    if (!previewAudioRef.current) {
      previewAudioRef.current = new Audio();
      previewAudioRef.current.crossOrigin = 'anonymous';
    }
    const audio = previewAudioRef.current;
    audio.pause();
    audio.src = primaryUrl || fallbackUrl || '';
    audio.currentTime = 0;
    audio.volume = 0.9;
    audio.onended = () => setPreviewTrackId(null);
    audio.onerror = () => {
      if (fallbackUrl && audio.src !== fallbackUrl) {
        audio.src = fallbackUrl;
        audio.play().catch(() => setPreviewTrackId(null));
      } else {
        setPreviewTrackId(null);
      }
    };

    setPreviewTrackId(track.id);
    audio.play().catch(() => {
      if (fallbackUrl && audio.src !== fallbackUrl) {
        audio.src = fallbackUrl;
        audio.play().catch(() => setPreviewTrackId(null));
      } else {
        setPreviewTrackId(null);
      }
    });
  };

  const handleDeviceMediaPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      setSelectedMedia(url);
      setMediaType('video');
      setCustomImageUrl('');
      setShowUrlInput(false);
      return;
    }

    if (file.type.startsWith('image/')) {
      try {
        const compressed = await compressImage(file, 1080, 1920, 0.82);
        setSelectedMedia(compressed);
        setMediaType('image');
        setCustomImageUrl('');
        setShowUrlInput(false);
      } catch {
        const url = URL.createObjectURL(file);
        setSelectedMedia(url);
        setMediaType('image');
        setCustomImageUrl('');
      }
    }
  };

  const handleClose = () => {
    stopPreviewAudio();
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    stopPreviewAudio();
    const finalMediaUrl = customImageUrl.trim() || selectedMedia;
    const isVideo =
      mediaType === 'video' ||
      /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(finalMediaUrl);
    const resolvedMusic = selectedTrack ? resolvePlayableStreamUrls(selectedTrack) : null;
    const playableMusicUrl = resolvedMusic?.primaryUrl || resolvedMusic?.fallbackUrl || undefined;

    onSubmit({
      mediaUrl: finalMediaUrl,
      mediaType: isVideo ? 'video' : 'image',
      caption: caption.trim() || undefined,
      musicTitle: selectedTrack
        ? `${selectedTrack.title}${selectedTrack.artist ? ` - ${selectedTrack.artist}` : ''}`
        : undefined,
      musicArtist: selectedTrack?.artist || undefined,
      musicUrl: playableMusicUrl,
      backgroundColor: selectedGradient,
      stickers: activeSticker ? [activeSticker] : undefined,
    });
    onClose();
  };

  const previewUrl = customImageUrl.trim() || selectedMedia;
  const isPreviewVideo =
    mediaType === 'video' || /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(previewUrl);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-md bg-[#130E26] border border-[#A855F7]/30 rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden">
        {/* Hidden Device Photo/Video Picker */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          className="hidden"
          onChange={handleDeviceMediaPick}
        />

        {/* Modal Header */}
        <div className="p-4 border-b border-[#A855F7]/15 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-sm">Add New Story</h3>
              <p className="text-[10px] text-zinc-400">Share a photo or video with your favorite music</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4 overflow-y-auto scrollbar-none">
          {/* Story Preview Card */}
          <div className="relative w-full h-52 rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-black">
            {isPreviewVideo ? (
              <video
                src={previewUrl}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={safeImageSrc(previewUrl, DEFAULT_AVATAR_URL)}
                alt="Story Preview"
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />

            {/* Top Author Preview */}
            <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
              <img
                src={safeImageSrc(currentUser.avatar, DEFAULT_AVATAR_URL)}
                alt={currentUser.displayName}
                className="w-7 h-7 rounded-full object-cover border border-white/40"
              />
              <span className="text-white text-xs font-bold drop-shadow">You</span>
              {isPreviewVideo && (
                <span className="px-2 py-0.5 rounded-full bg-pink-600/80 text-white text-[9px] font-bold flex items-center gap-1">
                  <Film className="w-2.5 h-2.5" /> Video
                </span>
              )}
            </div>

            {/* Sticker Pill Preview */}
            {activeSticker && (
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-extrabold shadow">
                {activeSticker}
              </div>
            )}

            {/* Bottom Caption & Music Preview */}
            <div className="absolute bottom-3 left-3 right-3 z-10 space-y-1">
              {caption.trim() && (
                <p className="text-white text-xs font-semibold leading-tight drop-shadow line-clamp-2">
                  {caption}
                </p>
              )}
              {selectedTrack && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-[#EC4899]/40 text-[10px] text-white max-w-full">
                  <Music className="w-3 h-3 text-[#EC4899] shrink-0" />
                  <span className="truncate font-semibold">
                    {selectedTrack.title} • {selectedTrack.artist}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Media Picker: Device Upload + Presets + Custom URL */}
          <div>
            <div className="flex items-center justify-between mb-2 gap-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                Photo or Video
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-2.5 py-1 rounded-lg bg-[#7928CA]/30 hover:bg-[#7928CA]/50 border border-[#A855F7]/40 text-[10px] text-purple-200 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Upload className="w-3 h-3" />
                  <span>From Device</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowUrlInput(!showUrlInput)}
                  className="text-[10px] text-[#C084FC] hover:underline font-semibold cursor-pointer"
                >
                  {showUrlInput ? 'Presets' : 'Paste URL'}
                </button>
              </div>
            </div>

            {showUrlInput ? (
              <input
                type="url"
                value={customImageUrl}
                onChange={(e) => {
                  setCustomImageUrl(e.target.value);
                  setMediaType(/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(e.target.value) ? 'video' : 'image');
                }}
                placeholder="Paste photo or video URL (https://...)"
                className="w-full py-2 px-3 rounded-xl bg-[#1A1233] border border-[#A855F7]/20 text-white text-xs placeholder:text-zinc-500 focus:outline-none focus:border-[#A855F7]"
              />
            ) : (
              <div className="grid grid-cols-6 gap-2">
                {SAMPLE_STORY_IMAGES.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setSelectedMedia(img.url);
                      setMediaType('image');
                      setCustomImageUrl('');
                    }}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedMedia === img.url && !customImageUrl && mediaType === 'image'
                        ? 'border-[#EC4899] scale-105 shadow-md shadow-pink-500/30'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Caption Input */}
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5 block">
              Story Caption
            </label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="What's happening? (e.g. Live party tonight! 💜)"
              maxLength={120}
              className="w-full py-2.5 px-3.5 rounded-xl bg-[#1A1233] border border-[#A855F7]/20 text-white text-xs placeholder:text-zinc-500 focus:outline-none focus:border-[#A855F7]"
            />
          </div>

          {/* Stickers */}
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5 block">
              Add Badge / Sticker
            </label>
            <div className="flex items-center gap-1.5 flex-wrap">
              {STICKER_PRESETS.map((stk) => (
                <button
                  key={stk}
                  type="button"
                  onClick={() => setActiveSticker(activeSticker === stk ? null : stk)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeSticker === stk
                      ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md'
                      : 'bg-[#1A1233] text-zinc-400 hover:text-white border border-[#A855F7]/15'
                  }`}
                >
                  {stk}
                </button>
              ))}
            </div>
          </div>

          {/* Online Music Search & Selection */}
          <div className="p-3 rounded-2xl bg-[#1A1233] border border-[#A855F7]/25 space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5 text-[#EC4899]" />
                <span>Add Music (Search Any Song)</span>
              </label>
              {selectedTrack && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTrack(null);
                    stopPreviewAudio();
                  }}
                  className="text-[10px] font-bold text-rose-400 hover:text-rose-300 cursor-pointer"
                >
                  Remove
                </button>
              )}
            </div>

            {/* Selected Song Summary */}
            {selectedTrack && (
              <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-gradient-to-r from-[#7928CA]/30 to-[#EC4899]/25 border border-[#EC4899]/40">
                <div className="flex items-center gap-2 min-w-0">
                  <button
                    type="button"
                    onClick={() => handleTogglePreview(selectedTrack)}
                    className="w-7 h-7 rounded-full bg-[#EC4899] text-white flex items-center justify-center shrink-0 cursor-pointer"
                    title="Preview selected song"
                  >
                    {previewTrackId === selectedTrack.id ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    )}
                  </button>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">{selectedTrack.title}</p>
                    <p className="text-[10px] text-purple-200 truncate">{selectedTrack.artist}</p>
                  </div>
                </div>
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>
            )}

            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={musicQuery}
                onChange={(e) => setMusicQuery(e.target.value)}
                placeholder="Search song name, singer, movie..."
                className="w-full py-2 pl-8 pr-8 rounded-xl bg-[#110B22] border border-[#A855F7]/25 text-white text-xs placeholder:text-zinc-500 focus:outline-none focus:border-[#EC4899]"
              />
              {musicQuery && (
                <button
                  type="button"
                  onClick={() => setMusicQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Genre / Category Chips */}
            {!musicQuery.trim() && (
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
                {MUSIC_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setMusicCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 transition-all cursor-pointer ${
                      musicCategory === cat.id
                        ? 'bg-[#EC4899] text-white'
                        : 'bg-[#110B22] text-zinc-400 hover:text-white border border-white/10'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}

            {/* Track Results List */}
            <div className="max-h-44 overflow-y-auto scrollbar-none space-y-1.5 pr-0.5">
              {isLoadingMusic ? (
                <div className="py-6 flex items-center justify-center gap-2 text-xs text-zinc-400">
                  <Loader2 className="w-4 h-4 animate-spin text-[#EC4899]" />
                  <span>Searching songs...</span>
                </div>
              ) : musicTracks.length === 0 ? (
                <div className="py-5 text-center text-[11px] text-zinc-400">
                  No songs found. Try another song name or artist.
                </div>
              ) : (
                musicTracks.map((track) => {
                  const isSelected = selectedTrack?.id === track.id;
                  const isPreviewing = previewTrackId === track.id;
                  return (
                    <div
                      key={track.id}
                      onClick={() => setSelectedTrack(track)}
                      className={`p-2 rounded-xl border flex items-center justify-between gap-2 cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#7928CA]/25 border-[#EC4899]/60'
                          : 'bg-[#110B22]/80 border-white/5 hover:border-[#A855F7]/35'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTogglePreview(track);
                          }}
                          className="relative w-8 h-8 rounded-lg overflow-hidden bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shrink-0 cursor-pointer"
                          title={isPreviewing ? 'Pause preview' : 'Play preview'}
                        >
                          {track.artworkUrl ? (
                            <img
                              src={track.artworkUrl}
                              alt=""
                              className="w-full h-full object-cover opacity-80"
                            />
                          ) : (
                            <ImageIcon className="w-3.5 h-3.5 text-white/60" />
                          )}
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            {isPreviewing ? (
                              <Pause className="w-3.5 h-3.5 text-white fill-white" />
                            ) : (
                              <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                            )}
                          </div>
                        </button>
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-white truncate">{track.title}</p>
                          <p className="text-[9.5px] text-zinc-400 truncate">
                            {track.artist} • {formatMusicDuration(track.durationSec)}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded-full text-[9.5px] font-bold shrink-0 ${
                          isSelected
                            ? 'bg-[#EC4899] text-white'
                            : 'bg-white/10 text-zinc-300'
                        }`}
                      >
                        {isSelected ? 'Added' : 'Use'}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-1">
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#A855F7] to-[#EC4899] text-white font-extrabold text-sm shadow-lg shadow-[#7928CA]/40 hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Share to Story</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
