'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Check, Calendar, MapPin, QrCode } from 'lucide-react'
import { format } from 'date-fns'

interface VerificationData {
  valid: boolean
  guest?: {
    id: string
    name: string
    email: string | null
    status: string
    event: {
      id: string
      title: string
      slug: string
      date: string
      time: string
      location: string
    }
  }
  error?: string
}

export default function VerifyPage() {
  const params = useParams()
  const [data, setData] = useState<VerificationData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const verifyToken = async () => {
      try {
        const res = await fetch(`/api/verify/${params.token}`)
        const result = await res.json()
        setData(result)
      } catch (error) {
        setData({ valid: false, error: 'Error al verificar' })
      } finally {
        setLoading(false)
      }
    }

    verifyToken()
  }, [params.token])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-accent border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-secondary">Verificando código...</p>
        </div>
      </div>
    )
  }

  if (!data?.valid || !data.guest) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <QrCode className="w-10 h-10 text-error" />
          </div>
          <h1 className="font-display text-2xl font-bold text-primary mb-2">
            Código inválido
          </h1>
          <p className="text-secondary mb-6">
            {data?.error || 'Este código QR no es válido o ha expirado.'}
          </p>
          <Link href="/">
            <Button variant="secondary">Ir a inicio</Button>
          </Link>
        </div>
      </div>
    )
  }

  const { guest } = data

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-white" />
        </div>
        
        <h1 className="font-display text-2xl font-bold text-primary mb-2">
          ¡Código verificado!
        </h1>
        
        <p className="text-secondary mb-8">
          Bienvenido, <span className="font-semibold text-primary">{guest.name}</span>
        </p>

        <div className="card p-6 text-left mb-6">
          <h2 className="font-display text-lg font-semibold mb-4">{guest.event.title}</h2>
          <div className="space-y-2 text-sm text-secondary">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{format(new Date(guest.event.date), 'EEEE, d MMMM yyyy')} • {guest.event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{guest.event.location}</span>
            </div>
          </div>
        </div>

        <div className={`text-sm px-4 py-2 rounded-full inline-block ${
          guest.status === 'checked_in' 
            ? 'bg-emerald-100 text-emerald-700' 
            : guest.status === 'confirmed'
            ? 'bg-blue-100 text-blue-700'
            : 'bg-slate-100 text-slate-700'
        }`}>
          {guest.status === 'checked_in' && '✓ Ya registrado'}
          {guest.status === 'confirmed' && '✓ Confirmado'}
          {guest.status === 'pending' && '○ Pendiente de confirmar'}
        </div>

        <div className="mt-8">
          <Link href={`/e/${guest.event.slug}`}>
            <Button>Ver detalles del evento</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
