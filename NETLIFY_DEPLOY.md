# ☁️ Desplegar en Netlify

## Opción 1: GitHub Integration (Recomendado)

### 1. Sube el código a GitHub

```bash
cd /root/invitation-system
git remote add origin https://github.com/TU_USERNAME/inviteflow.git
git push -u origin master
```

### 2. Conecta a Netlify

1. Ve a [app.netlify.com](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Selecciona **GitHub** como source
4. Autoriza Netlify en GitHub
5. Selecciona el repositorio `inviteflow`
6. Configura:
   - **Build command:** `npm install && npx prisma generate && npm run build`
   - **Publish directory:** `.next`
   - **Node version:** `20`

### 3. Configura Variables de Entorno

En Netlify → Site settings → Environment variables:

| Key | Value |
|-----|-------|
| `DATABASE_URL` | `postgresql://user:password@host:5432/inviteflow` |
| `NEXTAUTH_SECRET` | `genera-un-secret-largo-32-chars` |
| `NEXTAUTH_URL` | `https://tu-sitio.netlify.app` |
| `NEXT_PUBLIC_APP_URL` | `https://tu-sitio.netlify.app` |

### 4. Despliega

Click **"Deploy site"**

---

## Opción 2: Netlify CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd /root/invitation-system
netlify deploy --prod
```

---

## ⚠️ Importante: Base de Datos

Netlify **no provee PostgreSQL**. Opciones:

### Opción A: Neon (PostgreSQL serverless gratis)
1. Ve a [neon.tech](https://neon.tech)
2. Crea cuenta gratis
3. Copia la connection string
4. Úsala como `DATABASE_URL`

### Opción B: Supabase
1. Ve a [supabase.com](https://supabase.com)
2. Crea proyecto gratis
3. Connection string en Settings → Connection String

### Opción C: Railway
1. Ve a [railway.app](https://railway.app)
2. New Project → PostgreSQL

---

## 🌐 Dominio Custom

1. Netlify → Domain management → Add custom domain
2. Configura DNS según las instrucciones
3. SSL se habilita automáticamente

---

## 🚀 Commands útiles

```bash
netlify deploy          # Deploy preview
netlify deploy --prod   # Deploy producción
netlify open            # Abrir dashboard
netlify functions:list  # Ver serverless functions
netlify env:list        # Ver variables de entorno
```

---

## 📝 Notas

- El build puede tardar 2-3 minutos
- Los logs de build están en Netlify dashboard
- Si falla, revisa los logs de Functions para errores de API
