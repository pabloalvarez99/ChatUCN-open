# 🔥 Configuración Firebase - PASO CRÍTICO

## ⚠️ IMPORTANTE: Los mensajes NO se guardarán sin este paso

Para que los mensajes se guarden en la nube y persistan para siempre, **DEBES** configurar las reglas de seguridad en Firebase Console.

---

## 📝 Paso 1: Ir a Firebase Console

1. Ve a: https://console.firebase.google.com/project/chatucn/firestore
2. Inicia sesión con tu cuenta de Google
3. Verás tu proyecto "chatucn"

---

## 📝 Paso 2: Ir a Firestore Database

1. En el menú lateral izquierdo, busca **"Build"** → **"Firestore Database"**
2. Si NO has creado la base de datos todavía:
   - Clic en **"Crear base de datos"**
   - Selecciona **"Iniciar en modo de producción"**
   - Ubicación: `us-east1` (o la más cercana)
   - Clic en **"Habilitar"**
   - Espera 30-60 segundos

---

## 📝 Paso 3: Configurar Reglas (EL MÁS IMPORTANTE)

1. En Firestore Database, ve a la pestaña **"Reglas"** (Rules)
2. **BORRA TODO** lo que está ahí
3. **COPIA Y PEGA** exactamente esto:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Función para verificar autenticación
    function isAuthenticated() {
      return request.auth != null;
    }

    // Usuarios - pueden leer todos, pero solo modificar el propio
    match /users/{userId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated() && request.auth.uid == userId;
      allow update: if isAuthenticated() && request.auth.uid == userId;
    }

    // Mensajes - todos los autenticados pueden leer y crear
    match /messages/{messageId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated() &&
        request.resource.data.text is string &&
        request.resource.data.text.size() > 0 &&
        request.resource.data.text.size() <= 500 &&
        request.resource.data.userId == request.auth.uid;
      allow update: if isAuthenticated() &&
        request.auth.uid == resource.data.userId;
      allow delete: if isAuthenticated() &&
        request.auth.uid == resource.data.userId;
    }

    // Canales - todos pueden leer
    match /channels/{channelId} {
      allow read: if isAuthenticated();
    }
  }
}
```

4. Clic en **"Publicar"** (botón azul arriba a la derecha)
5. Espera la confirmación: "Reglas publicadas correctamente"

---

## 📝 Paso 4: Habilitar Google Authentication

1. En el menú lateral, ve a **"Build"** → **"Authentication"**
2. Si no está activado, clic en **"Get started"**
3. En la pestaña **"Sign-in method"**:
   - Busca **"Google"** en la lista
   - Clic en "Google"
   - Activa el switch ✅
   - Nombre público: `ChatUCN`
   - Correo de soporte: Tu correo
   - Clic en **"Guardar"**

---

## 📝 Paso 5: Verificar Variables de Entorno

1. Verifica que el archivo `.env.local` existe en la raíz del proyecto
2. Debe contener:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu-proyecto
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=tu_app_id
```

---

## 📝 Paso 6: Reiniciar el Servidor

1. En la terminal, presiona **Ctrl+C** para detener el servidor
2. Ejecuta de nuevo:
```bash
npm run dev
```

3. Abre http://localhost:3000

---

## ✅ Verificar que Funciona

1. Inicia sesión con Google
2. Escribe un mensaje y presiona **Enter** o clic en el botón de enviar
3. Deberías ver:
   - ✅ Notificación verde: "Mensaje enviado"
   - ✅ El mensaje aparece en el chat
   - ✅ Si recargas la página (F5), el mensaje sigue ahí

4. **PRUEBA FINAL**: Abre el chat en otra pestaña o navegador:
   - ✅ Los mensajes deben aparecer en tiempo real
   - ✅ Los mensajes deben persistir

---

## ❌ Si los mensajes NO se guardan

### Error: "Error al enviar mensaje. Verifica que Firebase esté configurado correctamente"

**Solución**:
1. Ve a Firebase Console → Firestore Database → Reglas
2. Verifica que las reglas estén EXACTAMENTE como en el Paso 3
3. Clic en "Publicar" de nuevo
4. Espera 10-30 segundos
5. Recarga la página del chat (F5)

### Error: "Missing or insufficient permissions"

**Solución**:
1. Las reglas de Firestore están mal configuradas
2. Repite el Paso 3 COMPLETO
3. Asegúrate de hacer clic en "Publicar"

### Los mensajes aparecen pero desaparecen al recargar

**Solución**:
1. Firebase NO está guardando los mensajes
2. Revisa la consola del navegador (F12)
3. Si ves errores de Firestore, las reglas están mal
4. Repite el Paso 3

---

## 🎯 Verificar en Firebase Console

Para ver los mensajes guardados:

1. Ve a Firebase Console → Firestore Database → Datos
2. Busca la colección "messages"
3. Deberías ver tus mensajes ahí
4. Cada mensaje tiene: text, userId, username, channelId, createdAt

---

## 📱 Funcionalidades Disponibles

Una vez configurado correctamente:

✅ Enviar mensajes con Enter
✅ Mensajes en tiempo real
✅ Persistencia permanente en la nube
✅ Selector de emojis
✅ Canales organizados
✅ Avatar personalizado
✅ Sistema de puntos
✅ Tema oscuro/claro
✅ Responsive design

---

¿Problemas? Revisa el archivo SETUP.md para más detalles.
