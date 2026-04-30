'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Check, Calendar, MapPin, Users, Clock } from 'lucide-react'
import { format } from 'date-fns'
import { toast } from 'sonner'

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
  coverImage: string | null
  status: string
}

interface Guest {
  id: string
  name: string
  status: string
}

export default function PublicEventPage() {
  const params = useParams()
  const [event, setEvent] = useState<Event | null>(null)
  const [guest, setGuest] = useState<Guest | null>(null)
  const [loading, setLoading] = useState(true)
  const [rsvpLoading, setRsvpLoading] = useState(false)
  const [rsvpData, setRsvpData] = useState({
    attendees: 1,
    message: '',
  })

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const res = await fetch(`/api/e/${params.slug}`)
        if (!res.ok) throw new Error('Evento no encontrado')
        const data = await res.json()
        setEvent(data.event)
        setGuest(data.guest)
      } catch (error) {
        console.error('Error loading event:', error)
      } finally {
        setLoading(false)
      }
    }

    loadEvent()
  }, [params.slug])

  const handleRSVP = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!guest) return

    setRsvpLoading(true)
    try {
      const res = await fetch(`/api/e/${params.slug}/rsvp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestId: guest.id,
          ...rsvpData,
        }),
      })

      if (!res.ok) throw new Error('Error al confirmar')
      
      const data = await res.json()
      setGuest({ ...guest, status: 'confirmed' })
      toast.success('¡Confirmación enviada!')
    } catch (error) {
      toast.error('Error al confirmar asistencia')
    } finally {
      setRsvpLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-accent border-t-transparent rounded-full" />
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold text-primary mb-2">Evento no encontrado</h1>
          <p className="text-secondary">Este evento no existe o ha sido eliminado.</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen ${event.template === 'classic' ? 'template-classic' : 
      event.template === 'modern' ? 'template-modern' :
      event.template === 'floral' ? 'template-floral' :
      event.template === 'minimal' ? 'template-minimal' :
      event.template === 'bold' ? 'template-bold' :
      'template-elegant'}`}>
      <div className="min-h-screen flex flex-col">
        {/* Hero */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-white">
          <div className="text-center max-w-2xl animate-fade-in">
            <p className="text-sm uppercase tracking-widest mb-4 opacity-70">
              You're Invited
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              {event.title}
            </h1>
            <div className="space-y-2 text-lg opacity-90 mb-8">
              <div className="flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{format(new Date(event.date), 'EEEE, d MMMM yyyy')}</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>{event.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Details & RSVP */}
        <div className="bg-white rounded-t-3xl p-8 md:p-12 animate-slide-up">
          <div className="max-w-xl mx-auto">
            {event.description && (
              <p className="text-secondary text-center mb-8">
                {event.description}
              </p>
            )}

            {event.mapUrl && (
              <div className="mb-8">
                <a 
                  href={event.mapUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-accent hover:underline"
                >
                  <MapPin className="w-4 h-4" />
                  Ver en el mapa
                </a>
              </div>
            )}

            {/* RSVP Form */}
            {guest && guest.status !== 'confirmed' ? (
              <form onSubmit={handleRSVP} className="space-y-4">
                <div className="text-center mb-6">
                  <h3 className="font-display text-xl font-semibold mb-2">
                    Confirma tu asistencia
                  </h3>
                  <p className="text-secondary text-sm">
                    Hola, {guest.name}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-1.5">
                    ¿Cuántos будут?
                  </label>
                  <select
                    value={rsvpData.attendees}
                    onChange={(e) => setRsvpData({ ...rsvpData, attendees: Number(e.target.value) })}
                    className="input"
                  >
                    {[1, 2, 3, 4, 5].map(n => (
                      <option key={n} value={n}>{n} persona{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-1.5">
                    Mensaje para los anfitriones (opcional)
                  </label>
                  <textarea
                    value={rsvpData.message}
                    onChange={(e) => setRsvpData({ ...rsvpData, message: e.target.value })}
                    className="w-full h-24 px-4 py-3 rounded-lg border border-slate-200 bg-white text-primary placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    placeholder="¡Estamos emocionados de celebrar con ustedes!"
                  />
                </div>

                <Button type="submit" className="w-full" loading={rsvpLoading}>
                  <Check className="w-4 h-4" />
                  Confirmar asistencia
                </Button>
              </form>
            ) : guest?.status === 'confirmed' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">
                  ¡Confirmado!
                </h3>
                <p className="text-secondary">
                  {guest.name}, gracias por confirmar. ¡Nos vemos pronto!
                </p>
              </div>
            ) : (
              <div className="text-center py-8 text-secondary">
                <p>Usa el código QR de tu invitación para confirmar asistencia.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
