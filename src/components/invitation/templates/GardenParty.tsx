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

export function GardenParty({ data }: { data: InvitationData }) {
  return (
    <div className="min-h-screen bg-emerald-50 text-emerald-900 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {data.heroImage && (
          <div className="absolute inset-0">
            <Image
              src={data.heroImage}
              alt="Hero"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/50 via-emerald-100/30 to-emerald-50/60" />
          </div>
        )}
        
        <div className="relative z-10 text-center px-6 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm uppercase tracking-[0.3em] text-emerald-600 mb-4"
            >
              Jardín
            </motion.p>
            
            <TextReveal splitBy="words" delay={0.5}>
              {data.eventTitle}
            </TextReveal>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="mt-6 text-2xl font-light tracking-wide text-emerald-700/80 italic"
            >
              {data.names}
            </motion.p>
            <p className="mt-4 text-emerald-600/70">
              {data.formattedDate}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 1 }}
            className="mt-12"
          >
            <InvitationButton href="#rsvp" variant="outline">
              Ver Invitación
            </InvitationButton>
          </motion.div>
        </div>
        
        {/* Decorative leaves */}
        <div className="absolute top-10 left-10 w-20 h-20 border border-emerald-300/30 rounded-full" />
        <div className="absolute bottom-20 right-10 w-32 h-32 border border-emerald-300/20 rounded-full" />
        <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-emerald-100/30 rounded-full blur-xl" />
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
        <section className="py-24 bg-emerald-50/50">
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
        <section className="py-24 bg-emerald-50/30">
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
      <section id="rsvp" className="py-24 bg-emerald-50/50">
        <div className="max-w-2xl mx-auto px-6">
          <RSVPForm eventId={data.id} />
        </div>
      </section>

      {/* Music Controls */}
      {data.music && <MusicControls src={data.music} />}
    </div>
  );
}