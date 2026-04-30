import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function GET(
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
      include: {
        guests: {
          orderBy: { createdAt: 'desc' },
        },
        _count: {
          select: { guests: true },
        },
      },
    })

    if (!event) {
      return NextResponse.json({ error: 'Evento no encontrado' }, { status: 404 })
    }

    return NextResponse.json(event)
  } catch (error) {
    console.error('Get event error:', error)
    return NextResponse.json(
      { error: 'Error al obtener el evento' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()

    const event = await prisma.event.updateMany({
      where: {
        id: params.id,
        userId: session.user.id,
      },
      data: body,
    })

    if (event.count === 0) {
      return NextResponse.json({ error: 'Evento no encontrado' }, { status: 404 })
    }

    const updatedEvent = await prisma.event.findUnique({
      where: { id: params.id },
    })

    return NextResponse.json(updatedEvent)
  } catch (error) {
    console.error('Update event error:', error)
    return NextResponse.json(
      { error: 'Error al actualizar el evento' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const event = await prisma.event.deleteMany({
      where: {
        id: params.id,
        userId: session.user.id,
      },
    })

    if (event.count === 0) {
      return NextResponse.json({ error: 'Evento no encontrado' }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete event error:', error)
    return NextResponse.json(
      { error: 'Error al eliminar el evento' },
      { status: 500 }
    )
  }
}
