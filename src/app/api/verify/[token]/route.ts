import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { token: string } }
) {
  try {
    const guest = await prisma.guest.findUnique({
      where: { token: params.token },
      include: {
        event: {
          select: {
            id: true,
            title: true,
            slug: true,
            date: true,
            time: true,
            location: true,
            template: true,
            coverImage: true,
            status: true,
          },
        },
      },
    })

    if (!guest) {
      return NextResponse.json(
        { valid: false, error: 'Código de verificación no válido' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      valid: true,
      guest: {
        id: guest.id,
        name: guest.name,
        email: guest.email,
        status: guest.status,
        event: guest.event,
      },
    })
  } catch (error) {
    console.error('Verify token error:', error)
    return NextResponse.json(
      { valid: false, error: 'Error al verificar el token' },
      { status: 500 }
    )
  }
}
