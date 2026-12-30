import { Timestamp } from 'firebase/firestore';

// User types
export interface User {
  uid: string;
  email: string;
  username: string;
  displayName?: string;
  avatar?: string;
  bio?: string;
  career?: string;
  year?: number;
  interests?: string[];
  role: 'user' | 'moderator' | 'admin';
  points: number;
  badges: string[];
  createdAt: Date | Timestamp;
  lastSeen?: Date | Timestamp;
  isOnline?: boolean;
  status?: 'online' | 'offline' | 'away';
}

// Channel types
export interface Channel {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'general' | 'career' | 'campus' | 'topic';
  isPrivate: boolean;
  memberCount: number;
  createdAt: Date | Timestamp;
}

// Message types
export interface Message {
  id: string;
  text: string;
  userId: string;
  username: string;
  userAvatar?: string;
  channelId: string;
  replyTo?: string;
  reactions?: MessageReaction[];
  attachments?: MessageAttachment[];
  edited?: boolean;
  editedAt?: Date | Timestamp;
  createdAt: any;
}

export interface MessageReaction {
  emoji: string;
  userIds: string[];
  count: number;
}

export interface MessageAttachment {
  type: 'image' | 'file';
  url: string;
  name: string;
  size?: number;
}

// Friend types
export interface Friendship {
  id: string;
  userId1: string;
  userId2: string;
  status: 'pending' | 'accepted' | 'blocked';
  createdAt: Date | Timestamp;
}

// Direct Message types
export interface DirectMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  read: boolean;
  createdAt: Date | Timestamp;
}

// Group types
export interface Group {
  id: string;
  name: string;
  description?: string;
  avatar?: string;
  creatorId: string;
  adminIds: string[];
  memberIds: string[];
  isPrivate: boolean;
  maxMembers: number;
  createdAt: Date | Timestamp;
}

// Resource types
export interface Resource {
  id: string;
  title: string;
  description?: string;
  courseId: string;
  courseName: string;
  fileUrl: string;
  fileType: string;
  uploaderId: string;
  uploaderName: string;
  upvotes: number;
  downvotes: number;
  downloads: number;
  tags: string[];
  createdAt: Date | Timestamp;
}

// Event types
export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date | Timestamp;
  location?: string;
  type: 'exam' | 'assignment' | 'social' | 'academic' | 'other';
  creatorId: string;
  attendeeIds: string[];
  createdAt: Date | Timestamp;
}

// Report types
export interface Report {
  id: string;
  reporterId: string;
  reportedId: string; // can be userId or messageId
  reportedType: 'user' | 'message';
  reason: string;
  description?: string;
  status: 'pending' | 'resolved' | 'dismissed';
  createdAt: Date | Timestamp;
}

// Notification types
export interface Notification {
  id: string;
  userId: string;
  type: 'mention' | 'reply' | 'friend_request' | 'event' | 'system';
  title: string;
  message: string;
  read: boolean;
  actionUrl?: string;
  createdAt: Date | Timestamp;
}

// Badge types
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
  type: 'messages' | 'resources' | 'friends' | 'special';
}

// Analytics types
export interface Analytics {
  date: string;
  activeUsers: number;
  newUsers: number;
  messages: number;
  mostActiveChannel: string;
}
