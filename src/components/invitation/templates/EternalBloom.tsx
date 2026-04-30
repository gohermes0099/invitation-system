'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { TextReveal } from '../ui/TextReveal';
import { CountdownTimer } from '../ui/CountdownTimer';
import { InvitationButton } from '../ui/InvitationButton';
import { PersonalMessage } from '../sections/PersonalMessage';
import { ProgramTimeline } from '../sections/ProgramTimeline';
import { PhotoGallery } from '../sections/PhotoGallery';
import { MapEmbed } from '../sections/MapEmbed';
import { RSVPForm } from '../sections/RSVPForm';
import { MusicControls } from '../sections/MusicControls';
import type { InvitationData } from '@/types/invitation';

export function EternalBloom({ data }: { data: InvitationData }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white text-rose-900 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {data.heroImage && (
          <div className="absolute inset-0">
            <Image
              src={data.heroImage}
              alt="Hero"
              fill
              className="object-cover opacity-70"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-rose-50/60 via-rose-100/40 to-rose-50/80" />
          </div>
        )}
        
        <div className="relative z-10 text-center px-6 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm uppercase tracking-[0.3em] text-rose-400 mb-4"
            >
              Wedding
            </motion.p>
            <TextReveal splitBy="words" delay={0.3}>
              {data.eventTitle}
            </TextReveal>
            <p className="mt-6 text-2xl font-light tracking-widest text-rose-600/80 italic">
              {data.names}
            </p>
            <p className="mt-4 text-rose-500/70">
              {data.formattedDate}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="mt-12"
          >
            <InvitationButton href="#rsvp" variant="outline">
              Ver Invitación
            </InvitationButton>
          </motion.div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Countdown */}
      {data.targetDate && (
        <section className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <CountdownTimer targetDate={data.targetDate} />
          </div>
        </section>
      )}

      {/* Personal Message */}
      {data.personalMessage && (
        <section className="py-24 bg-rose-50/50">
          <div className="max-w-3xl mx-auto px-6">
            <PersonalMessage 
              message={data.personalMessage}
              hostName={data.hostName}
            />
          </div>
        </section>
      )}

      {/* Program Timeline */}
      {data.program && data.program.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <ProgramTimeline 
              program={data.program}
              dressCode={data.dressCode}
            />
          </div>
        </section>
      )}

      {/* Photo Gallery */}
      {data.photos && data.photos.length > 0 && (
        <section className="py-24 bg-rose-50/30">
          <div className="max-w-6xl mx-auto px-6">
            <PhotoGallery photos={data.photos} />
          </div>
        </section>
      )}

      {/* Location Map */}
      {data.location && (
        <section className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <MapEmbed
              location={data.location.name}
              address={data.location.address}
              embedUrl={data.location.embedUrl || ''}
            />
          </div>
        </section>
      )}

      {/* RSVP Form */}
      <section id="rsvp" className="py-24 bg-rose-50/50">
        <div className="max-w-2xl mx-auto px-6">
          <RSVPForm eventId={data.id} />
        </div>
      </section>

      {/* Music Controls */}
      {data.music && <MusicControls src={data.music} />}
    </div>
  );
}
