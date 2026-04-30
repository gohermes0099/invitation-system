'use client'

import { useState } from 'react'
import { Check, X, Mail, Phone } from 'lucide-react'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'

interface Guest {
  id: string
  eventId: string
  name: string
  email: string | null
  phone: string | null
  token: string
  status: string
  rsvpData?: unknown | null
  checkedInAt?: string | Date | null
  createdAt?: string | Date
  updatedAt?: string | Date
}

interface GuestListProps {
  eventId: string
  guests: Guest[]
  onRefresh: () => void
}

export function GuestList({ eventId, guests, onRefresh }: GuestListProps) {
  const [downloadingQR, setDownloadingQR] = useState<string | null>(null)

  const getGuestQR = async (guestId: string) => {
    setDownloadingQR(guestId)
    try {
      const res = await fetch(`/api/events/${eventId}/guests/${guestId}`)
      const data = await res.json()
      
      if (data.qrCode) {
        const link = document.createElement('a')
        link.download = `qr-${data.name.replace(/\s+/g, '-')}.png`
        link.href = data.qrCode
        link.click()
      }
    } catch (error) {
      console.error('Error downloading QR:', error)
    } finally {
      setDownloadingQR(null)
    }
  }

  const deleteGuest = async (guestId: string) => {
    if (!confirm('¿Eliminar este invitado?')) return
    
    try {
      const res = await fetch(`/api/events/${eventId}/guests/${guestId}`, {
        method: 'DELETE',
      })
      
      if (res.ok) {
        onRefresh()
      }
    } catch (error) {
      console.error('Error deleting guest:', error)
    }
  }

  const statusConfig = {
    pending: { label: 'Pendiente', className: 'bg-slate-100 text-slate-700' },
    invited: { label: 'Invitado', className: 'bg-blue-100 text-blue-700' },
    confirmed: { label: 'Confirmado', className: 'bg-emerald-100 text-emerald-700' },
    checked_in: { label: 'Check-in', className: 'bg-violet-100 text-violet-700' },
  }

  return (
    <div className="space-y-3">
      {guests.length === 0 ? (
        <div className="text-center py-12 text-secondary">
          <p>No hay invitados aún.</p>
          <p className="text-sm mt-1">Añade tu primer invitado acima.</p>
        </div>
      ) : (
        guests.map((guest) => (
          <div
            key={guest.id}
            className="flex items-center justify-between p-4 bg-white rounded-lg border border-slate-100"
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center text-white font-medium',
                guest.status === 'checked_in' ? 'bg-success' :
                guest.status === 'confirmed' ? 'bg-accent' :
                'bg-slate-400'
              )}>
                {guest.status === 'checked_in' ? (
                  <Check className="w-5 h-5" />
                ) : (
                  guest.name.charAt(0).toUpperCase()
                )}
              </div>
              <div>
                <p className="font-medium text-primary">{guest.name}</p>
                <div className="flex items-center gap-3 text-sm text-secondary">
                  {guest.email && (
                    <span className="flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      {guest.email}
                    </span>
                  )}
                  {guest.phone && (
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {guest.phone}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className={cn(
                'px-2.5 py-0.5 rounded-full text-xs font-medium',
                statusConfig[guest.status as keyof typeof statusConfig]?.className || statusConfig.pending.className
              )}>
                {statusConfig[guest.status as keyof typeof statusConfig]?.label || 'Pendiente'}
              </span>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => getGuestQR(guest.id)}
                loading={downloadingQR === guest.id}
              >
                QR
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => deleteGuest(guest.id)}
              >
                <X className="w-4 h-4 text-error" />
              </Button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
