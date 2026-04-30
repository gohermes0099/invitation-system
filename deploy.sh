#!/bin/bash
set -e

echo "🚀 Desplegando InviteFlow..."

# Verificar que existe Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker no está instalado"
    exit 1
fi

# Verificar docker-compose
if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose no está instalado"
    exit 1
fi

# Verificar .env
if [ ! -f .env ]; then
    echo "⚠️  Creando archivo .env desde .env.example..."
    cp .env.example .env
    echo "⚠️  EDITAR .env con tus credenciales antes de continuar"
fi

# Build y start
echo "📦 Construyendo contenedores..."
docker-compose build

echo "▶️  Iniciando servicios..."
docker-compose up -d

# Esperar a PostgreSQL
echo "⏳ Esperando base de datos..."
sleep 5

# Generar Prisma client
echo "🔧 Generando Prisma Client..."
docker-compose exec web npx prisma generate

# Apply migrations
echo "🗄️  Aplicando migraciones..."
docker-compose exec web npx prisma db push

echo ""
echo "✅ InviteFlow desplegado exitosamente!"
echo "📍 Accede a: http://localhost:3000"
echo ""
echo "📝 Comandos útiles:"
echo "   docker-compose logs -f    # Ver logs"
echo "   docker-compose exec web sh # Shell en el contenedor"
echo "   docker-compose down       # Detener servicios"
