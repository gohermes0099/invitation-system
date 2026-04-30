# 🎫 InviteFlow — Sistema de Invitaciones con QR

## 1. Concepto & Visión

**InviteFlow** es una plataforma SaaS para crear invitaciones digitales elegantes con códigos QR de acceso. Diseñada para bodas, quinceaños, eventos corporativos y fiestas privadas. El usuario crea su evento, personaliza la invitación, genera links únicos por invitado, y el día del evento escanea QR para confirmar asistencia.

**Dolor que resuelve:** Olvídense de las hojas de Excel, los mensajes de confirmación por WhatsApp, y los "confirmé asistencia" perdidos. Todo centralizado, elegante y profesional.

**Propuesta de valor:** No es solo una invitación, es una experiencia — diseño premium, gestión completa, y check-in instantáneo.

---

## 2. Design Language

### Aesthetic Direction
**"Elegante + Minimalista"** — Inspirado en婚礼 (weddings) premium y plataformas como Carta y Paperless Post. Tipografía sofisticada, espacios amplios, animaciones sutiles.

### Color Palette
```
Primary:      #1E293B  (Slate 800 - texto principal)
Secondary:    #64748B  (Slate 500 - texto secundario)
Accent:       #8B5CF6  (Violet 500 - CTAs, highlights)
Accent Light: #A78BFA  (Violet 400 - hover states)
Success:      #10B981  (Emerald 500 - confirmaciones)
Warning:      #F59E0B  (Amber 500 - alertas)
Error:        #EF4444  (Red 500 - errores)
Background:   #FAFBFC  (Gris muy claro)
Surface:      #FFFFFF  (Blanco para cards)
Dark BG:      #0F172A  (Slate 900 - admin dark mode)
```

### Typography
```css
--font-display: 'Playfair Display', Georgia, serif;  /* Títulos elegantes */
--font-body:    'Inter', -apple-system, sans-serif;   /* Cuerpo legible */
--font-mono:    'JetBrains Mono', monospace;          /* Códigos/QR */
```

### Spatial System
- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px
- Border radius: 8px (cards), 12px (modals), 9999px (pills)
- Shadows: `0 1px 3px rgba(0,0,0,0.1)` (subtle), `0 10px 40px rgba(0,0,0,0.15)` (elevated)

### Motion Philosophy
- **Entrances:** fade-in + translateY(8px), 300ms ease-out, staggered 50ms
- **Hover:** scale(1.02) + shadow elevation, 150ms
- **Page transitions:** opacity crossfade, 200ms
- **QR Scanner:** pulse animation en el viewfinder
- **Success states:** confetti burst + checkmark scale-in

### Visual Assets
- **Icons:** Lucide React (línea fina, consistente)
- **Ilustraciones:** Gradientes abstractos geométricos para hero
- **QR Style:** Esquinas redondeadas, logo central opcional, color accent

---

## 3. Layout & Structure

### Arquitectura de Páginas

```
/ (Landing)
├── /login
├── /register
├── /dashboard          (mis invitaciones)
├── /events/new         (crear invitación)
├── /events/[id]        (editar invitación)
├── /events/[id]/admin  (panel escaneo QR) ← Dark mode
├── /e/[slug]           (página pública invitación)
└── /verify/[token]    (verificar asistencia QR)
```

### Landing Page Structure
1. **Hero** — Headline poderoso + CTA + preview/mockup animado
2. **Features** — 3 cards: "Crea en minutos", "Diseño Premium", "Check-in Instantáneo"
3. **Templates Preview** — Galería de diseños de invitación
4. **Pricing** — 3 tiers: Free (5 invitados), Pro ($9.99/mes - 100 invitados), Enterprise ($29.99/mes - invitados ilimitados)
5. **FAQ** — 5 preguntas comunes
6. **CTA Final** — "Empieza gratis ahora"
7. **Footer** — Links, legal, social

### Dashboard Structure
- Header con logo + user menu
- Stats cards: eventos activos, total invitados, confirmados
- Grid de eventos con cards ricas
- FAB (Floating Action Button) para crear nuevo evento

### Invitación Pública (pagina web del evento)
- Portada full-screen con imagen/gradiente
- Nombre del evento + fecha/hora destacada
- Detalles: lugar, dress code, programa
- Mapa embebido (OpenStreetMap)
- RSVP form (confirmar asistencia)
- Countdown timer hasta el evento

### Admin Panel (Escaneo QR)
- UI dark mode para ambiente nocturno event
- Cámara viewfinder centrada
- Sonido de beep en scan exitoso
- Lista de últimos escaneados (scrollable)
- Stats: confirmados / total
- Botón "cerrar registro"

---

## 4. Features & Interactions

### Autenticación
- Email + password (bcrypt)
- JWT en httpOnly cookie
- OAuth futuro: Google, Apple

### Gestión de Eventos
- **Crear:** título, fecha, hora, lugar, descripción, diseño (template)
- **Templates:** 6 diseños predefinidos (Classic, Modern, Floral, Minimal, Bold, Elegant)
- **Personalización:** colores, tipografía, imagen de portada
- **Campos personalizados:** añadir preguntas al RSVP (ej: "Traes acompañante?")
- **Estado:** Draft → Published → Completed

### Gestión de Invitados
- **Añadir:** nombre, email, teléfono (opcional)
- **Generar QR:** código único por invitado (UUID v4)
- **Link personal:** `/e/[slug]?guest=[token]`
- **Enviar invitación:** email con link (simulado en v1, SendGrid futuro)
- **Tracking:** enviado, visto, RSVP confirmado
- **Bulk import:** CSV upload

### Check-in (Día del Evento)
- Abrir panel admin: `/events/[id]/admin`
- Escanear QR con cámara del dispositivo
- Validar: muestra nombre + foto si disponible
- Feedback visual: verde (válido), rojo (ya usado/inválido)
- Sonido: beep confirmación
- Offline mode: guarda scans, sincroniza después
- Marcar manualmente: buscar por nombre

### RSVP Pública
- Invitado abre link único
- Ve detalles del evento
- Completa form: nombre, # asistentes, alergias/restricciones
- Confirma → estado actualizado en dashboard

### Notificaciones (Futuro)
- Email confirmación RSVP
- Recordatorio 3 días antes
- Email post-evento con fotos

---

## 5. Component Inventory

### Button
- **Variants:** primary (violet), secondary (outline), ghost, danger
- **Sizes:** sm (32px), md (40px), lg (48px)
- **States:** default, hover (scale 1.02), active (scale 0.98), disabled (opacity 0.5), loading (spinner)

### Input
- Height: 44px, border-radius 8px
- States: default, focus (ring violet), error (ring red), disabled
- Helper text debajo, error message en rojo

### Card
- White bg, shadow subtle, radius 12px
- Hover: shadow elevated + translateY(-2px)
- Variants: event-card (imagen + info), guest-row (compact), stat-card (icon + número)

### Modal
- Overlay oscuro (opacity 0.5), blur backdrop
- Centrado, max-width 500px, radius 16px
- Animación: scale 0.95 → 1 + fade

### QR Generator
- Canvas/node-qrcode para generar PNG
- Tamaño: 300x300px, margin 2
- Logo centrado opcional (futuro)
- Download button + copy link

### QR Scanner
- HTML5-qrcode library
- Viewfinder con esquinas redondeadas animadas
- Flash toggle, camera switch
- Result overlay: full-screen flash color + nombre

### Navigation
- Desktop: header fixed, blur backdrop
- Mobile: hamburger → drawer from right
- Active state: underline accent

### Toast Notifications
- Bottom-right stack
- Auto-dismiss 4s
- Variants: success (green), error (red), info (blue)

---

## 6. Technical Approach

### Stack
```
Frontend:    Next.js 14 (App Router) + React 18
Styling:    Tailwind CSS 3.4
Database:   PostgreSQL (Coolify)
ORM:        Prisma
Auth:       NextAuth.js v5 (JWT)
QR Gen:     qrcode (npm)
QR Scan:    html5-qrcode
Email:      Resend (futuro)
Deploy:     Coolify (Docker)
```

### Data Model

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String   // bcrypt hash
  name      String?
  plan      String   @default("free") // free, pro, enterprise
  events    Event[]
  createdAt DateTime @default(now())
}

model Event {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  title       String
  slug        String   @unique
  description String?
  date        DateTime
  time        String
  location    String
  mapUrl      String?
  template    String   @default("classic")
  coverImage  String?
  customColors String?
  status      String   @default("draft") // draft, published, completed
  guests      Guest[]
  createdAt   DateTime @default(now())
}

model Guest {
  id        String   @id @default(cuid())
  eventId   String
  event     Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)
  name      String
  email     String?
  phone     String?
  token     String   @unique @default(cuid()) // QR code identifier
  status    String   @default("pending") // pending, invited, confirmed, checked_in
  rsvpData  Json?    // respuestas personalizadas
  checkedInAt DateTime?
  createdAt DateTime @default(now())
}
```

### API Endpoints

```
POST   /api/auth/register     - Registro usuario
POST   /api/auth/login        - Login
POST   /api/auth/logout       - Logout
GET    /api/auth/me           - Usuario actual

GET    /api/events            - Lista eventos usuario
POST   /api/events            - Crear evento
GET    /api/events/[id]       - Detalle evento
PUT    /api/events/[id]       - Actualizar evento
DELETE /api/events/[id]       - Eliminar evento

GET    /api/events/[id]/guests      - Lista invitados
POST   /api/events/[id]/guests      - Añadir invitado
POST   /api/events/[id]/guests/bulk - Importar CSV
DELETE /api/events/[id]/guests/[gid] - Eliminar invitado
POST   /api/events/[id]/guests/[gid]/send - Enviar invitación

POST   /api/events/[id]/checkin    - Escanear QR (check-in)
GET    /api/events/[id]/stats       - Stats del evento

GET    /api/e/[slug]          - Página pública evento
POST   /api/e/[slug]/rsvp     - Confirmar asistencia
GET    /api/verify/[token]    - Verificar token QR
```

### Authentication Flow
1. Register/Login → bcrypt password → JWT token
2. JWT stored in httpOnly cookie (SameSite=Strict)
3. Middleware protects /dashboard, /events/*
4. Public routes: /e/[slug], /verify/[token]

### QR Token Flow
1. Crear guest → generar UUID token
2. Token = identificación en QR
3. QR encode: `{baseUrl}/verify/{token}`
4. Admin scan → POST /api/events/[id]/checkin → valida token + marca checked_in

---

## 7. Monetización

### Planes

| Feature              | Free       | Pro ($9.99/mes) | Enterprise ($29.99/mes) |
|---------------------|------------|-----------------|-------------------------|
| Eventos activos     | 3          | 20              | Ilimitados              |
| Invitados por evento| 5          | 100             | Ilimitados              |
| Templates           | 2          | 6               | 6 + custom              |
| Diseño personalizado| ❌         | ✅              | ✅                      |
| Bulk import         | ❌         | ✅              | ✅                      |
| Analytics           | ❌         | ✅              | ✅                      |
| Priority support    | ❌         | ❌              | ✅                      |

### Futuras Monetizaciones
- Dominio custom para invitación (event.com/mi-boda)
- Carpeta digital de fotos post-evento
- Gift registry
- Integración RSVP con Google Calendar

---

## 8. Infrastructure (Coolify)

### Docker Setup
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Variables
```
DATABASE_URL=postgresql://user:pass@host:5432/inviteflow
NEXTAUTH_SECRET=xxx
NEXTAUTH_URL=http://localhost
```

### Coolify Commands
```bash
# Build y deploy automático desde GitHub
# Puerto: 3000
# Health check: /api/health
```

---

## 9. Product Hunt Ready

### Pitch
**InviteFlow** — La forma más elegante de invitar y recibir confirmaciones. Crea invitaciones stunning en minutos, genera QR únicos por invitado, y check-in instantáneo el día del evento.

### 180 chars
"Olvídate del caos de confirmaciones. InviteFlow te da invitaciones gorgeous + QR de acceso + check-in instantáneo. Para bodas, quinceaños y eventos que importan."

### Screenshots para Pitch
1. Landing con mockup de invitación
2. Dashboard con eventos
3. Preview de invitación pública
4. Admin panel con QR scanner

---

*Document v1.0 — Sistema completo de invitaciones QR*
