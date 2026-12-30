import { Channel, Badge } from './types';

// Default channels
export const DEFAULT_CHANNELS: Omit<Channel, 'id' | 'memberCount' | 'createdAt'>[] = [
  {
    name: 'General',
    description: 'Canal general para todos',
    icon: '💬',
    category: 'general',
    isPrivate: false,
  },
  {
    name: 'Ingeniería',
    description: 'Para estudiantes de ingeniería',
    icon: '⚙️',
    category: 'career',
    isPrivate: false,
  },
  {
    name: 'Medicina',
    description: 'Para estudiantes de medicina',
    icon: '⚕️',
    category: 'career',
    isPrivate: false,
  },
  {
    name: 'Derecho',
    description: 'Para estudiantes de derecho',
    icon: '⚖️',
    category: 'career',
    isPrivate: false,
  },
  {
    name: 'Campus Antofagasta',
    description: 'Estudiantes del campus Antofagasta',
    icon: '🏫',
    category: 'campus',
    isPrivate: false,
  },
  {
    name: 'Campus Coquimbo',
    description: 'Estudiantes del campus Coquimbo',
    icon: '🏫',
    category: 'campus',
    isPrivate: false,
  },
  {
    name: 'Ayuda Académica',
    description: 'Ayuda con tareas y estudios',
    icon: '📚',
    category: 'topic',
    isPrivate: false,
  },
  {
    name: 'Deportes',
    description: 'Deportes y actividades físicas',
    icon: '⚽',
    category: 'topic',
    isPrivate: false,
  },
  {
    name: 'Eventos',
    description: 'Eventos y actividades universitarias',
    icon: '🎉',
    category: 'topic',
    isPrivate: false,
  },
  {
    name: 'Off-topic',
    description: 'Conversaciones fuera de tema',
    icon: '🎮',
    category: 'topic',
    isPrivate: false,
  },
];

// Badges
export const BADGES: Badge[] = [
  {
    id: 'first_message',
    name: 'Primera Palabra',
    description: 'Envía tu primer mensaje',
    icon: '💬',
    requirement: 1,
    type: 'messages',
  },
  {
    id: 'chatty_100',
    name: 'Conversador',
    description: 'Envía 100 mensajes',
    icon: '💭',
    requirement: 100,
    type: 'messages',
  },
  {
    id: 'chatty_1000',
    name: 'Súper Conversador',
    description: 'Envía 1000 mensajes',
    icon: '🗣️',
    requirement: 1000,
    type: 'messages',
  },
  {
    id: 'helper',
    name: 'Ayudante',
    description: 'Comparte 10 recursos',
    icon: '📚',
    requirement: 10,
    type: 'resources',
  },
  {
    id: 'social_butterfly',
    name: 'Mariposa Social',
    description: 'Agrega 10 amigos',
    icon: '🦋',
    requirement: 10,
    type: 'friends',
  },
  {
    id: 'founding_member',
    name: 'Miembro Fundador',
    description: 'Uno de los primeros 100 usuarios',
    icon: '🏆',
    requirement: 1,
    type: 'special',
  },
];

// Points system
export const POINTS = {
  SEND_MESSAGE: 1,
  UPLOAD_RESOURCE: 10,
  RESOURCE_UPVOTE: 5,
  ADD_FRIEND: 3,
  CREATE_EVENT: 5,
  DAILY_LOGIN: 2,
};

// Rate limits
export const RATE_LIMITS = {
  MESSAGES_PER_MINUTE: 10,
  RESOURCES_PER_DAY: 20,
  FRIEND_REQUESTS_PER_DAY: 50,
};

// File upload limits
export const UPLOAD_LIMITS = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_FILE_TYPES: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/jpeg',
    'image/png',
    'image/gif',
  ],
};
