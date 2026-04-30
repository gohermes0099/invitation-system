'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { QRScanner } from '@/components/qr-scanner'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { 
  QrCode, Calendar, MapPin, Users, ArrowLeft, 
  Check, X, Clock, PartyPopper
} from 'lucide-react'

interface Guest {
  id: string
  name: string
  email: string | null
  status: string
  checkedInAt: string | null
}

interface Event {
  id: string
  title: string
  slug: string
  date: string
  time: string
  location: string
  guests: Guest[]
}

export default function EventAdminPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [event, setEvent] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)
  const [showScanner, setShowScanner] = useState(false)
  const [lastScan, setLastScan] = useState<{ name: string; time: Date } | null>(null)
  const [recentScans, setRecentScans] = useState<{ name: string; time: Date }[]>([])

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
        const scanInfo = { name: data.guest.name, time: new Date() }
        setLastScan(scanInfo)
        setRecentScans(prev => [scanInfo, ...prev.slice(0, 9)])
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

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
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

  const isEventToday = () => {
    const today = new Date()
    const eventDate = new Date(event.date)
    return today.toDateString() === eventDate.toDateString()
  }

  return (
    <div className="min-h-screen bg-dark-bg text-white">
      {/* Header */}
      <header className="bg-dark-bg/80 backdrop-blur border-b border-white/10 sticky top-0 z-40">
        <div className="container-custom flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link href={`/events/${params.id}`}>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="font-display text-lg font-semibold">Panel de Control</h1>
              <p className="text-sm text-white/60">{event.title}</p>
            </div>
          </div>
          
          {isEventToday() && (
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/20 rounded-full">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-emerald-400 text-sm font-medium">¡Hoy es el evento!</span>
            </div>
          )}
        </div>
      </header>

      <main className="container-custom py-8">
        {/* Event Info */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2">
            <div className="card-dark bg-white/5 border-white/10 p-6 rounded-xl">
              <h2 className="font-display text-2xl font-bold mb-4">{event.title}</h2>
              <div className="space-y-2 text-white/80">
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
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <div className="card-dark bg-white/5 border-white/10 p-4 rounded-xl text-center">
              <p className="text-4xl font-bold text-white">{stats.checkedIn}</p>
              <p className="text-white/60">Check-in</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-dark bg-white/5 border-white/10 p-4 rounded-xl text-center">
                <p className="text-2xl font-bold text-accent">{stats.confirmed}</p>
                <p className="text-xs text-white/60">Confirmados</p>
              </div>
              <div className="card-dark bg-white/5 border-white/10 p-4 rounded-xl text-center">
                <p className="text-2xl font-bold text-white">{stats.total}</p>
                <p className="text-xs text-white/60">Total</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scanner Button */}
        <button
          onClick={() => setShowScanner(true)}
          className="w-full py-8 bg-accent hover:bg-accent-light rounded-xl font-display text-2xl font-bold transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-3 mb-8"
        >
          <QrCode className="w-8 h-8" />
          Escanear QR de invitado
        </button>

        {/* Recent Scans */}
        <div className="card-dark bg-white/5 border-white/10 rounded-xl p-6">
          <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Últimos escaneos
          </h3>
          
          {recentScans.length === 0 ? (
            <div className="text-center py-8 text-white/40">
              <PartyPopper className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Aún no hay escaneos</p>
              <p className="text-sm mt-1">Los últimos 10 aparecerán aquí</p>
            </div>
          ) : (
            <div className="space-y-2">
              {recentScans.map((scan, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-3 p-3 bg-white/5 rounded-lg"
                >
                  <div className="w-8 h-8 rounded-full bg-success flex items-center justify-center">
                    <Check className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{scan.name}</p>
                    <p className="text-xs text-white/50">
                      {scan.time.toLocaleTimeString('es-ES')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* QR Scanner */}
      {showScanner && (
        <QRScanner 
          onScan={handleScan}
          onClose={() => setShowScanner(false)}
          lastScan={lastScan}
        />
      )}

      <style jsx>{`
        .card-dark {
          backdrop-filter: blur(10px);
        }
      `}</style>
    </div>
  )
}
