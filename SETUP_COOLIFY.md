# ☁️ Desplegar en Coolify

## Prerrequisitos

- Coolify instalado (self-hosted o cloud)
- PostgreSQL disponible (o usa el de Coolify)

## Pasos

### 1. Conectar GitHub a Coolify

1. Ve a Coolify → Settings → Sources
2. Añade GitHub y autentica

### 2. Crear Aplicación

1. Coolify → New Application
2. Selecciona: `https://github.com/TU_USERNAME/inviteflow`
3. Branch: `master`

### 3. Configurar Variables

Añade estos environment variables:

```
DATABASE_URL=postgresql://user:password@host:5432/inviteflow
NEXTAUTH_SECRET=genera-un-secret-largo-con-openssl-rand-base64-32
NEXTAUTH_URL=https://tu-dominio.com
NEXT_PUBLIC_APP_URL=https://tu-dominio.com
```

### 4. Configurar Build

- Build Command: `npm ci && npx prisma generate && npm run build`
- Port: `3000`
- Startup Command: `npm run start`

### 5. Base de Datos

Si Coolify tiene PostgreSQL:
1. Crea una nueva base de datos `inviteflow`
2. Copia la URL de conexión
3. Añádela como `DATABASE_URL`

### 6. Desplegar

Click "Deploy" y espera a que termine.

---

## Docker Compose (Alternativa manual)

```bash
# En tu servidor
git clone https://github.com/TU_USERNAME/inviteflow.git
cd inviteflow
cp .env.example .env
# Editar .env con tus credenciales
./deploy.sh
```

---

## Dominio Custom

1. Configura DNS para que tu dominio apunte a Coolify
2. Coolify → Application → Domains → Añade tu dominio
3. SSL se genera automáticamente con Let's Encrypt
