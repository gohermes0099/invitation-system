import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import QRCode from 'qrcode'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string; gid: string } }
) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const guest = await prisma.guest.findFirst({
      where: {
        id: params.gid,
        eventId: params.id,
      },
      include: {
        event: true,
      },
    })

    if (!guest) {
      return NextResponse.json({ error: 'Invitado no encontrado' }, { status: 404 })
    }

    // Generate QR code
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
    const verifyUrl = `${baseUrl}/verify/${guest.token}`
    
    const qrCodeDataUrl = await QRCode.toDataURL(verifyUrl, {
      width: 300,
      margin: 2,
      color: {
        dark: '#1E293B',
        light: '#FFFFFF',
      },
    })

    return NextResponse.json({
      ...guest,
      qrCode: qrCodeDataUrl,
      verifyUrl,
    })
  } catch (error) {
    console.error('Get guest QR error:', error)
    return NextResponse.json(
      { error: 'Error al generar el código QR' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string; gid: string } }
) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const guest = await prisma.guest.deleteMany({
      where: {
        id: params.gid,
        eventId: params.id,
      },
    })

    if (guest.count === 0) {
      return NextResponse.json({ error: 'Invitado no encontrado' }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete guest error:', error)
    return NextResponse.json(
      { error: 'Error al eliminar el invitado' },
      { status: 500 }
    )
  }
}
