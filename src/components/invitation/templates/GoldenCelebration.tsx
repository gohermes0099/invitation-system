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

export function GoldenCelebration({ data }: { data: InvitationData }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        {data.heroImage && (
          <div className="absolute inset-0">
            <Image
              src={data.heroImage}
              alt="Hero"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/80" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
          </div>
        )}
        
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Decorative lines */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="h-px w-16 bg-gradient-to-r from-transparent to-amber-400"
              />
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-amber-400 text-sm uppercase tracking-[0.3em]"
              >
                Celebración
              </motion.span>
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="h-px w-16 bg-gradient-to-l from-transparent to-amber-400"
              />
            </div>
            
            <TextReveal splitBy="words" delay={0.3}>
              {data.eventTitle}
            </TextReveal>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-6 text-3xl md:text-4xl font-light tracking-widest text-amber-300/90"
            >
              {data.names}
            </motion.p>
            <p className="mt-4 text-lg text-white/50">
              {data.formattedDate}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="mt-12"
          >
            <InvitationButton href="#rsvp" variant="golden">
              Ver Invitación
            </InvitationButton>
          </motion.div>
        </div>
        
        {/* Gold corner decorations */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-amber-400/30" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-amber-400/30" />
      </section>

      {/* Countdown */}
      {data.targetDate && (
        <section className="py-24 bg-gradient-to-b from-[#0a0a0a] to-[#111]">
          <div className="max-w-4xl mx-auto px-6">
            <CountdownTimer targetDate={data.targetDate} />
          </div>
        </section>
      )}

      {/* Personal Message */}
      {data.personalMessage && (
        <section className="py-24 bg-[#111]">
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
        <section className="py-24 bg-[#0a0a0a]">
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
        <section className="py-24 bg-[#111]">
          <div className="max-w-6xl mx-auto px-6">
            <PhotoGallery photos={data.photos} />
          </div>
        </section>
      )}

      {/* Location Map */}
      {data.location && (
        <section className="py-24 bg-[#0a0a0a]">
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
      <section id="rsvp" className="py-24 bg-[#111]">
        <div className="max-w-2xl mx-auto px-6">
          <RSVPForm eventId={data.id} />
        </div>
      </section>

      {/* Music Controls */}
      {data.music && <MusicControls src={data.music} />}
    </div>
  );
}