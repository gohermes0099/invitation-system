import type { InvitationData } from '@/types/invitation';
import { CinematicNoir } from './CinematicNoir';
import { EternalBloom } from './EternalBloom';
import { GoldenCelebration } from './GoldenCelebration';
import { ModernEditorial } from './ModernEditorial';
import { GardenParty } from './GardenParty';

export interface TemplateDefinition {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: 'dark' | 'floral' | 'luxury' | 'minimal' | 'nature';
}

export const TEMPLATES: TemplateDefinition[] = [
  {
    id: 'cinematic-noir',
    name: 'Cinematic Noir',
    description: 'Estilo cinematográfico oscuro con efecto película',
    thumbnail: '/templates/cinematic-noir-thumb.jpg',
    category: 'dark'
  },
  {
    id: 'eternal-bloom',
    name: 'Eternal Bloom',
    description: 'Elegante plantilla floral para bodas',
    thumbnail: '/templates/eternal-bloom-thumb.jpg',
    category: 'floral'
  },
  {
    id: 'golden-celebration',
    name: 'Golden Celebration',
    description: 'Lujo dorado para celebraciones especiales',
    thumbnail: '/templates/golden-celebration-thumb.jpg',
    category: 'luxury'
  },
  {
    id: 'modern-editorial',
    name: 'Modern Editorial',
    description: 'Diseño editorial minimalista y sofisticado',
    thumbnail: '/templates/modern-editorial-thumb.jpg',
    category: 'minimal'
  },
  {
    id: 'garden-party',
    name: 'Garden Party',
    description: 'Fresco y natural para eventos al aire libre',
    thumbnail: '/templates/garden-party-thumb.jpg',
    category: 'nature'
  }
];

export function getTemplate(id: string) {
  return TEMPLATES.find(t => t.id === id);
}

export function getTemplatesByCategory(category: TemplateDefinition['category']) {
  return TEMPLATES.filter(t => t.category === category);
}
