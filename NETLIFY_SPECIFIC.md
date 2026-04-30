# Netlify Configuration for InviteFlow

## Archivos de configuración

### netlify.toml
```toml
[build]
  command = "npx prisma generate && npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "20"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### netlify/_headers
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable
```

### netlify/_redirects
```
/api/*  /.netlify/functions/nextjs  200
/*      /index.html                 200
```

## Variables de Entorno requeridas

| Variable | Descripción |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Secret para JWT (32+ chars) |
| `NEXTAUTH_URL` | URL de la app |
| `NEXT_PUBLIC_APP_URL` | URL pública |

## Base de datos recomendada

### Neon (PostgreSQL Serverless - GRATIS)
1. https://neon.tech
2. Create project
3. Copy connection string
4. Usar como DATABASE_URL

### Supabase
1. https://supabase.com
2. Create project
3. Settings → Connection String
4. Usar como DATABASE_URL

## Deploy steps

1. Push a GitHub
2. Connect repo en Netlify
3. Add environment variables
4. Deploy!
