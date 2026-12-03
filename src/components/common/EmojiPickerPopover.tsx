import React, { useState } from 'react';
import { X } from 'lucide-react';

interface EmojiPickerPopoverProps {
  onSelect: (emoji: string) => void;
  onClose?: () => void;
  className?: string;
}

const EMOJI_CATEGORIES: Array<{ id: string; icon: string; label: string; emojis: string[] }> = [
  {
    id: 'smileys',
    icon: '😊',
    label: 'Smileys',
    emojis: [
      '😀', '😃', '😄', '😁', '😆', '😂', '🤣', '😊', '😇', '🙂', '😉', '😍',
      '🥰', '😘', '😋', '😎', '🤩', '🥳', '😏', '😌', '😴', '🤔', '🤗', '🤭',
      '😮', '😲', '😳', '🥺', '😢', '😭', '😤', '😡', '🤯', '😱', '🥵', '🥶',
    ],
  },
  {
    id: 'hearts',
    icon: '❤️',
    label: 'Love',
    emojis: [
      '❤️', '🩷', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '💖', '💗', '💓',
      '💞', '💕', '💘', '💝', '❤️‍🔥', '💋', '💌', '💐', '🌹', '🥀', '🌺', '🌸',
    ],
  },
  {
    id: 'party',
    icon: '🎉',
    label: 'Party & Gifts',
    emojis: [
      '🎉', '🎊', '🎁', '🎈', '🎂', '👑', '💎', '🏆', '🥇', '🎖️', '🔥', '✨',
      '🌟', '⚡', '💫', '🎵', '🎶', '🎤', '🎧', '🎸', '🥂', '🍾', '🚀', '🌈',
    ],
  },
  {
    id: 'gestures',
    icon: '👏',
    label: 'Hands',
    emojis: [
      '👍', '👎', '👏', '🙌', '🫶', '🤝', '🙏', '✌️', '🤞', '🤟', '🤘', '👌',
      '💪', '👋', '🤚', '✋', '🖐️', '🤙', '🫵', '☝️', '👀', '💯', '✅', '⭐',
    ],
  },
];

export const EmojiPickerPopover: React.FC<EmojiPickerPopoverProps> = ({
  onSelect,
  onClose,
  className = '',
}) => {
  const [activeCat, setActiveCat] = useState(EMOJI_CATEGORIES[0].id);
  const current = EMOJI_CATEGORIES.find((c) => c.id === activeCat) || EMOJI_CATEGORIES[0];

  return (
    <div
      className={`rounded-2xl bg-[#160D2B]/98 border border-[#A855F7]/40 shadow-2xl p-2.5 backdrop-blur-xl text-white ${className}`}
    >
      <div className="flex items-center justify-between gap-1 pb-2 mb-2 border-b border-white/10">
        <div className="flex items-center gap-1">
          {EMOJI_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              title={cat.label}
              className={`h-7 px-2 rounded-lg text-sm transition-colors cursor-pointer ${
                activeCat === cat.id
                  ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899]'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {cat.icon}
            </button>
          ))}
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close emoji picker"
            className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-300 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-8 gap-1 max-h-40 overflow-y-auto">
        {current.emojis.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => onSelect(emoji)}
            className="h-8 rounded-lg hover:bg-white/15 active:scale-90 flex items-center justify-center text-lg transition-transform cursor-pointer"
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
};
