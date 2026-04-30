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

export function ModernEditorial({ data }: { data: InvitationData }) {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 overflow-x-hidden font-sans">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {data.heroImage && (
          <div className="absolute inset-0">
            <Image
              src={data.heroImage}
              alt="Hero"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-stone-50/70" />
          </div>
        )}
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 py-32">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xs uppercase tracking-[0.4em] text-stone-500 mb-8"
            >
              Invitación
            </motion.p>
            
            <TextReveal splitBy="lines" delay={0.5}>
              {data.eventTitle}
            </TextReveal>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="mt-8 text-2xl md:text-3xl font-light tracking-wide text-stone-600"
            >
              {data.names}
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2 }}
              className="mt-16"
            >
              <InvitationButton href="#rsvp" variant="dark">
                Ver Invitación
              </InvitationButton>
            </motion.div>
          </div>
        </div>
        
        {/* Large decorative date */}
        <div className="absolute right-8 md:right-16 bottom-32 text-right">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-6xl md:text-8xl font-serif font-bold text-stone-200"
          >
            {data.formattedDate?.split(' ')[0] || ''}
          </motion.p>
        </div>
      </section>

      {/* Countdown */}
      {data.targetDate && (
        <section className="py-24 bg-stone-100">
          <div className="max-w-4xl mx-auto px-8">
            <CountdownTimer targetDate={data.targetDate} />
          </div>
        </section>
      )}

      {/* Personal Message */}
      {data.personalMessage && (
        <section className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-8">
            <PersonalMessage 
              message={data.personalMessage}
              hostName={data.hostName}
            />
          </div>
        </section>
      )}

      {/* Program Timeline */}
      {data.program && data.program.length > 0 && (
        <section className="py-24 bg-stone-50">
          <div className="max-w-4xl mx-auto px-8">
            <ProgramTimeline 
              program={data.program}
              dressCode={data.dressCode}
            />
          </div>
        </section>
      )}

      {/* Photo Gallery */}
      {data.photos && data.photos.length > 0 && (
        <section className="py-24 bg-stone-100">
          <div className="max-w-6xl mx-auto px-8">
            <PhotoGallery photos={data.photos} />
          </div>
        </section>
      )}

      {/* Location Map */}
      {data.location && (
        <section className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-8">
            <MapEmbed
              location={data.location.name}
              address={data.location.address}
              embedUrl={data.location.embedUrl || ''}
            />
          </div>
        </section>
      )}

      {/* RSVP Form */}
      <section id="rsvp" className="py-24 bg-stone-900 text-white">
        <div className="max-w-2xl mx-auto px-8">
          <RSVPForm eventId={data.id} />
        </div>
      </section>

      {/* Music Controls */}
      {data.music && <MusicControls src={data.music} />}
    </div>
  );
}