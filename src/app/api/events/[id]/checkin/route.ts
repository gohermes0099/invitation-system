import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const event = await prisma.event.findFirst({
      where: {
        id: params.id,
        userId: session.user.id,
      },
    })

    if (!event) {
      return NextResponse.json({ error: 'Evento no encontrado' }, { status: 404 })
    }

    const body = await request.json()
    const { token } = body

    if (!token) {
      return NextResponse.json(
        { error: 'Token es requerido' },
        { status: 400 }
      )
    }

    const guest = await prisma.guest.findUnique({
      where: { token },
      include: { event: true },
    })

    if (!guest) {
      return NextResponse.json(
        { valid: false, error: 'Código QR no válido' },
        { status: 200 }
      )
    }

    if (guest.eventId !== params.id) {
      return NextResponse.json(
        { valid: false, error: 'Este código no pertenece a este evento' },
        { status: 200 }
      )
    }

    if (guest.status === 'checked_in') {
      return NextResponse.json({
        valid: false,
        alreadyCheckedIn: true,
        guest: {
          name: guest.name,
          checkedInAt: guest.checkedInAt,
        },
      })
    }

    // Mark as checked in
    const updatedGuest = await prisma.guest.update({
      where: { id: guest.id },
      data: {
        status: 'checked_in',
        checkedInAt: new Date(),
      },
    })

    return NextResponse.json({
      valid: true,
      guest: {
        id: updatedGuest.id,
        name: updatedGuest.name,
        email: updatedGuest.email,
      },
    })
  } catch (error) {
    console.error('Check-in error:', error)
    return NextResponse.json(
      { error: 'Error al procesar el check-in' },
      { status: 500 }
    )
  }
}
