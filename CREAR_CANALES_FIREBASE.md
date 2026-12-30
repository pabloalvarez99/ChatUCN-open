# 🔥 Crear Canales en Firebase - Guía Rápida

## Problema Actual
Los canales no existen en Firestore, por eso la app no funciona correctamente.

## ✅ Solución Rápida: Crear Canales Manualmente

### Opción 1: Desde Firebase Console (MÁS FÁCIL)

1. **Ve a Firebase Console**: https://console.firebase.google.com/project/chatucn/firestore/data

2. **Clic en "Iniciar colección"**
   - Nombre de colección: `channels`

3. **Crear el primer canal**:
   - ID del documento: `general`
   - Campos:
     - `name` (string): `General`
     - `description` (string): `Canal general para todos`
     - `icon` (string): `💬`
     - `category` (string): `general`
     - `isPrivate` (boolean): `false`
     - `memberCount` (number): `0`
     - `createdAt` (timestamp): `Ahora`

4. **Agregar más canales** (clic en "Agregar documento"):

#### Canal: UCN Global
- ID: `ucn-global`
- name: `UCN Global`
- description: `Noticias y anuncios oficiales`
- icon: `🌐`
- category: `general`
- isPrivate: false
- memberCount: 0
- createdAt: Ahora

#### Canal: Ingeniería
- ID: `ingenieria`
- name: `Ingeniería`
- description: `Para estudiantes de ingeniería`
- icon: `⚙️`
- category: `career`
- isPrivate: false
- memberCount: 0
- createdAt: Ahora

#### Canal: Medicina
- ID: `medicina`
- name: `Medicina`
- description: `Para estudiantes de medicina`
- icon: `⚕️`
- category: `career`
- isPrivate: false
- memberCount: 0
- createdAt: Ahora

#### Canal: Derecho
- ID: `derecho`
- name: `Derecho`
- description: `Estudiantes de derecho`
- icon: `⚖️`
- category: `career`
- isPrivate: false
- memberCount: 0
- createdAt: Ahora

#### Canal: Ayuda Académica
- ID: `ayuda`
- name: `Ayuda Académica`
- description: `Ayuda con tareas y estudios`
- icon: `📚`
- category: `topic`
- isPrivate: false
- memberCount: 0
- createdAt: Ahora

#### Canal: Deportes
- ID: `deportes`
- name: `Deportes`
- description: `Todo sobre deportes UCN`
- icon: `⚽`
- category: `topic`
- isPrivate: false
- memberCount: 0
- createdAt: Ahora

#### Canal: Videojuegos
- ID: `videojuegos`
- name: `Videojuegos`
- description: `Gamers de la UCN`
- icon: `🎮`
- category: `topic`
- isPrivate: false
- memberCount: 0
- createdAt: Ahora

---

### Opción 2: Código JavaScript en la Consola del Navegador

1. Abre la app: https://chatucn.vercel.app/chat
2. Presiona F12 → Console
3. Pega este código y presiona Enter:

```javascript
const channels = [
  { id: 'general', name: 'General', description: 'Canal general para todos', icon: '💬', category: 'general', isPrivate: false, memberCount: 0 },
  { id: 'ucn-global', name: 'UCN Global', description: 'Noticias y anuncios oficiales', icon: '🌐', category: 'general', isPrivate: false, memberCount: 0 },
  { id: 'ingenieria', name: 'Ingeniería', description: 'Para estudiantes de ingeniería', icon: '⚙️', category: 'career', isPrivate: false, memberCount: 0 },
  { id: 'medicina', name: 'Medicina', description: 'Para estudiantes de medicina', icon: '⚕️', category: 'career', isPrivate: false, memberCount: 0 },
  { id: 'derecho', name: 'Derecho', description: 'Estudiantes de derecho', icon: '⚖️', category: 'career', isPrivate: false, memberCount: 0 },
  { id: 'ayuda', name: 'Ayuda Académica', description: 'Ayuda con tareas y estudios', icon: '📚', category: 'topic', isPrivate: false, memberCount: 0 },
  { id: 'deportes', name: 'Deportes', description: 'Todo sobre deportes UCN', icon: '⚽', category: 'topic', isPrivate: false, memberCount: 0 },
  { id: 'videojuegos', name: 'Videojuegos', description: 'Gamers de la UCN', icon: '🎮', category: 'topic', isPrivate: false, memberCount: 0 },
];

// Importar Firebase (ya está cargado en la app)
const { db } = await import('/lib/firebase');
const { collection, doc, setDoc, serverTimestamp } = await import('firebase/firestore');

// Crear canales
for (const channel of channels) {
  await setDoc(doc(db, 'channels', channel.id), {
    ...channel,
    createdAt: serverTimestamp(),
  });
  console.log(`✅ Canal creado: ${channel.name}`);
}

console.log('✨ ¡Todos los canales creados!');
```

---

## ✅ Verificar que Funcionó

1. Recarga la app (F5)
2. Los canales deberían aparecer en el sidebar
3. Intenta enviar un mensaje
4. ¡Debería funcionar!

---

## 🐛 Si sigue sin funcionar

Abre la consola (F12 → Console) y envíame un screenshot de los errores.
