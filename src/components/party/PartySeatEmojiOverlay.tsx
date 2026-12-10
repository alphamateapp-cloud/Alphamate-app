import React from 'react';
import { X } from 'lucide-react';

export const PARTY_SEAT_EMOJIS = [
  '😂',
  '🔥',
  '❤️',
  '👏',
  '🥳',
  '😎',
  '💃',
  '🎤',
  '👑',
  '🤩',
  '😭',
  '🙌',
  '😍',
  '🎵',
  '💥',
  '🌹',
] as const;

export interface ActiveSeatEmoji {
  eventId: string;
  seatKey: string; // 'host' | 'vip' | `seat_${number}`
  emoji: string;
  senderName?: string;
  createdAtMs: number;
}

interface SeatEmojiFloaterProps {
  emojis: ActiveSeatEmoji[];
}

/**
 * Lightweight GPU-accelerated floating emoji overlay anchored to a single Party seat.
 * Uses CSS transform + opacity only for smooth 60fps playback on low-end Android devices.
 */
export const SeatEmojiFloater: React.FC<SeatEmojiFloaterProps> = ({ emojis }) => {
  if (!emojis || emojis.length === 0) return null;
  return (
    <div className="pointer-events-none absolute inset-0 z-40 overflow-visible flex items-center justify-center">
      {emojis.map((item, idx) => (
        <span
          key={item.eventId}
          className="absolute text-3xl sm:text-4xl select-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.75)] will-change-transform animate-seat-emoji-float"
          style={{
            marginLeft: `${((idx % 3) - 1) * 10}px`,
            animationDuration: '2.1s',
          }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
};

interface SeatEmojiPickerModalProps {
  seatLabel: string;
  onSelect: (emoji: string) => void;
  onClose: () => void;
}

export const SeatEmojiPickerModal: React.FC<SeatEmojiPickerModalProps> = ({
  seatLabel,
  onSelect,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-[125] bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-3"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-[#180d30]/95 border border-purple-400/30 p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <h4 className="text-sm font-black text-white">Seat Emoji Reaction</h4>
            <p className="text-[11px] text-white/60">Animate on {seatLabel} for everyone in the room</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {PARTY_SEAT_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => {
                onSelect(emoji);
                onClose();
              }}
              className="h-12 rounded-2xl bg-white/6 hover:bg-purple-500/30 active:scale-90 border border-white/10 flex items-center justify-center text-2xl transition-transform"
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
