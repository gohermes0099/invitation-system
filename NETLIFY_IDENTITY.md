# Netlify Identity (Opcional - para Auth)

Si quieres usar Netlify Identity en lugar de tu propio auth:

## 1. Habilitar Identity

Netlify Dashboard → Site settings → Identity → Enable Identity

## 2. Configurar Registration

- Allow new users: true (o invite-only)
- External providers: GitHub, Google (opcional)

## 3. Añadir widget (opcional)

```tsx
// En tu app
import NetlifyIdentityWidget from 'netlify-identity-widget'

// Inicializar
NetlifyIdentityWidget.init()

// Usar en componentes
NetlifyIdentityWidget.open()
```

## 4. Variables de entorno adicionales

```
NETLY_IDENTITY_INSTANCE_URL=https://tu-sitio.netlify.app
```

## Nota

El sistema actual usa NextAuth.js con credentials provider (email + password).
Netlify Identity es opcional si prefieres OAuth social login.
