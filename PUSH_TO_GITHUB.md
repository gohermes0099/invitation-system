# 🚀 Push InviteFlow to GitHub

## Opción 1: Push con token (Recomendado)

```bash
cd /root/invitation-system

# Añade tu remote con token (reemplaza YOUR_TOKEN y tu-username)
git remote add origin https://github.com/tu-username/inviteflow.git

# Push
git push -u origin master
```

## Opción 2: Crear repo primero en GitHub

1. Ve a https://github.com/new
2. Nombre: `inviteflow`
3. Descripción: "Sistema de invitaciones con QR - InviteFlow"
4. No initialices el README (ya tienes código)
5. Click "Create repository"
6. Ejecuta:

```bash
cd /root/invitation-system
git remote add origin https://github.com/TU_USERNAME/inviteflow.git
git push -u origin master
```

## Configura Git (si es primera vez)

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
```

## Verificar

```bash
git remote -v
# Debe mostrar:
# origin  https://github.com/tu-username/inviteflow.git (fetch)
# origin  https://github.com/tu-username/inviteflow.git (push)
```
