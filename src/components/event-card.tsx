'use client'

import { cn } from '@/lib/utils'
import { Calendar, MapPin, Users } from 'lucide-react'
import Link from 'next/link'

interface EventCardProps {
  event: {
    id: string
    title: string
    slug: string
    description?: string | null
    date: Date | string
    time?: string
    location: string
    mapUrl?: string | null
    template: string
    coverImage?: string | null
    customColors?: string | null
    status: string
    createdAt?: Date | string
    updatedAt?: Date | string
    _count?: { guests: number }
  }
}

export function EventCard({ event }: EventCardProps) {
  const eventDate = new Date(event.date)
  const isPast = eventDate < new Date()
  const isLive = event.status === 'published' && !isPast

  return (
    <Link href={`/events/${event.id}`}>
      <div className={cn('card-hover p-6 cursor-pointer')}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-display text-xl font-semibold text-primary mb-1">
              {event.title}
            </h3>
            <span className={cn(
              'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
              event.status === 'draft' && 'bg-slate-100 text-slate-700',
              event.status === 'published' && 'bg-emerald-100 text-emerald-700',
              event.status === 'completed' && 'bg-slate-100 text-slate-500',
            )}>
              {event.status === 'draft' && 'Borrador'}
              {event.status === 'published' && 'Activo'}
              {event.status === 'completed' && 'Finalizado'}
            </span>
          </div>
          {isLive && (
            <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              En vivo
            </span>
          )}
        </div>

        <div className="space-y-2 text-sm text-secondary">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{eventDate.toLocaleDateString('es-ES', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>{event._count?.guests || 0} invitados</span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <span className={cn(
            'text-xs px-2 py-1 rounded-md font-medium',
            event.template === 'classic' && 'bg-slate-100 text-slate-700',
            event.template === 'modern' && 'bg-slate-800 text-white',
            event.template === 'floral' && 'bg-pink-100 text-pink-700',
            event.template === 'minimal' && 'bg-gray-100 text-gray-700',
            event.template === 'bold' && 'bg-violet-100 text-violet-700',
            event.template === 'elegant' && 'bg-amber-100 text-amber-800',
          )}>
            {event.template}
          </span>
        </div>
      </div>
    </Link>
  )
}
