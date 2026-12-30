# 🚀 Guía de Configuración Firebase - ChatUCN

## ¿Por qué veo errores en la consola?

Si ves errores como:
```
FirebaseError: Missing or insufficient permissions
```

Significa que **Firebase no está configurado correctamente**. No te preocupes, es normal y la app sigue funcionando en modo local con canales por defecto.

Para activar todas las funcionalidades (mensajes en tiempo real, persistencia, etc.), sigue esta guía:

---

## 📋 Configuración Paso a Paso

### PASO 1: Crear Proyecto Firebase (5 minutos)

1. **Ve a Firebase Console**: https://console.firebase.google.com/
2. **Clic en "Agregar proyecto"** (o "Add project")
3. **Nombre**: `ChatUCN` (o el nombre que prefieras)
4. **Google Analytics**: Puedes desactivarlo para ir más rápido
5. **Clic en "Crear proyecto"**
6. Espera a que termine de crear (30-60 segundos)

---

### PASO 2: Habilitar Google Authentication (2 minutos)

1. En el menú lateral izquierdo, busca **"Build"** → **"Authentication"**
2. Clic en **"Get started"** (botón azul)
3. En la pestaña **"Sign-in method"**:
   - Busca **"Google"** en la lista
   - Clic en "Google"
   - Activa el switch ✅
   - Nombre público del proyecto: `ChatUCN`
   - Correo de asistencia: Tu correo
   - Clic en **"Guardar"**

---

### PASO 3: Crear Firestore Database (3 minutos)

1. En el menú lateral, ve a **"Build"** → **"Firestore Database"**
2. Clic en **"Crear base de datos"**
3. **Ubicación**: Selecciona `us-east1` (o la más cercana a Chile)
4. **Modo de seguridad**: Selecciona **"Iniciar en modo de producción"** ✅
5. Clic en **"Habilitar"**
6. Espera 30-60 segundos

---

### PASO 4: Configurar Reglas de Seguridad (2 minutos)

**⚠️ MUY IMPORTANTE - Sin esto no funcionará**

1. En Firestore Database, ve a la pestaña **"Reglas"** (Rules)
2. **BORRA TODO** lo que está ahí
3. **COPIA Y PEGA** exactamente esto:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Regla temporal para desarrollo - CAMBIA ESTO EN PRODUCCIÓN
    match /{document=**} {
      allow read, write: if request.auth != null;
    }

    // Para producción, usa las reglas del archivo firestore.rules
  }
}
```

4. Clic en **"Publicar"** (botón azul arriba)

**Nota**: Estas son reglas básicas. Para producción, usa las reglas completas del archivo `firestore.rules` del proyecto.

---

### PASO 5: Obtener Credenciales (3 minutos)

1. Clic en el **icono de engranaje** ⚙️ (arriba izquierda)
2. **"Configuración del proyecto"** (Project settings)
3. Baja hasta la sección **"Tus apps"** (Your apps)
4. Clic en el icono **`</>`** (Web)
5. **Sobrenombre de la app**: `ChatUCN`
6. **NO** marques "Firebase Hosting"
7. Clic en **"Registrar app"**
8. Verás un código como este:

```javascript
const firebaseConfig = {
  apiKey: "tu_api_key",
  authDomain: "chatucn-xxxxx.firebaseapp.com",
  projectId: "chatucn-xxxxx",
  storageBucket: "chatucn-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:xxxxxxxxxxxxx"
};
```

**COPIA ESTOS VALORES** ✅

---

### PASO 6: Configurar Variables de Entorno (2 minutos)

1. En VS Code, abre el proyecto ChatUCN
2. Crea un archivo llamado `.env.local` en la **raíz** del proyecto
3. Copia y pega esto, reemplazando con TUS valores:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=chatucn-xxxxx.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=chatucn-xxxxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=chatucn-xxxxx.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:xxxxxxxxxxxxx
```

4. **Guarda el archivo** (Ctrl+S o Cmd+S)

---

### PASO 7: Reiniciar el Servidor (1 minuto)

1. En la terminal, presiona **Ctrl+C** para detener el servidor
2. Ejecuta de nuevo:
```bash
npm run dev
```

3. Abre http://localhost:3000

---

## ✅ Verificar que Funciona

Si todo está bien configurado:

1. ✅ NO verás errores en la consola del navegador
2. ✅ Podrás iniciar sesión con Google
3. ✅ Los mensajes se guardarán en Firestore
4. ✅ Verás mensajes en tiempo real
5. ✅ Los canales se cargarán desde Firestore

---

## ❌ Problemas Comunes

### Error: "Missing or insufficient permissions"
**Solución**: Revisa que copiaste bien las reglas en el PASO 4

### Error al iniciar sesión con Google
**Solución**:
1. Ve a Firebase → Authentication → Settings → Authorized domains
2. Verifica que `localhost` esté en la lista
3. Si usas un puerto diferente, agrégalo

### Los mensajes no se guardan
**Solución**:
1. Verifica que el archivo `.env.local` existe
2. Verifica que NO tiene errores de tipeo
3. Reinicia el servidor (`Ctrl+C` y `npm run dev`)

### "Firebase: Error (auth/popup-blocked)"
**Solución**: Permite pop-ups en tu navegador para localhost

---

## 🎯 Siguiente Paso: Deploy en Vercel

Cuando estés listo para publicar la app:

1. Sube el proyecto a GitHub
2. Ve a https://vercel.com
3. Importa el repositorio
4. Agrega las mismas variables de entorno
5. Deploy automático

**No olvides**:
- Firebase → Authentication → Settings → Authorized domains
- Agregar tu dominio de Vercel (ej: `chatucn.vercel.app`)

---

## 📚 Más Ayuda

- [Documentación Firebase](https://firebase.google.com/docs)
- [Documentación Next.js](https://nextjs.org/docs)
- [GitHub del Proyecto](https://github.com/pabloalvarez99/ChatUCN)

---

¿Problemas? Abre un issue en GitHub 💬
