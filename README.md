# 🎫 InviteFlow — Sistema de Invitaciones con QR

Plataforma SaaS para crear invitaciones digitales elegantes con códigos QR de acceso. Diseñada para bodas, quinceaños, eventos corporativos y fiestas privadas.

## ✨ Características

- 📱 **Invitaciones responsive** — Diseños optimizados para móvil y desktop
- 🔗 **QR único por invitado** — Códigos QR individuales para tracking
- 📊 **Dashboard en tiempo real** — Stats de confirmados y check-ins
- 📷 **Escaneo QR** — Scanner con cámara del dispositivo
- ✍️ **RSVP público** — Invitados confirman asistencia online
- 🎨 **6 plantillas** — Diseños profesionales para cada estilo
- 💳 **Monetización lista** — Planes Free, Pro y Enterprise

## 🚀 Quick Start

### Desarrollo local

```bash
# Clonar repositorio
git clone <tu-repo>
cd invitation-system

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tu DATABASE_URL

# Generar Prisma client y crear tablas
npx prisma generate
npx prisma db push

# Iniciar servidor
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

### Docker (Coolify)

```bash
# Desplegar con Docker Compose
./deploy.sh
```

## 🏗️ Arquitectura

```
Frontend:    Next.js 14 (App Router)
Database:    PostgreSQL
ORM:         Prisma
Auth:        NextAuth.js v5 (JWT)
QR Gen:      qrcode
QR Scan:     html5-qrcode
Styling:     Tailwind CSS
Deploy:      Docker + Coolify
```

## 📁 Estructura

```
src/
├── app/              # Next.js App Router
│   ├── api/          # API routes
│   ├── dashboard/    # User dashboard
│   ├── events/       # Event management
│   ├── e/[slug]/     # Public invitation pages
│   └── verify/       # QR verification
├── components/       # React components
└── lib/             # Utilities, auth, prisma
```

## 🔐 Environment Variables

```env
DATABASE_URL="postgresql://user:pass@host:5432/inviteflow"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 💰 Planes

| Feature | Free | Pro | Enterprise |
|---------|------|-----|------------|
| Eventos | 3 | 20 | Ilimitados |
| Invitados | 5 | 100 | Ilimitados |
| Templates | 2 | 6 | 6 + custom |

## 📦 API Endpoints

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/events
POST   /api/events
GET    /api/events/[id]
PUT    /api/events/[id]
DELETE /api/events/[id]
GET    /api/events/[id]/guests
POST   /api/events/[id]/guests
POST   /api/events/[id]/checkin
GET    /api/e/[slug]
POST   /api/e/[slug]/rsvp
GET    /api/verify/[token]
```

## 🚀 Desplegar en Coolify

1. Conecta tu repositorio GitHub a Coolify
2. Crea una nueva aplicación
3. Agrega los environment variables
4. Deploy!

## 📝 Licencia

MIT © 2025 InviteFlow
