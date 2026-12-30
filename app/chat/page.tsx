'use client';

import { useState, useEffect, useRef } from 'react';
import { auth, db } from '@/lib/firebase';
import {
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  doc,
  getDoc,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Hash, Send, LogOut, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Button } from '@/components/ui/Button';
import { EmojiPicker } from '@/components/EmojiPicker';
import { UserAvatar } from '@/components/UserAvatar';
import { PointsBadge } from '@/components/PointsBadge';
import { MessageBubble } from '@/components/MessageBubble';
import { useChannelStore } from '@/lib/stores/useChannelStore';
import { useUserStore } from '@/lib/stores/useUserStore';
import { getChannels } from '@/lib/channels';
import { Message, Channel } from '@/lib/types';
import { formatRelativeTime } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const { channels, currentChannel, setChannels, setCurrentChannel } = useChannelStore();
  const { currentUser, setCurrentUser } = useUserStore();

  // Auth check
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push('/');
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          setCurrentUser({
            uid: user.uid,
            email: user.email || '',
            ...userDoc.data(),
          } as any);
          setLoading(false);
        } else {
          router.push('/setup');
        }
      } catch (error) {
        console.error('Error fetching user:', error);
        router.push('/');
      }
    });

    return () => unsubscribe();
  }, [router, setCurrentUser]);

  // Load channels
  useEffect(() => {
    const loadChannels = async () => {
      try {
        const channelsList = await getChannels();
        setChannels(channelsList);
        if (channelsList.length > 0 && !currentChannel) {
          setCurrentChannel(channelsList[0]);
        }
      } catch (error) {
        console.error('Error loading channels:', error);
        // Use default channels if Firestore isn't configured yet
        const defaultChannels = [
          { id: 'general', name: 'General', description: 'Canal general para todos', icon: '💬', category: 'general' as const, isPrivate: false, memberCount: 0, createdAt: new Date() },
          { id: 'ingenieria', name: 'Ingeniería', description: 'Para estudiantes de ingeniería', icon: '⚙️', category: 'career' as const, isPrivate: false, memberCount: 0, createdAt: new Date() },
          { id: 'medicina', name: 'Medicina', description: 'Para estudiantes de medicina', icon: '⚕️', category: 'career' as const, isPrivate: false, memberCount: 0, createdAt: new Date() },
          { id: 'ayuda', name: 'Ayuda Académica', description: 'Ayuda con tareas y estudios', icon: '📚', category: 'topic' as const, isPrivate: false, memberCount: 0, createdAt: new Date() },
        ];
        setChannels(defaultChannels);
        if (!currentChannel) {
          setCurrentChannel(defaultChannels[0]);
        }
      }
    };

    loadChannels();
  }, [setChannels, setCurrentChannel, currentChannel]);

  // Load messages for current channel
  useEffect(() => {
    if (!currentChannel) return;

    const q = query(
      collection(db, 'messages'),
      where('channelId', '==', currentChannel.id),
      orderBy('createdAt', 'desc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs: Message[] = [];
      snapshot.forEach((doc) => {
        msgs.push({ id: doc.id, ...doc.data() } as Message);
      });
      setMessages(msgs.reverse());
    });

    return () => unsubscribe();
  }, [currentChannel]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!newMessage.trim() || !currentUser || !currentChannel) return;

    try {
      await addDoc(collection(db, 'messages'), {
        text: newMessage.trim(),
        userId: currentUser.uid,
        username: currentUser.username,
        userAvatar: currentUser.avatar || '',
        channelId: currentChannel.id,
        createdAt: serverTimestamp(),
        reactions: [],
        edited: false,
      });

      setNewMessage('');
      toast.success('Mensaje enviado');
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Error al enviar mensaje. Verifica que Firebase esté configurado correctamente.');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--bg-primary))]">
        <p className="text-[rgb(var(--text-secondary))]">Cargando...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[rgb(var(--bg-primary))] overflow-hidden">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } bg-[rgb(var(--bg-secondary))] border-r border-[rgb(var(--border-color))] transition-all duration-300 overflow-hidden md:relative absolute md:z-0 z-50 h-full`}
      >
        <div className="p-4 border-b border-[rgb(var(--border-color))] flex items-center justify-between">
          <h2 className="text-lg font-bold text-[rgb(var(--text-primary))]">
            ChatUCN
          </h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1 hover:bg-[rgb(var(--bg-tertiary))] rounded transition"
          >
            <X className="w-5 h-5 text-[rgb(var(--text-primary))]" />
          </button>
        </div>
        <div className="overflow-y-auto h-[calc(100vh-73px)]">
          {/* General Channels */}
          <div className="pt-4">
            <h3 className="px-4 pb-2 text-xs font-semibold text-[rgb(var(--text-tertiary))] uppercase tracking-wider">
              General
            </h3>
            {channels
              .filter((ch) => ch.category === 'general')
              .map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => {
                    setCurrentChannel(channel);
                    if (window.innerWidth < 768) setSidebarOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 flex items-center gap-3 hover:bg-[rgb(var(--bg-tertiary))] transition group ${
                    currentChannel?.id === channel.id
                      ? 'bg-[rgb(var(--bg-tertiary))] border-l-4 border-blue-500'
                      : ''
                  }`}
                >
                  <span className="text-lg">{channel.icon}</span>
                  <div className="flex-1 text-left">
                    <span className="text-sm text-[rgb(var(--text-primary))] font-medium block">
                      {channel.name}
                    </span>
                  </div>
                </button>
              ))}
          </div>

          {/* Career Channels */}
          <div className="pt-4">
            <h3 className="px-4 pb-2 text-xs font-semibold text-[rgb(var(--text-tertiary))] uppercase tracking-wider">
              Carreras
            </h3>
            {channels
              .filter((ch) => ch.category === 'career')
              .map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => {
                    setCurrentChannel(channel);
                    if (window.innerWidth < 768) setSidebarOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 flex items-center gap-3 hover:bg-[rgb(var(--bg-tertiary))] transition ${
                    currentChannel?.id === channel.id
                      ? 'bg-[rgb(var(--bg-tertiary))] border-l-4 border-blue-500'
                      : ''
                  }`}
                >
                  <span className="text-lg">{channel.icon}</span>
                  <div className="flex-1 text-left">
                    <span className="text-sm text-[rgb(var(--text-primary))] font-medium block">
                      {channel.name}
                    </span>
                  </div>
                </button>
              ))}
          </div>

          {/* Topic Channels */}
          <div className="pt-4 pb-4">
            <h3 className="px-4 pb-2 text-xs font-semibold text-[rgb(var(--text-tertiary))] uppercase tracking-wider">
              Temas
            </h3>
            {channels
              .filter((ch) => ch.category === 'topic')
              .map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => {
                    setCurrentChannel(channel);
                    if (window.innerWidth < 768) setSidebarOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 flex items-center gap-3 hover:bg-[rgb(var(--bg-tertiary))] transition ${
                    currentChannel?.id === channel.id
                      ? 'bg-[rgb(var(--bg-tertiary))] border-l-4 border-blue-500'
                      : ''
                  }`}
                >
                  <span className="text-lg">{channel.icon}</span>
                  <div className="flex-1 text-left">
                    <span className="text-sm text-[rgb(var(--text-primary))] font-medium block">
                      {channel.name}
                    </span>
                  </div>
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-[rgb(var(--bg-secondary))] border-b border-[rgb(var(--border-color))] p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-[rgb(var(--bg-tertiary))] rounded-lg"
            >
              {sidebarOpen ? (
                <X className="w-5 h-5 text-[rgb(var(--text-primary))]" />
              ) : (
                <Menu className="w-5 h-5 text-[rgb(var(--text-primary))]" />
              )}
            </button>
            <Hash className="w-5 h-5 text-[rgb(var(--text-secondary))]" />
            <div>
              <h1 className="text-lg font-bold text-[rgb(var(--text-primary))]">
                {currentChannel?.name || 'ChatUCN'}
              </h1>
              {currentChannel?.description && (
                <p className="text-xs text-[rgb(var(--text-tertiary))]">
                  {currentChannel.description}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <UserAvatar
              username={currentUser?.username || ''}
              avatar={currentUser?.avatar}
              size="sm"
              showStatus={true}
              status="online"
            />
            <span className="text-sm text-[rgb(var(--text-secondary))]">
              @{currentUser?.username}
            </span>
            <PointsBadge points={currentUser?.points || 0} />
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="max-w-4xl mx-auto space-y-4">
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-[rgb(var(--text-tertiary))] mt-8"
              >
                <p className="text-lg">No hay mensajes en este canal</p>
                <p className="text-sm">Sé el primero en escribir</p>
              </motion.div>
            ) : (
              <AnimatePresence initial={false}>
                {messages.map((msg, index) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.3,
                      delay: index < 5 ? index * 0.05 : 0,
                    }}
                  >
                    <MessageBubble
                      message={msg}
                      isOwnMessage={msg.userId === currentUser?.uid}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input */}
        <div className="bg-[rgb(var(--bg-secondary))] border-t border-[rgb(var(--border-color))] p-4">
          <form
            onSubmit={handleSendMessage}
            className="max-w-4xl mx-auto flex gap-2"
          >
            <EmojiPicker
              onEmojiSelect={(emoji) => setNewMessage((prev) => prev + emoji)}
            />
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Mensaje en #${currentChannel?.name || 'canal'}`}
              className="flex-1 px-4 py-3 bg-[rgb(var(--bg-tertiary))] border border-[rgb(var(--border-color))] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-[rgb(var(--text-primary))]"
              maxLength={500}
            />
            <Button type="submit" disabled={!newMessage.trim()}>
              <Send className="w-5 h-5" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
