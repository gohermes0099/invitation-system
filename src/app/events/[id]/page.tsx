'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AddGuestForm } from '@/components/add-guest-form'
import { GuestList } from '@/components/guest-list'
import { QRScanner } from '@/components/qr-scanner'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { 
  QrCode, Calendar, MapPin, Users, ExternalLink, 
  Scan, Trash2, Edit, ArrowLeft, Send, Check
} from 'lucide-react'

interface Guest {
  id: string
  eventId: string
  name: string
  email: string | null
  phone: string | null
  token: string
  status: string
  rsvpData: unknown | null
  checkedInAt: string | Date | null
  createdAt: string | Date
  updatedAt: string | Date
}

interface Event {
  id: string
  title: string
  slug: string
  description: string | null
  date: string
  time: string
  location: string
  mapUrl: string | null
  template: string
  status: string
  guests: Guest[]
  _count: { guests: number }
}

export default function EventDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [event, setEvent] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)
  const [showScanner, setShowScanner] = useState(false)
  const [lastScan, setLastScan] = useState<{ name: string; time: Date } | null>(null)

  const loadEvent = async () => {
    try {
      const res = await fetch(`/api/events/${params.id}`)
      if (!res.ok) throw new Error('Evento no encontrado')
      const data = await res.json()
      setEvent(data)
    } catch (error) {
      toast.error('Error al cargar el evento')
      router.push('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEvent()
  }, [params.id])

  const handleScan = async (token: string) => {
    try {
      const res = await fetch(`/api/events/${params.id}/checkin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })

      const data = await res.json()

      if (data.valid) {
        setLastScan({ name: data.guest.name, time: new Date() })
        loadEvent()
      } else if (data.alreadyCheckedIn) {
        toast.warning(`${data.guest.name} ya hizo check-in`)
      } else {
        toast.error(data.error || 'Código no válido')
      }
    } catch (error) {
      toast.error('Error al procesar el check-in')
    }
  }

  const handlePublish = async () => {
    try {
      const res = await fetch(`/api/events/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'published' }),
      })

      if (res.ok) {
        toast.success('Evento publicado')
        loadEvent()
      }
    } catch (error) {
      toast.error('Error al publicar el evento')
    }
  }

  const handleDelete = async () => {
    if (!confirm('¿Eliminar este evento? Esta acción no se puede deshacer.')) return

    try {
      const res = await fetch(`/api/events/${params.id}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Evento eliminado')
        router.push('/dashboard')
      }
    } catch (error) {
      toast.error('Error al eliminar el evento')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-accent border-t-transparent rounded-full" />
      </div>
    )
  }

  if (!event) return null

  const stats = {
    total: event.guests.length,
    confirmed: event.guests.filter(g => g.status === 'confirmed').length,
    checkedIn: event.guests.filter(g => g.status === 'checked_in').length,
  }

  const publicUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/e/${event.slug}`

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40">
        <div className="container-custom flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="font-display text-lg font-semibold">{event.title}</h1>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                event.status === 'draft' ? 'bg-slate-100 text-slate-700' :
                event.status === 'published' ? 'bg-emerald-100 text-emerald-700' :
                'bg-slate-100 text-slate-500'
              }`}>
                {event.status === 'draft' ? 'Borrador' :
                 event.status === 'published' ? 'Publicado' : 'Finalizado'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {event.status === 'draft' && (
              <Button variant="secondary" size="sm" onClick={handlePublish}>
                Publicar
              </Button>
            )}
            <Link href={`/events/${params.id}/admin`}>
              <Button size="sm">
                <Scan className="w-4 h-4" />
                Escanear QR
              </Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={handleDelete}>
              <Trash2 className="w-4 h-4 text-error" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container-custom py-8">
        {/* Event Info */}
        <div className="card p-6 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="font-display text-2xl font-bold mb-4">{event.title}</h2>
              <div className="space-y-2 text-secondary">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{format(new Date(event.date), 'EEEE, d MMMM yyyy')} • {event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{event.location}</span>
                </div>
              </div>
            </div>
            <div className={`template-${event.template} w-24 h-24 rounded-xl flex items-center justify-center`}>
              <QrCode className="w-10 h-10 text-white" />
            </div>
          </div>

          {event.description && (
            <p className="text-secondary mb-4">{event.description}</p>
          )}

          {/* Public Link */}
          {event.status === 'published' && (
            <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg">
              <Input 
                value={publicUrl} 
                readOnly 
                className="flex-1 bg-white"
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(publicUrl)
                  toast.success('Link copiado')
                }}
              >
                Copiar
              </Button>
              <a href={publicUrl} target="_blank" rel="noopener">
                <Button variant="ghost" size="sm">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </a>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="card p-4 text-center">
            <p className="text-3xl font-bold text-primary">{stats.total}</p>
            <p className="text-sm text-secondary">Invitados</p>
          </div>
          <div className="card p-4 text-center">
            <p className="text-3xl font-bold text-accent">{stats.confirmed}</p>
            <p className="text-sm text-secondary">Confirmados</p>
          </div>
          <div className="card p-4 text-center">
            <p className="text-3xl font-bold text-success">{stats.checkedIn}</p>
            <p className="text-sm text-secondary">Check-in</p>
          </div>
        </div>

        {/* Guests */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl font-semibold flex items-center gap-2">
              <Users className="w-5 h-5" />
              Invitados
            </h2>
          </div>

          <div className="mb-6">
            <AddGuestForm eventId={params.id} onGuestAdded={loadEvent} />
          </div>

          <GuestList 
            eventId={params.id} 
            guests={event.guests} 
            onRefresh={loadEvent}
          />
        </div>
      </main>

      {/* QR Scanner Modal */}
      {showScanner && (
        <QRScanner 
          onScan={handleScan}
          onClose={() => setShowScanner(false)}
          lastScan={lastScan}
        />
      )}
    </div>
  )
}
