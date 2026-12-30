# 🐍 Arquitectura Python Backend - ChatUCN

## 📋 Stack Completo

```
┌─────────────────────┐
│   Next.js Frontend  │ (Vercel/Netlify)
│   React + TypeScript│
└──────────┬──────────┘
           │ REST/WebSocket API
           ↓
┌─────────────────────┐
│   Python Backend    │ (Tu PC/VPS/Cloud)
│   FastAPI + SQLAlchemy│
└──────────┬──────────┘
           │
           ↓
┌─────────────────────┐
│   PostgreSQL DB     │ (Local/Docker/Cloud)
│   + Redis (Cache)   │
└─────────────────────┘
```

## 🚀 Implementación Rápida

### 1. Instalar Dependencias

```bash
# Crear entorno virtual
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Instalar librerías
pip install fastapi uvicorn sqlalchemy psycopg2-binary
pip install python-jose passlib bcrypt
pip install python-multipart aiofiles
pip install redis websockets
pip install python-dotenv pydantic
```

### 2. Estructura del Proyecto

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI app
│   ├── config.py            # Configuración
│   ├── database.py          # DB connection
│   │
│   ├── models/              # SQLAlchemy models
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── message.py
│   │   └── channel.py
│   │
│   ├── schemas/             # Pydantic schemas
│   │   ├── __init__.py
│   │   ├── user.py
│   │   └── message.py
│   │
│   ├── api/                 # Routes
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   ├── messages.py
│   │   ├── channels.py
│   │   └── users.py
│   │
│   └── services/            # Business logic
│       ├── __init__.py
│       ├── auth.py
│       └── websocket.py
│
├── alembic/                 # Migrations
├── tests/                   # Tests
├── requirements.txt
├── .env
└── docker-compose.yml
```

### 3. Código Base

#### backend/app/main.py

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.websockets import WebSocket, WebSocketDisconnect
from .database import engine, Base
from .api import auth, messages, channels, users
from .services.websocket import manager

# Crear tablas
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ChatUCN API",
    description="Backend API para ChatUCN",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://chatucn.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(messages.router, prefix="/api/messages", tags=["messages"])
app.include_router(channels.router, prefix="/api/channels", tags=["channels"])
app.include_router(users.router, prefix="/api/users", tags=["users"])

# WebSocket para mensajes en tiempo real
@app.websocket("/ws/{channel_id}")
async def websocket_endpoint(websocket: WebSocket, channel_id: str):
    await manager.connect(websocket, channel_id)
    try:
        while True:
            data = await websocket.receive_json()
            await manager.broadcast(channel_id, data)
    except WebSocketDisconnect:
        manager.disconnect(websocket, channel_id)

@app.get("/")
def read_root():
    return {"message": "ChatUCN API is running", "version": "1.0.0"}
```

#### backend/app/database.py

```python
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

load_dotenv()

SQLALCHEMY_DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://chatucn:password@localhost/chatucn"
)

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

#### backend/app/models/message.py

```python
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from ..database import Base

class Message(Base):
    __tablename__ = "messages"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String, nullable=False)
    channel_id = Column(Integer, ForeignKey("channels.id"))
    user_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    edited = Column(Boolean, default=False)

    # Relationships
    channel = relationship("Channel", back_populates="messages")
    user = relationship("User", back_populates="messages")
```

#### backend/app/models/channel.py

```python
from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from ..database import Base

class Channel(Base):
    __tablename__ = "channels"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    description = Column(String)
    icon = Column(String)
    category = Column(String)
    is_private = Column(Boolean, default=False)
    member_count = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    messages = relationship("Message", back_populates="channel")
```

#### backend/app/models/user.py

```python
from sqlalchemy import Column, Integer, String, DateTime, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from ..database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    avatar = Column(String, nullable=True)
    points = Column(Integer, default=0)
    is_online = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    messages = relationship("Message", back_populates="user")
```

#### backend/app/api/messages.py

```python
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models.message import Message
from ..schemas.message import MessageCreate, MessageResponse

router = APIRouter()

@router.get("/", response_model=List[MessageResponse])
def get_messages(
    channel_id: int,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    messages = db.query(Message)\
        .filter(Message.channel_id == channel_id)\
        .order_by(Message.created_at.desc())\
        .offset(skip)\
        .limit(limit)\
        .all()
    return messages

@router.post("/", response_model=MessageResponse)
def create_message(
    message: MessageCreate,
    db: Session = Depends(get_db)
):
    db_message = Message(**message.dict())
    db.add(db_message)
    db.commit()
    db.refresh(db_message)
    return db_message
```

### 4. Docker Compose para PostgreSQL

```yaml
# docker-compose.yml
version: '3.8'

services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_USER: chatucn
      POSTGRES_PASSWORD: password
      POSTGRES_DB: chatucn
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  backend:
    build: .
    command: uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
    ports:
      - "8000:8000"
    depends_on:
      - postgres
      - redis
    environment:
      DATABASE_URL: postgresql://chatucn:password@postgres/chatucn
      REDIS_URL: redis://redis:6379

volumes:
  postgres_data:
```

### 5. Iniciar el Backend

```bash
# Opción 1: Con Docker
docker-compose up -d

# Opción 2: Local
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# API disponible en:
# http://localhost:8000
# Docs: http://localhost:8000/docs
```

### 6. Conectar Frontend

```typescript
// lib/api.ts
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export async function getMessages(channelId: number) {
  const response = await fetch(`${API_URL}/messages?channel_id=${channelId}`);
  return response.json();
}

export async function sendMessage(channelId: number, text: string, userId: number) {
  const response = await fetch(`${API_URL}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ channel_id: channelId, text, user_id: userId })
  });
  return response.json();
}

// WebSocket para tiempo real
const ws = new WebSocket(`ws://localhost:8000/ws/${channelId}`);

ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  console.log('New message:', message);
};

ws.send(JSON.stringify({ text: 'Hello!', user_id: 1 }));
```

## 🏠 Opciones de Hosting

### Opción 1: PC Personal como Servidor ⭐ (Gratis)

**Pros**:
- Gratis
- Control total
- Datos locales

**Cons**:
- PC debe estar encendido 24/7
- Necesitas IP pública o ngrok
- Consumo eléctrico

**Setup**:
```bash
# 1. Obtener IP pública
curl ifconfig.me

# 2. Port forwarding en router (puerto 8000)

# 3. O usar ngrok
ngrok http 8000
```

### Opción 2: VPS (Digital Ocean, Linode) 💰 ($5/mes)

**Pros**:
- Uptime 99.9%
- IP fija
- Profesional

**Cons**:
- Costo mensual

### Opción 3: Railway/Render (Cloud) 🚀 (Gratis tier)

**Pros**:
- Deploy fácil
- Gratis hasta cierto punto
- Auto-scaling

## 📊 Comparación: Firebase vs Python Backend

| Feature | Firebase | Python Backend |
|---------|----------|----------------|
| **Costo** | Gratis hasta cierto límite | VPS $5/mes o gratis en PC |
| **Setup** | Rápido | Medio (más código) |
| **Control** | Limitado | Total |
| **Queries** | Limitadas | SQL completo |
| **Real-time** | Excelente | WebSockets (bueno) |
| **Escalabilidad** | Automática | Manual |
| **Data Science** | Limitado | Excelente (Python!) |
| **Backups** | Automáticos | Manuales |

## 🎯 Mi Recomendación

**Para desarrollo/aprendizaje**: Python Backend en PC
**Para producción pequeña**: Firebase (más simple)
**Para producción seria**: Python Backend en VPS

## ¿Quieres que implemente esto?

Puedo crear todo el backend Python para ti:
- ✅ FastAPI completo
- ✅ PostgreSQL models
- ✅ WebSockets
- ✅ Docker setup
- ✅ Migrar frontend de Firebase a API REST

Solo dime: **¿Quieres migrar a Python backend o prefieres arreglar Firebase primero?**

Firebase es más simple para empezar. El problema actual es solo que faltan los canales en la base de datos, es fácil de arreglar.
