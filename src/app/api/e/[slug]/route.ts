import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const event = await prisma.event.findUnique({
      where: { slug: params.slug },
      include: {
        guests: {
          select: {
            id: true,
            name: true,
            email: true,
            status: true,
          },
        },
      },
    })

    if (!event) {
      return NextResponse.json({ error: 'Evento no encontrado' }, { status: 404 })
    }

    // Get guest from query param
    const guestToken = request.nextUrl.searchParams.get('guest')
    
    let guest = null
    if (guestToken) {
      guest = event.guests.find(g => g.id === guestToken || g.email === guestToken)
    }

    // Don't expose internal IDs or tokens
    const safeEvent = {
      id: event.id,
      title: event.title,
      slug: event.slug,
      description: event.description,
      date: event.date,
      time: event.time,
      location: event.location,
      mapUrl: event.mapUrl,
      template: event.template,
      coverImage: event.coverImage,
      status: event.status,
    }

    return NextResponse.json({
      event: safeEvent,
      guest,
      isOwner: false, // Client-side check via session
    })
  } catch (error) {
    console.error('Get public event error:', error)
    return NextResponse.json(
      { error: 'Error al obtener el evento' },
      { status: 500 }
    )
  }
}
