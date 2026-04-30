import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const event = await prisma.event.findUnique({
      where: { slug: params.slug },
    })

    if (!event) {
      return NextResponse.json({ error: 'Evento no encontrado' }, { status: 404 })
    }

    const body = await request.json()
    const { guestId, name, email, phone, attendees, dietaryRestrictions, message } = body

    if (!guestId) {
      return NextResponse.json(
        { error: 'ID de invitado es requerido' },
        { status: 400 }
      )
    }

    const guest = await prisma.guest.findUnique({
      where: { id: guestId },
    })

    if (!guest || guest.eventId !== event.id) {
      return NextResponse.json(
        { error: 'Invitado no encontrado' },
        { status: 404 }
      )
    }

    const updatedGuest = await prisma.guest.update({
      where: { id: guestId },
      data: {
        status: 'confirmed',
        rsvpData: {
          attendees: attendees || 1,
          dietaryRestrictions: dietaryRestrictions || null,
          message: message || null,
          confirmedAt: new Date().toISOString(),
        },
      },
    })

    return NextResponse.json({
      success: true,
      guest: {
        id: updatedGuest.id,
        name: updatedGuest.name,
        status: updatedGuest.status,
      },
    })
  } catch (error) {
    console.error('RSVP error:', error)
    return NextResponse.json(
      { error: 'Error al confirmar asistencia' },
      { status: 500 }
    )
  }
}
