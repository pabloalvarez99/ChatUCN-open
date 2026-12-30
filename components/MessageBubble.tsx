'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MoreVertical, Reply, Smile } from 'lucide-react';
import { UserAvatar } from './UserAvatar';
import { formatRelativeTime } from '@/lib/utils';
import { Message } from '@/lib/types';

interface MessageBubbleProps {
  message: Message;
  isOwnMessage: boolean;
  onReply?: (message: Message) => void;
}

const QUICK_REACTIONS = ['👍', '❤️', '😂', '🎉', '🤔'];

export function MessageBubble({ message, isOwnMessage, onReply }: MessageBubbleProps) {
  const [showOptions, setShowOptions] = useState(false);
  const [showReactions, setShowReactions] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex gap-3 ${isOwnMessage ? 'flex-row-reverse' : 'flex-row'} group`}
      onMouseEnter={() => setShowOptions(true)}
      onMouseLeave={() => {
        setShowOptions(false);
        setShowReactions(false);
      }}
    >
      {!isOwnMessage && <UserAvatar username={message.username} size="sm" showStatus status="online" />}

      <div className={`flex flex-col ${isOwnMessage ? 'items-end' : 'items-start'} max-w-md relative`}>
        {/* Message Content */}
        <div
          className={`px-4 py-3 rounded-2xl ${
            isOwnMessage
              ? 'bg-blue-600 dark:bg-blue-500 text-white'
              : 'bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border-color))]'
          }`}
        >
          {!isOwnMessage && (
            <p
              className={`text-xs font-semibold mb-1 ${
                isOwnMessage ? 'text-blue-100' : 'text-[rgb(var(--text-primary))]'
              }`}
            >
              {message.username}
            </p>
          )}
          <p
            className={`break-words whitespace-pre-wrap ${
              isOwnMessage ? 'text-white' : 'text-[rgb(var(--text-primary))]'
            }`}
          >
            {message.text}
          </p>
          <p
            className={`text-xs mt-1 ${
              isOwnMessage ? 'text-blue-200' : 'text-[rgb(var(--text-tertiary))]'
            }`}
          >
            {formatRelativeTime(message.createdAt?.toDate?.() || new Date())}
            {message.edited && <span className="ml-1">(editado)</span>}
          </p>
        </div>

        {/* Reactions */}
        {message.reactions && message.reactions.length > 0 && (
          <div className="flex gap-1 mt-1">
            {message.reactions.map((reaction, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="px-2 py-0.5 bg-[rgb(var(--bg-tertiary))] border border-[rgb(var(--border-color))] rounded-full text-xs flex items-center gap-1"
              >
                <span>{reaction.emoji}</span>
                <span className="text-[rgb(var(--text-secondary))]">{reaction.count}</span>
              </motion.div>
            ))}
          </div>
        )}

        {/* Quick Actions */}
        {showOptions && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`absolute ${isOwnMessage ? 'left-0' : 'right-0'} -top-8 flex gap-1 bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border-color))] rounded-lg p-1 shadow-lg`}
          >
            <button
              onClick={() => setShowReactions(!showReactions)}
              className="p-1.5 hover:bg-[rgb(var(--bg-tertiary))] rounded transition"
              title="Reaccionar"
            >
              <Smile className="w-4 h-4 text-[rgb(var(--text-secondary))]" />
            </button>
            {onReply && (
              <button
                onClick={() => onReply(message)}
                className="p-1.5 hover:bg-[rgb(var(--bg-tertiary))] rounded transition"
                title="Responder"
              >
                <Reply className="w-4 h-4 text-[rgb(var(--text-secondary))]" />
              </button>
            )}
            <button
              className="p-1.5 hover:bg-[rgb(var(--bg-tertiary))] rounded transition"
              title="Más opciones"
            >
              <MoreVertical className="w-4 h-4 text-[rgb(var(--text-secondary))]" />
            </button>
          </motion.div>
        )}

        {/* Quick Reactions Popup */}
        {showReactions && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`absolute ${isOwnMessage ? 'left-0' : 'right-0'} -top-16 bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border-color))] rounded-xl p-2 shadow-xl flex gap-2`}
          >
            {QUICK_REACTIONS.map((emoji) => (
              <button
                key={emoji}
                onClick={() => console.log('React with:', emoji)}
                className="text-xl hover:bg-[rgb(var(--bg-tertiary))] rounded-lg p-2 transition hover:scale-125"
              >
                {emoji}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
