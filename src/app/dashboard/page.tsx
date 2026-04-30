'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { auth } from '@/lib/auth'
import { EventCard } from '@/components/event-card'
import { Button } from '@/components/ui/button'
import { Plus, QrCode, LogOut, Users, Calendar, TrendingUp } from 'lucide-react'

interface Event {
  id: string
  userId: string
  title: string
  slug: string
  description: string | null
  date: Date | string
  time: string
  location: string
  mapUrl: string | null
  template: string
  coverImage: string | null
  customColors: string | null
  status: string
  createdAt: Date | string
  updatedAt: Date | string
  _count: { guests: number }
}

export default function DashboardPage() {
  const router = useRouter()
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<{ name?: string | null; email: string } | null>(null)

  useEffect(() => {
    const loadData = async () => {
      const session = await auth()
      
      if (!session?.user) {
        router.push('/login')
        return
      }

      setUser(session.user)

      try {
        const res = await fetch('/api/events')
        const data = await res.json()
        setEvents(data)
      } catch (error) {
        console.error('Error loading events:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [router])

  const stats = {
    totalEvents: events.length,
    activeEvents: events.filter(e => e.status === 'published').length,
    totalGuests: events.reduce((acc, e) => acc + e._count.guests, 0),
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-slate-100">
        <div className="container-custom flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <QrCode className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-primary">InviteFlow</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-secondary">{user?.email}</span>
            <Link href="/api/auth/signout">
              <Button variant="ghost" size="sm">
                <LogOut className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container-custom py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-primary mb-2">
            Hola, {user?.name || 'bienvenido'} 👋
          </h1>
          <p className="text-secondary">
            Gestiona tus eventos y seguimientos de invitados.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="card p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">{stats.totalEvents}</p>
              <p className="text-sm text-secondary">Eventos creados</p>
            </div>
          </div>
          <div className="card p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald/10 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-emerald" />
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">{stats.activeEvents}</p>
              <p className="text-sm text-secondary">Eventos activos</p>
            </div>
          </div>
          <div className="card p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">{stats.totalGuests}</p>
              <p className="text-sm text-secondary">Total invitados</p>
            </div>
          </div>
        </div>

        {/* Events */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold text-primary">Mis eventos</h2>
          <Link href="/events/new">
            <Button>
              <Plus className="w-4 h-4" />
              Nuevo evento
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card p-6 animate-pulse">
                <div className="h-6 bg-slate-200 rounded w-3/4 mb-4" />
                <div className="h-4 bg-slate-200 rounded w-1/2 mb-2" />
                <div className="h-4 bg-slate-200 rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="card p-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="font-display text-xl font-semibold mb-2">No tienes eventos aún</h3>
            <p className="text-secondary mb-6">
              Crea tu primera invitación y empieza a recibir confirmaciones.
            </p>
            <Link href="/events/new">
              <Button>
                <Plus className="w-4 h-4" />
                Crear mi primer evento
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
