# 💬 ChatUCN

Chat minimalista y elegante para estudiantes de la Universidad Católica del Norte.

**⚡ Stack**: Next.js 15 + TypeScript + Firebase + Tailwind CSS v4 + Framer Motion

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/pabloalvarez99/ChatUCN)

## ⚡ Inicio Rápido

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Firebase

#### Paso 1: Crear Proyecto Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Clic en "Agregar proyecto"
3. Nombra tu proyecto (ej: "ChatUCN")
4. Acepta los términos y crea el proyecto

#### Paso 2: Habilitar Google Authentication

1. En el menú lateral, ve a **Build** → **Authentication**
2. Clic en "Get Started"
3. En la pestaña **Sign-in method**, habilita **Google**
4. Configura el nombre público del proyecto y el correo de soporte
5. Guarda

#### Paso 3: Crear Firestore Database

1. En el menú lateral, ve a **Build** → **Firestore Database**
2. Clic en "Crear base de datos"
3. Selecciona "Iniciar en modo de **producción**"
4. Elige una ubicación (preferentemente us-east1)
5. Clic en "Habilitar"

#### Paso 4: Configurar Reglas de Firestore

1. En Firestore Database, ve a la pestaña **Reglas**
2. **Copia EXACTAMENTE** las reglas del archivo `firestore.rules` de este proyecto
3. Clic en "Publicar"

**O usa estas reglas básicas para empezar:**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow create: if request.auth.uid == userId;
      allow update: if request.auth.uid == userId;
    }

    match /messages/{messageId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null &&
        request.resource.data.text.size() > 0 &&
        request.resource.data.text.size() <= 500;
    }

    match /channels/{channelId} {
      allow read: if request.auth != null;
    }
  }
}
```

#### Paso 5: Obtener Credenciales

1. En el menú lateral, ve a **Project Settings** (⚙️ icono de engranaje)
2. Baja hasta "Your apps"
3. Clic en el icono **</>** (Web)
4. Registra una app web con el nombre "ChatUCN"
5. **Copia las credenciales** que aparecen

### 3. Configurar Variables de Entorno

1. Crea un archivo `.env.local` en la raíz del proyecto
2. Copia las credenciales de Firebase:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu-proyecto
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 4. Iniciar Servidor de Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## ✨ Características

### Diseño y UX
- 🎨 Diseño minimalista y elegante
- 🌓 Tema oscuro/claro con transiciones suaves
- 📱 Completamente responsive
- ⚡ Animaciones sutiles con Framer Motion
- 🎯 Tipografía limpia y espaciado generoso

### Chat
- 💬 Sistema de canales por categorías (General, Carreras, Campus, Temas)
- 📝 Mensajes en tiempo real con Firebase
- 😊 Selector de emojis integrado
- 👤 Avatares personalizados con iniciales
- ⏰ Timestamps relativos ("Hace 5m")
- ✏️ Indicador de usuarios escribiendo
- 💬 Burbujas de mensajes diferenciadas

### Usuario
- 🔐 Autenticación segura con Google (solo @alumnos.ucn.cl)
- 👤 Perfiles de usuario con roles
- 🏆 Sistema de puntos y gamificación
- 🎖️ Badges y logros
- 🟢 Estado online/offline
- 📊 Estadísticas de usuario

### Sistema
- 🔒 Reglas de seguridad Firestore completas
- 📦 Arquitectura modular con TypeScript
- 🗃️ Estado global con Zustand
- 🎨 Sistema de temas con CSS Variables
- 🔔 Notificaciones con React Hot Toast

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 15 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS v4
- **Backend**: Firebase (Authentication + Firestore)
- **Estado**: Zustand
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **Formularios**: React Hook Form + Zod
- **Notificaciones**: React Hot Toast
- **Deploy**: Vercel

## 📁 Estructura del Proyecto

```
ChatUCN/
├── app/                    # App Router de Next.js
│   ├── chat/              # Página principal del chat
│   ├── setup/             # Configuración inicial de usuario
│   └── page.tsx           # Página de login
├── components/            # Componentes reutilizables
│   ├── ui/               # Componentes UI base
│   ├── EmojiPicker.tsx
│   ├── MessageBubble.tsx
│   ├── PointsBadge.tsx
│   ├── ThemeToggle.tsx
│   ├── TypingIndicator.tsx
│   └── UserAvatar.tsx
├── contexts/             # Context providers
│   └── ThemeContext.tsx
├── lib/                  # Lógica de negocio
│   ├── stores/          # Zustand stores
│   ├── channels.ts      # Lógica de canales
│   ├── constants.ts     # Constantes de la app
│   ├── firebase.ts      # Configuración Firebase
│   ├── types.ts         # Tipos TypeScript
│   └── utils.ts         # Utilidades
└── firestore.rules      # Reglas de seguridad

## 🚀 Deploy en Vercel

### Opción 1: Deploy desde GitHub

1. Sube tu proyecto a GitHub
2. Ve a [Vercel](https://vercel.com)
3. Importa tu repositorio
4. Agrega las variables de entorno
5. Deploy automático

### Opción 2: CLI

```bash
npm i -g vercel
vercel
```

Agrega las variables de entorno en el dashboard de Vercel.

### Paso Final: Actualizar Firebase

En Firebase Console → Authentication → Settings → Authorized domains, añade tu dominio de Vercel.

## ✨ Features Implementadas

- ✅ **Autenticación segura** con Google (solo @alumnos.ucn.cl)
- ✅ **Chat en tiempo real** con Firebase Firestore
- ✅ **Canales organizados** por categorías (General, Carreras, Temas)
- ✅ **Tema oscuro/claro** con transiciones suaves
- ✅ **Diseño responsive** perfecto en móvil y desktop
- ✅ **Animaciones fluidas** con Framer Motion
- ✅ **Sistema de puntos** y gamificación
- ✅ **Avatares personalizados** con iniciales
- ✅ **Selector de emojis** integrado
- ✅ **Envío con Enter** y notificaciones
- ✅ **Mensajes persistentes** en la nube
- ✅ **TypeScript** completo para type safety

## 🎯 Próximas Features

- [ ] Sistema de amigos y mensajes directos
- [ ] Compartir archivos y recursos académicos
- [ ] Calendario de eventos universitarios
- [ ] Panel de administración y moderación
- [ ] Notificaciones push
- [ ] Búsqueda de mensajes
- [ ] Menciones de usuarios (@username)
- [ ] Rankings y leaderboards
- [ ] Sistema de grupos privados
- [ ] Analytics dashboard

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor, abre un issue primero para discutir los cambios que te gustaría hacer.

---

Hecho con ❤️ para la comunidad UCN

## Licencia

MIT. Ver [LICENSE](LICENSE).
