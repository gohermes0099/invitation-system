import { notFound } from 'next/navigation';
import { TemplateRenderer } from '@/components/invitation/templates/TemplateRenderer';
import { TEMPLATES } from '@/components/invitation/templates/TemplateRegistry';
import type { InvitationData } from '@/types/invitation';

// Demo data - Replace with actual database query
const DEMO_INVITATION: InvitationData = {
  id: 'demo-001',
  templateId: 'cinematic-noir',
  names: 'Isabella & Santiago',
  eventTitle: 'Boda',
  formattedDate: '15 de Diciembre, 2024',
  targetDate: '2024-12-15T16:00:00Z',
  heroImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80',
  personalMessage: 'Queridos amigos y familiares, lositamos compartir con ustedes el día más especial de nuestras vidas. Su presencia haría este momento verdaderamente inolvidable.',
  hostName: 'Familia García & Familia López',
  program: [
    { time: '16:00', activity: 'Ceremonia', location: 'Parroquia de San Miguel' },
    { time: '18:00', activity: 'Cóctel de Bienvenida', location: 'Jardines del hotel' },
    { time: '19:30', activity: 'Cena y Baile', location: 'Salón Principal' },
  ],
  photos: [
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    'https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=800&q=80',
  ],
  location: {
    name: 'Hacienda Los Olivos',
    address: 'Carretera km 15, Valle de Bravo',
    embedUrl: 'https://www.google.com/maps/embed?pb=...',
  },
  music: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  dressCode: 'Formal',
  rsvpDeadline: '2024-11-15',
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  // In production, fetch from database
  return [
    { slug: 'demo' },
    ...TEMPLATES.map(t => ({ slug: t.id })),
  ];
}

export default async function InvitationPage({ params }: PageProps) {
  const { slug } = await params;
  
  // In production: fetch from database using slug
  // const invitation = await db.invitation.findUnique({ where: { slug } });
  const invitation = slug === 'demo' ? DEMO_INVITATION : { ...DEMO_INVITATION, templateId: slug };

  if (!invitation) {
    notFound();
  }

  return (
    <main>
      <TemplateRenderer 
        templateId={invitation.templateId} 
        data={invitation} 
      />
    </main>
  );
}
