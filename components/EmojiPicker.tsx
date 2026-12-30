'use client';

import { useState } from 'react';
import { Smile } from 'lucide-react';

const COMMON_EMOJIS = [
  '😀', '😂', '🤣', '😊', '😍', '🤔', '😎', '😭',
  '🥰', '😘', '😜', '🤗', '👍', '👎', '❤️', '🔥',
  '✨', '🎉', '💯', '🙌', '👏', '💪', '🤝', '🙏'
];

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
}

export function EmojiPicker({ onEmojiSelect }: EmojiPickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleEmojiClick = (emoji: string) => {
    onEmojiSelect(emoji);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-[rgb(var(--bg-tertiary))] rounded-lg transition"
      >
        <Smile className="w-5 h-5 text-[rgb(var(--text-secondary))]" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute bottom-12 left-0 z-20 bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border-color))] rounded-xl shadow-xl p-3 w-72">
            <div className="grid grid-cols-8 gap-2">
              {COMMON_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => handleEmojiClick(emoji)}
                  className="text-2xl hover:bg-[rgb(var(--bg-tertiary))] rounded-lg p-2 transition"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
