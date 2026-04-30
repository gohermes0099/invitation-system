import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const events = await prisma.event.findMany({
      where: { userId: session.user.id },
      include: {
        _count: {
          select: { guests: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(events)
  } catch (error) {
    console.error('Get events error:', error)
    return NextResponse.json(
      { error: 'Error al obtener los eventos' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const { title, description, date, time, location, mapUrl, template, coverImage } = body

    if (!title || !date || !time || !location) {
      return NextResponse.json(
        { error: 'Título, fecha, hora y lugar son requeridos' },
        { status: 400 }
      )
    }

    // Generate unique slug
    const baseSlug = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .substring(0, 50)
    
    const uniqueSuffix = Math.random().toString(36).substring(2, 8)
    const slug = `${baseSlug}-${uniqueSuffix}`

    const event = await prisma.event.create({
      data: {
        userId: session.user.id,
        title,
        slug,
        description: description || null,
        date: new Date(date),
        time,
        location,
        mapUrl: mapUrl || null,
        template: template || 'classic',
        coverImage: coverImage || null,
        status: 'draft',
      },
    })

    return NextResponse.json(event)
  } catch (error) {
    console.error('Create event error:', error)
    return NextResponse.json(
      { error: 'Error al crear el evento' },
      { status: 500 }
    )
  }
}
