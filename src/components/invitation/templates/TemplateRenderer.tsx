'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CinematicNoir } from './CinematicNoir';
import { EternalBloom } from './EternalBloom';
import { GoldenCelebration } from './GoldenCelebration';
import { ModernEditorial } from './ModernEditorial';
import { GardenParty } from './GardenParty';
import type { InvitationData } from '@/types/invitation';

interface TemplateRendererProps {
  templateId: string;
  data: InvitationData;
}

const TEMPLATE_COMPONENTS: Record<string, React.ComponentType<{ data: InvitationData }>> = {
  'cinematic-noir': CinematicNoir,
  'eternal-bloom': EternalBloom,
  'golden-celebration': GoldenCelebration,
  'modern-editorial': ModernEditorial,
  'garden-party': GardenParty,
};

export function TemplateRenderer({ templateId, data }: TemplateRendererProps) {
  const TemplateComponent = TEMPLATE_COMPONENTS[templateId];

  if (!TemplateComponent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <p>Plantilla no encontrada: {templateId}</p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={templateId}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <TemplateComponent data={data} />
      </motion.div>
    </AnimatePresence>
  );
}
