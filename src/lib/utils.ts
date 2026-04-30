import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string, formatStr = 'PPP') {
  const d = typeof date === 'string' ? new Date(date) : date
  return format(d, formatStr, { locale: es })
}

export function formatRelativeTime(date: Date | string) {
  const d = typeof date === 'string' ? new Date(date) : date
  return formatDistanceToNow(d, { addSuffix: true, locale: es })
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export function generateToken(): string {
  return crypto.randomUUID()
}

export const TEMPLATES = [
  { id: 'classic', name: 'Clásico', description: 'Elegancia atemporal' },
  { id: 'modern', name: 'Moderno', description: 'Diseño minimalista' },
  { id: 'floral', name: 'Floral', description: 'Romántico y suave' },
  { id: 'minimal', name: 'Minimalista', description: 'Less is more' },
  { id: 'bold', name: 'Audaz', description: 'Colores vibrantes' },
  { id: 'elegant', name: 'Elegante', description: 'Lujo y sofisticación' },
] as const

export type TemplateId = typeof TEMPLATES[number]['id']

export const PLANS = {
  free: {
    name: 'Gratis',
    price: 0,
    events: 3,
    guestsPerEvent: 5,
    templates: 2,
    features: ['2 diseños básicos', '5 invitados por evento', 'QR básico'],
  },
  pro: {
    name: 'Pro',
    price: 9.99,
    events: 20,
    guestsPerEvent: 100,
    templates: 6,
    features: ['6 diseños premium', '100 invitados por evento', 'QR + logo', 'Importar CSV', 'Estadísticas'],
  },
  enterprise: {
    name: 'Enterprise',
    price: 29.99,
    events: -1, // unlimited
    guestsPerEvent: -1, // unlimited
    templates: 6,
    features: ['Todo lo de Pro', 'Eventos ilimitados', 'Invitados ilimitados', 'Dominio custom', 'Soporte prioritario'],
  },
} as const
