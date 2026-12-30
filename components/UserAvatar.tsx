'use client';

import { User } from 'lucide-react';

interface UserAvatarProps {
  username: string;
  avatar?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'online' | 'offline' | 'away';
  showStatus?: boolean;
}

export function UserAvatar({
  username,
  avatar,
  size = 'md',
  status,
  showStatus = false,
}: UserAvatarProps) {
  const initials = username
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-16 h-16 text-lg',
  };

  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
  };

  return (
    <div className="relative inline-block">
      {avatar ? (
        <img
          src={avatar}
          alt={username}
          className={`${sizeClasses[size]} rounded-full object-cover`}
        />
      ) : (
        <div
          className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold`}
        >
          {initials || <User className="w-1/2 h-1/2" />}
        </div>
      )}
      {showStatus && status && (
        <div
          className={`absolute bottom-0 right-0 ${
            size === 'sm' ? 'w-2 h-2' : size === 'md' ? 'w-3 h-3' : 'w-4 h-4'
          } ${statusColors[status]} rounded-full border-2 border-[rgb(var(--bg-secondary))]`}
        />
      )}
    </div>
  );
}
