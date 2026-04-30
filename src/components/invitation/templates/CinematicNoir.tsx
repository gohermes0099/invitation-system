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

export function CinematicNoir({ data }: { data: InvitationData }) {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        {data.heroImage && (
          <div className="absolute inset-0">
            <Image
              src={data.heroImage}
              alt="Hero"
              fill
              className="object-cover opacity-60"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black" />
          </div>
        )}
        
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <TextReveal splitBy="chars" delay={0.3}>
              {data.eventTitle}
            </TextReveal>
            <p className="mt-6 text-xl tracking-widest text-white/70 uppercase">
              {data.names}
            </p>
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
            <InvitationButton href="#rsvp">
              Ver Invitación
            </InvitationButton>
          </motion.div>
        </div>
        
        {/* Film grain overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{ backgroundImage: 'url("data:image/svg+xml,...")' }} />
      </section>

      {/* Countdown */}
      {data.targetDate && (
        <section className="py-24 bg-gradient-to-b from-black to-neutral-950">
          <div className="max-w-4xl mx-auto px-6">
            <CountdownTimer targetDate={data.targetDate} />
          </div>
        </section>
      )}

      {/* Personal Message */}
      {data.personalMessage && (
        <section className="py-24 bg-neutral-950">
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
        <section className="py-24 bg-black">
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
        <section className="py-24 bg-neutral-950">
          <div className="max-w-6xl mx-auto px-6">
            <PhotoGallery photos={data.photos} />
          </div>
        </section>
      )}

      {/* Location Map */}
      {data.location && (
        <section className="py-24 bg-black">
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
      <section id="rsvp" className="py-24 bg-neutral-950">
        <div className="max-w-2xl mx-auto px-6">
          <RSVPForm eventId={data.id} />
        </div>
      </section>

      {/* Music Controls */}
      {data.music && <MusicControls src={data.music} />}
    </div>
  );
}