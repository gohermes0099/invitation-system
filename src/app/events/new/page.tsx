'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { QrCode, Calendar, MapPin, FileText } from 'lucide-react'
import { TEMPLATES } from '@/lib/utils'
import { toast } from 'sonner'
import { format } from 'date-fns'

export default function NewEventPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    mapUrl: '',
    template: 'classic',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Error al crear el evento')
      }

      const event = await res.json()
      toast.success('Evento creado exitosamente')
      router.push(`/events/${event.id}`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al crear el evento')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b border-slate-100">
        <div className="container-custom flex items-center h-16">
          <a href="/dashboard" className="flex items-center gap-2 text-secondary">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <QrCode className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-primary">InviteFlow</span>
          </a>
        </div>
      </header>

      <main className="container-custom py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-primary mb-2">
            Crear nuevo evento
          </h1>
          <p className="text-secondary">
            Completa los detalles de tu evento y diseña tu invitación.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <div className="card p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5 text-accent" />
              Información básica
            </h2>
            
            <Input
              label="Nombre del evento *"
              placeholder="Boda de Ana y Carlos"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />

            <div>
              <label className="block text-sm font-medium text-primary mb-1.5">
                Descripción
              </label>
              <textarea
                className="w-full h-24 px-4 py-3 rounded-lg border border-slate-200 bg-white text-primary placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                placeholder="Cuéntales a tus invitados qué celebrating..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>

          {/* Date & Time */}
          <div className="card p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-accent" />
              Fecha y hora
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                type="date"
                label="Fecha *"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
              <Input
                type="time"
                label="Hora *"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Location */}
          <div className="card p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold flex items-center gap-2">
              <MapPin className="w-5 h-5 text-accent" />
              Ubicación
            </h2>

            <Input
              label="Lugar *"
              placeholder="Hacienda Los Angeles, Valle de Bravo"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              required
            />

            <Input
              label="Link de mapa (opcional)"
              placeholder="https://maps.google.com/..."
              value={formData.mapUrl}
              onChange={(e) => setFormData({ ...formData, mapUrl: e.target.value })}
            />
          </div>

          {/* Template */}
          <div className="card p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold">
              Diseño de la invitación
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {TEMPLATES.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, template: template.id })}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    formData.template === template.id
                      ? 'border-accent bg-accent/5'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className={`template-${template.id} h-16 rounded-lg mb-2 flex items-center justify-center`}>
                    <span className="text-white/80 text-sm font-display">
                      {template.name.charAt(0)}
                    </span>
                  </div>
                  <p className="font-medium text-sm">{template.name}</p>
                  <p className="text-xs text-secondary">{template.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center gap-4">
            <Button type="button" variant="secondary" onClick={() => router.back()}>
              Cancelar
            </Button>
            <Button type="submit" loading={loading}>
              Crear evento
            </Button>
          </div>
        </form>
      </main>
    </div>
  )
}
