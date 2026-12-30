// Script para inicializar Firestore con datos por defecto
// Ejecutar: node scripts/init-firestore.js

const admin = require('firebase-admin');

// Inicializar Firebase Admin (necesitas el service account)
// Para obtenerlo: Firebase Console → Project Settings → Service Accounts → Generate new private key
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const DEFAULT_CHANNELS = [
  // General
  { id: 'general', name: 'General', description: 'Canal general para todos', icon: '💬', category: 'general', isPrivate: false, memberCount: 0 },
  { id: 'ucn-global', name: 'UCN Global', description: 'Noticias y anuncios oficiales', icon: '🌐', category: 'general', isPrivate: false, memberCount: 0 },

  // Carreras
  { id: 'ingenieria', name: 'Ingeniería', description: 'Para estudiantes de ingeniería', icon: '⚙️', category: 'career', isPrivate: false, memberCount: 0 },
  { id: 'medicina', name: 'Medicina', description: 'Para estudiantes de medicina', icon: '⚕️', category: 'career', isPrivate: false, memberCount: 0 },
  { id: 'derecho', name: 'Derecho', description: 'Estudiantes de derecho', icon: '⚖️', category: 'career', isPrivate: false, memberCount: 0 },

  // Temas
  { id: 'ayuda', name: 'Ayuda Académica', description: 'Ayuda con tareas y estudios', icon: '📚', category: 'topic', isPrivate: false, memberCount: 0 },
  { id: 'deportes', name: 'Deportes', description: 'Todo sobre deportes UCN', icon: '⚽', category: 'topic', isPrivate: false, memberCount: 0 },
  { id: 'videojuegos', name: 'Videojuegos', description: 'Gamers de la UCN', icon: '🎮', category: 'topic', isPrivate: false, memberCount: 0 },
];

async function initializeChannels() {
  try {
    console.log('🔥 Inicializando canales en Firestore...');

    for (const channel of DEFAULT_CHANNELS) {
      await db.collection('channels').doc(channel.id).set({
        ...channel,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });
      console.log(`✅ Canal creado: ${channel.name}`);
    }

    console.log('✨ ¡Todos los canales fueron creados exitosamente!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error al inicializar canales:', error);
    process.exit(1);
  }
}

initializeChannels();
