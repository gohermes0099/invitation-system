# InviteFlow - Sistema de Plantillas Web Animadas

> **Para Hermes:** Usar subagent-driven-development para implementar tarea por tarea.

**Goal:** Crear un sistema de 5 plantillas web animadas de nivel Awwwards para invitaciones de eventos, donde el usuario llena placeholders de texto, sube fotos, configura música y ve un mapa embebido.

**Architecture:** Next.js 14 con App Router, Framer Motion para animaciones, Lenis para smooth scroll, Tailwind CSS. Cada plantilla es un componente React que recibe un `InvitationData` interface y renderiza la invitación completa.

**Tech Stack:**
- Next.js 14.2.5 (App Router)
- Framer Motion 11 (animaciones)
- Lenis (smooth scroll)
- Tailwind CSS 3.4
- TypeScript 5.5
- Google Fonts (Playfair Display, DM Sans, Cormorant Garamond, Space Grotesk, etc.)
- Lucide React (iconos)

---

## FASE 0: Setup y Dependencias

### Task 0.1: Instalar dependencias de animaciones

**Files:**
- Modify: `package.json`

**Step 1: Agregar dependencias**

```json
{
  "dependencies": {
    "framer-motion": "^11.3.0",
    "lenis": "^1.1.0",
    "@studio-freight/lenis": "^1.0.0"
  }
}
```

**Step 2: Instalar**

```bash
cd /root/invitation-system && npm install framer-motion lenis
```

---

### Task 0.2: Crear estructura de carpetas

**Files:**
- Create: `src/components/invitation/templates/`
- Create: `src/components/invitation/sections/`
- Create: `src/components/invitation/ui/`
- Create: `src/types/invitation.ts`
- Create: `src/lib/animations.ts`

**Step 1: Create directories**

```bash
mkdir -p src/components/invitation/templates
mkdir -p src/components/invitation/sections
mkdir -p src/components/invitation/ui
```

---

### Task 0.3: Crear tipos TypeScript

**Files:**
- Create: `src/types/invitation.ts`

**Código:**

```typescript
export interface InvitationData {
  // Media
  headerMedia: string | null;
  galleryPhotos: string[];
  
  // Event Identity
  eventName: string;
  eventType: 'wedding' | 'quince' | 'graduation' | 'birthday' | 'corporate' | 'other';
  hostNames: string[];
  
  // When
  eventDate: string;
  eventTime: string;
  countdownActive: boolean;
  
  // Where
  eventLocation: string;
  locationAddress: string;
  mapEmbedUrl: string;
  
  // Program
  eventProgram: {
    time: string;
    activity: string;
    location?: string;
  }[];
  
  // Message
  personalMessage: string;
  dressCode?: string;
  
  // Contact
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  rsvpDeadline?: string;
  
  // Music
  backgroundMusic?: string;
  musicVolume: number;
  
  // Template
  templateId: 'cinematic-noir' | 'eternal-bloom' | 'golden-celebration' | 'modern-editorial' | 'garden-party';
  
  // Customization
  customColors?: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

export interface TemplateComponentProps {
  data: InvitationData;
  onRsvpSubmit?: (rsvp: RSVPData) => void;
}

export interface RSVPData {
  name: string;
  attending: 'yes' | 'no' | 'maybe';
  guests: number;
  message?: string;
}
```

---

### Task 0.4: Crear utilidades de animación

**Files:**
- Create: `src/lib/animations.ts`

**Código:**

```typescript
'use client';

import { cubicBezier } from 'framer-motion';

// Premium easing curves (nunca usar linear/ease)
export const EASING = {
  expoOut: cubicBezier(0.16, 1, 0.3, 1),
  quartOut: cubicBezier(0.25, 1, 0.5, 1),
  expoInOut: cubicBezier(0.87, 0, 0.13, 1),
} as const;

// Durations
export const DURATION = {
  fast: 0.3,
  normal: 0.6,
  slow: 0.8,
  verySlow: 1.2,
} as const;

// Animation variants
export const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASING.expoOut }
  }
} as const;

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION.normal, ease: EASING.expoOut }
  }
} as const;

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 }
  }
} as const;

export const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.normal, ease: EASING.expoOut }
  }
} as const;

// Text reveal animation
export const textReveal = {
  hidden: { y: '100%', opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: DURATION.slow, ease: EASING.expoOut }
  }
} as const;

// Scale animation
export const scaleIn = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: DURATION.normal, ease: EASING.quartOut }
  }
} as const;

// Slide animations
export const slideInLeft = {
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: DURATION.slow, ease: EASING.expoOut }
  }
} as const;

export const slideInRight = {
  hidden: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: DURATION.slow, ease: EASING.expoOut }
  }
} as const;
```

---

## FASE 1: Componentes UI Base

### Task 1.1: Button con Magnetic Hover

**Files:**
- Create: `src/components/invitation/ui/InvitationButton.tsx`

**Código:**

```tsx
'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface InvitationButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function InvitationButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className
}: InvitationButtonProps) {
  const baseStyles = 'relative px-8 py-4 font-medium tracking-wide transition-colors duration-300';
  
  const variants = {
    primary: 'bg-white text-black hover:bg-opacity-90',
    secondary: 'bg-transparent text-white border border-white/30 hover:bg-white/10',
    outline: 'border-2 border-current hover:bg-current hover:text-inverse'
  };
  
  const sizes = {
    sm: 'text-sm px-6 py-3',
    md: 'text-base px-8 py-4',
    lg: 'text-lg px-10 py-5'
  };

  return (
    <motion.button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
```

---

### Task 1.2: TextReveal - Texto que se revela

**Files:**
- Create: `src/components/invitation/ui/TextReveal.tsx`

**Código:**

```tsx
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  splitBy?: 'words' | 'lines' | 'chars';
}

export function TextReveal({
  children,
  className,
  delay = 0,
  splitBy = 'words'
}: TextRevealProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'end 0.6']
  });

  const elements = splitBy === 'chars' 
    ? children.split('') 
    : children.split(splitBy === 'words' ? ' ' : '\n').filter(Boolean);

  const container = {
    hidden: {},
    visible: {
      transition: { 
        staggerChildren: 0.05,
        delayChildren: delay
      }
    }
  };

  const item = {
    hidden: { y: '100%', opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {elements.map((el, i) => (
          <span key={i} className="inline-block overflow-hidden">
            <motion.span 
              variants={item} 
              className="inline-block"
              style={{ display: el === '\n' ? 'block' : 'inline-block', height: el === '\n' ? '0.5em' : 'auto' }}
            >
              {el}
              {splitBy === 'words' && ' '}
            </motion.span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
```

---

### Task 1.3: CountdownTimer

**Files:**
- Create: `src/components/invitation/ui/CountdownTimer.tsx`

**Código:**

```tsx
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CountdownTimerProps {
  targetDate: string;
  className?: string;
}

interface TimeUnit {
  value: number;
  label: string;
}

function FlipCard({ value, label }: TimeUnit) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-16 h-20 md:w-24 md:h-28 overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={value}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm rounded-lg border border-white/20"
          >
            <span className="text-4xl md:text-5xl font-bold text-white">
              {value.toString().padStart(2, '0')}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-xs md:text-sm uppercase tracking-widest text-white/60">
        {label}
      </span>
    </div>
  );
}

export function CountdownTimer({ targetDate, className }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const diff = Math.max(0, target - now);

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className={className}>
      <div className="flex gap-4 md:gap-8 justify-center">
        <FlipCard value={timeLeft.days} label="Días" />
        <FlipCard value={timeLeft.hours} label="Horas" />
        <FlipCard value={timeLeft.minutes} label="Min" />
        <FlipCard value={timeLeft.seconds} label="Seg" />
      </div>
    </div>
  );
}
```

---

### Task 1.4: MapEmbed

**Files:**
- Create: `src/components/invitation/sections/MapEmbed.tsx`

**Código:**

```tsx
'use client';

import { motion } from 'framer-motion';
import { MapPin, ExternalLink } from 'lucide-react';

interface MapEmbedProps {
  location: string;
  address: string;
  embedUrl: string;
  className?: string;
}

export function MapEmbed({ location, address, embedUrl, className }: MapEmbedProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
        <iframe
          src={embedUrl}
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full"
        />
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <MapPin className="w-5 h-5 text-white/60" />
        <div className="text-center">
          <p className="text-lg font-medium text-white">{location}</p>
          <p className="text-sm text-white/60">{address}</p>
        </div>
      </div>
      {embedUrl && (
        <div className="mt-4 text-center">
          <a
            href={embedUrl.replace('/embed?', '/dir/?')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/80 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Ver en Google Maps
          </a>
        </div>
      )}
    </motion.div>
  );
}
```

---

### Task 1.5: ProgramTimeline

**Files:**
- Create: `src/components/invitation/sections/ProgramTimeline.tsx`

**Código:**

```tsx
'use client';

import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { Clock, MapPin } from 'lucide-react';

interface ProgramItem {
  time: string;
  activity: string;
  location?: string;
}

interface ProgramTimelineProps {
  program: ProgramItem[];
  title?: string;
  dressCode?: string;
  className?: string;
}

export function ProgramTimeline({ 
  program, 
  title = 'Programa',
  dressCode,
  className 
}: ProgramTimelineProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
    >
      <motion.h2 
        variants={staggerItem}
        className="text-3xl md:text-4xl font-serif text-center mb-12 text-white"
      >
        {title}
      </motion.h2>
      
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-white/40 via-white/20 to-transparent" />
        
        <div className="space-y-8">
          {program.map((item, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              className="relative flex items-start gap-6 md:gap-0"
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white shadow-lg shadow-white/30 z-10" />
              
              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'}`}>
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-white/60" />
                    <span className="text-sm font-medium text-white/80">{item.time}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{item.activity}</h3>
                  {item.location && (
                    <div className="flex items-center gap-2 text-sm text-white/50">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {dressCode && (
        <motion.div
          variants={staggerItem}
          className="mt-12 text-center"
        >
          <span className="text-white/40 text-sm uppercase tracking-widest">Código de Vestimenta</span>
          <p className="mt-2 text-xl font-medium text-white">{dressCode}</p>
        </motion.div>
      )}
    </motion.div>
  );
}
```

---

### Task 1.6: PhotoGallery

**Files:**
- Create: `src/components/invitation/sections/PhotoGallery.tsx`

**Código:**

```tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface PhotoGalleryProps {
  photos: string[];
  title?: string;
  className?: string;
}

export function PhotoGallery({ photos, title = 'Nuestra Historia', className }: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);
  
  const goNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % photos.length);
    }
  };
  
  const goPrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
    }
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
    >
      <motion.h2 
        variants={staggerItem}
        className="text-3xl md:text-4xl font-serif text-center mb-12 text-white"
      >
        {title}
      </motion.h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map((photo, index) => (
          <motion.div
            key={index}
            variants={staggerItem}
            className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
            onClick={() => openLightbox(index)}
          >
            <Image
              src={photo}
              alt={`Foto ${index + 1}`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
          </motion.div>
        ))}
      </div>
      
      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 p-2 text-white/60 hover:text-white"
              onClick={closeLightbox}
            >
              <X className="w-8 h-8" />
            </button>
            
            <button
              className="absolute left-4 p-2 text-white/60 hover:text-white"
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            
            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={photos[selectedIndex]}
                alt={`Foto ${selectedIndex + 1}`}
                fill
                className="object-contain"
              />
            </motion.div>
            
            <button
              className="absolute right-4 p-2 text-white/60 hover:text-white"
              onClick={(e) => { e.stopPropagation(); goNext(); }}
            >
              <ChevronRight className="w-8 h-8" />
            </button>
            
            <div className="absolute bottom-4 text-white/60 text-sm">
              {selectedIndex + 1} / {photos.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
```

---

### Task 1.7: MusicControls

**Files:**
- Create: `src/components/invitation/sections/MusicControls.tsx`

**Código:**

```tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface MusicControlsProps {
  src?: string;
  defaultVolume?: number;
  className?: string;
}

export function MusicControls({ 
  src, 
  defaultVolume = 50,
  className 
}: MusicControlsProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(defaultVolume);
  const [isVisible, setIsVisible] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (src) {
      setIsVisible(true);
      audioRef.current = new Audio(src);
      audioRef.current.loop = true;
      audioRef.current.volume = volume / 100;
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [src, volume]);

  const togglePlay = async () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      try {
        await audioRef.current.play();
      } catch (err) {
        console.log('Autoplay blocked');
      }
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (volume > 0) {
      audioRef.current.volume = 0;
      setVolume(0);
    } else {
      audioRef.current.volume = defaultVolume / 100;
      setVolume(defaultVolume);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
    }
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed bottom-6 right-6 z-40 ${className}`}
    >
      <div className="bg-black/50 backdrop-blur-md rounded-full px-4 py-3 border border-white/10 flex items-center gap-3">
        <button
          onClick={togglePlay}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
          aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
        >
          <Music className={`w-5 h-5 text-white ${isPlaying ? 'animate-pulse' : ''}`} />
        </button>
        
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={handleVolumeChange}
          className="w-20 h-1 bg-white/20 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
        />
        
        <button
          onClick={toggleMute}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
          aria-label={volume === 0 ? 'Activar sonido' : 'Silenciar'}
        >
          {volume === 0 ? (
            <VolumeX className="w-5 h-5 text-white/60" />
          ) : (
            <Volume2 className="w-5 h-5 text-white" />
          )}
        </button>
      </div>
    </motion.div>
  );
}
```

---

### Task 1.8: PersonalMessage

**Files:**
- Create: `src/components/invitation/sections/PersonalMessage.tsx`

**Código:**

```tsx
'use client';

import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/animations';

interface PersonalMessageProps {
  message: string;
  hostNames: string[];
  className?: string;
}

export function PersonalMessage({ 
  message, 
  hostNames,
  className 
}: PersonalMessageProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
    >
      <motion.div variants={staggerItem} className="text-center max-w-2xl mx-auto">
        <motion.p className="text-lg md:text-xl leading-relaxed text-white/80 italic mb-8">
          "{message}"
        </motion.p>
        
        <div className="mt-12">
          <p className="text-sm uppercase tracking-widest text-white/40 mb-4">
            Con cariño
          </p>
          <p className="text-2xl md:text-3xl font-serif text-white">
            {hostNames.join(' & ')}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
```

---

### Task 1.9: RSVPForm

**Files:**
- Create: `src/components/invitation/sections/RSVPForm.tsx`

**Código:**

```tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';
import { Check } from 'lucide-react';

interface RSVPFormProps {
  contactEmail?: string;
  contactPhone?: string;
  rsvpDeadline?: string;
  onSubmit?: (data: RSVPData) => void;
  className?: string;
}

interface RSVPData {
  name: string;
  attending: 'yes' | 'no' | 'maybe';
  guests: number;
  message?: string;
}

export function RSVPForm({ 
  contactEmail,
  contactPhone,
  rsvpDeadline,
  onSubmit,
  className 
}: RSVPFormProps) {
  const [formData, setFormData] = useState<RSVPData>({
    name: '',
    attending: 'yes',
    guests: 1,
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setIsSubmitted(true);
    onSubmit?.(formData);
  };

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
    >
      <motion.h2 
        className="text-3xl md:text-4xl font-serif text-center mb-8 text-white"
      >
        Confirma tu Asistencia
      </motion.h2>
      
      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-20 h-20 mx-auto bg-green-500/20 rounded-full flex items-center justify-center mb-6"
            >
              <Check className="w-10 h-10 text-green-400" />
            </motion.div>
            <h3 className="text-2xl font-medium text-white mb-2">¡Gracias!</h3>
            <p className="text-white/60">Tu respuesta ha sido enviada.</p>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto space-y-6"
          >
            <div>
              <label className="block text-sm uppercase tracking-widest text-white/40 mb-2">
                Nombre completo
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/50 transition-colors"
                placeholder="Tu nombre"
              />
            </div>
            
            <div>
              <label className="block text-sm uppercase tracking-widest text-white/40 mb-4">
                ¿Asistirás?
              </label>
              <div className="grid grid-cols-3 gap-4">
                {(['yes', 'no', 'maybe'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFormData({ ...formData, attending: option })}
                    className={`py-3 rounded-lg border transition-all ${
                      formData.attending === option
                        ? 'bg-white text-black border-white'
                        : 'border-white/20 text-white/60 hover:border-white/40'
                    }`}
                  >
                    {option === 'yes' ? 'Sí' : option === 'no' ? 'No' : 'Tal vez'}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm uppercase tracking-widest text-white/40 mb-2">
                Número de invitados
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/50 transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-sm uppercase tracking-widest text-white/40 mb-2">
                Mensaje (opcional)
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={3}
                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/50 transition-colors resize-none"
                placeholder="Deja un mensaje para los anfitriones..."
              />
            </div>
            
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-white text-black font-medium rounded-lg hover:bg-white/90 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Enviando...' : 'Enviar RSVP'}
            </motion.button>
            
            {(contactEmail || contactPhone) && (
              <div className="text-center text-sm text-white/40 pt-4">
                <p>¿Dudas? Contáctanos:</p>
                <p>{contactPhone}</p>
                <p>{contactEmail}</p>
              </div>
            )}
            
            {rsvpDeadline && (
              <p className="text-center text-xs text-white/30 pt-2">
                Confirma antes del {rsvpDeadline}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
```

---

## FASE 2: Plantillas

### Task 2.1: Template - Cinematic Noir (Premium Dark)

**Files:**
- Create: `src/components/invitation/templates/CinematicNoir.tsx`

**Código:**

```tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { TemplateComponentProps } from '@/types/invitation';
import { TextReveal } from '@/components/invitation/ui/TextReveal';
import { CountdownTimer } from '@/components/invitation/ui/CountdownTimer';
import { MapEmbed } from '@/components/invitation/sections/MapEmbed';
import { ProgramTimeline } from '@/components/invitation/sections/ProgramTimeline';
import { PhotoGallery } from '@/components/invitation/sections/PhotoGallery';
import { PersonalMessage } from '@/components/invitation/sections/PersonalMessage';
import { RSVPForm } from '@/components/invitation/sections/RSVPForm';
import { MusicControls } from '@/components/invitation/sections/MusicControls';

export function CinematicNoir({ data }: TemplateComponentProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        {/* Background Media */}
        <div className="absolute inset-0">
          {data.headerMedia ? (
            <Image
              src={data.headerMedia}
              alt="Header"
              fill
              className="object-cover opacity-60"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/50" />
        </div>
        
        {/* Content */}
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <TextReveal 
              className="text-6xl md:text-8xl lg:text-9xl font-serif tracking-tight mb-4"
              delay={0.5}
            >
              {data.eventName}
            </TextReveal>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-6"
          >
            <p className="text-xl md:text-2xl tracking-widest text-white/60">
              {data.hostNames.join(' & ')}
            </p>
            <p className="mt-2 text-lg text-white/40">
              {data.eventDate} • {data.eventTime}
            </p>
          </motion.div>
          
          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
            >
              <div className="w-1 h-2 bg-white/50 rounded-full" />
            </motion.div>
          </motion.div>
        </div>
        
        {/* Decorative gold line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a227] to-transparent"
        />
      </section>
      
      {/* Countdown Section */}
      {data.countdownActive && (
        <section className="py-24 bg-[#0a0a0a]">
          <CountdownTimer 
            targetDate={data.eventDate}
            className="text-center"
          />
        </section>
      )}
      
      {/* Where Section */}
      <section className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest text-[#c9a227] mb-12 text-center"
          >
            Ubicación
          </motion.h2>
          
          <MapEmbed
            location={data.eventLocation}
            address={data.locationAddress}
            embedUrl={data.mapEmbedUrl}
          />
        </div>
      </section>
      
      {/* Program Section */}
      {data.eventProgram.length > 0 && (
        <section className="py-24 px-6 bg-[#0a0a0a]">
          <ProgramTimeline 
            program={data.eventProgram}
            dressCode={data.dressCode}
          />
        </section>
      )}
      
      {/* Gallery Section */}
      {data.galleryPhotos.length > 0 && (
        <section className="py-24 px-6 bg-[#0a0a0a]">
          <PhotoGallery photos={data.galleryPhotos} />
        </section>
      )}
      
      {/* Message Section */}
      {data.personalMessage && (
        <section className="py-24 px-6 bg-[#0a0a0a]">
          <PersonalMessage 
            message={data.personalMessage}
            hostNames={data.hostNames}
          />
        </section>
      )}
      
      {/* RSVP Section */}
      <section className="py-24 px-6 bg-[#1a1a1a]">
        <RSVPForm
          contactEmail={data.contactEmail}
          contactPhone={data.contactPhone}
          rsvpDeadline={data.rsvpDeadline}
        />
      </section>
      
      {/* Footer */}
      <footer className="py-12 bg-[#0a0a0a] text-center">
        <p className="text-white/20 text-sm">
          Creado con InviteFlow
        </p>
      </footer>
      
      {/* Music Controls */}
      <MusicControls 
        src={data.backgroundMusic}
        defaultVolume={data.musicVolume}
      />
    </div>
  );
}
```

---

### Task 2.2: Template - Eternal Bloom (Bodas)

**Files:**
- Create: `src/components/invitation/templates/EternalBloom.tsx`

**Código:**

```tsx
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { TemplateComponentProps } from '@/types/invitation';
import { CountdownTimer } from '@/components/invitation/ui/CountdownTimer';
import { MapEmbed } from '@/components/invitation/sections/MapEmbed';
import { ProgramTimeline } from '@/components/invitation/sections/ProgramTimeline';
import { PhotoGallery } from '@/components/invitation/sections/PhotoGallery';
import { PersonalMessage } from '@/components/invitation/sections/PersonalMessage';
import { RSVPForm } from '@/components/invitation/sections/RSVPForm';
import { MusicControls } from '@/components/invitation/sections/MusicControls';
import { fadeInUp } from '@/lib/animations';

export function EternalBloom({ data }: TemplateComponentProps) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen bg-[#fdf8f5] text-[#2d2d2d] overflow-x-hidden">
      {/* Floating petals animation */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 bg-[#e8d5c4] rounded-full opacity-30"
            initial={{ 
              x: `${20 + i * 15}%`, 
              y: '-10%',
              rotate: 0
            }}
            animate={{ 
              y: '110vh',
              rotate: 360
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 2
            }}
          />
        ))}
      </div>
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background with parallax */}
        <motion.div style={{ y }} className="absolute inset-0">
          {data.headerMedia ? (
            <Image
              src={data.headerMedia}
              alt="Header"
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#fdf8f5] via-[#e8d5c4] to-[#d4a5a5]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#fdf8f5] via-[#fdf8f5]/30 to-transparent" />
        </motion.div>
        
        {/* Content */}
        <motion.div 
          style={{ opacity }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-sm uppercase tracking-[0.3em] text-[#7d8471] mb-6"
          >
            {data.eventType === 'wedding' ? 'Boda' : 'Celebración'}
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-[#2d2d2d] mb-4"
          >
            {data.eventName}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-2xl md:text-3xl font-light text-[#7d8471] italic mt-8"
          >
            {data.hostNames.join(' & ')}
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-4 text-lg text-[#2d2d2d]/60"
          >
            {data.eventDate} • {data.eventTime}
          </motion.p>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-5 h-8 border-2 border-[#7d8471]/50 rounded-full flex justify-center pt-1.5"
          >
            <motion.div 
              animate={{ height: [6, 12, 6] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-0.5 bg-[#7d8471]/50 rounded-full"
            />
          </motion.div>
        </motion.div>
      </section>
      
      {/* Countdown */}
      {data.countdownActive && (
        <section className="py-20 px-6 bg-[#fdf8f5]">
          <CountdownTimer 
            targetDate={data.eventDate}
            className="[&_.text-white]:text-[#2d2d2d] [&_.text-white\/60]:text-[#2d2d2d]/60 [&_.bg-white\/10]:bg-[#e8d5c4]/30 [&_.border-white\/20]:border-[#7d8471]/20 [&_.rounded-lg]:rounded-xl"
          />
        </section>
      )}
      
      {/* Where */}
      <section className="py-20 px-6 bg-[#fdf8f5]">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-sm uppercase tracking-widest text-[#7d8471] mb-12 text-center"
        >
          Ubicación
        </motion.h2>
        
        <MapEmbed
          location={data.eventLocation}
          address={data.locationAddress}
          embedUrl={data.mapEmbedUrl}
          className="[&_.text-white]:text-[#2d2d2d] [&_.text-white\/60]:text-[#2d2d2d]/60 [&_.border-white\/10]:border-[#7d8471]/20 [&_iframe]:rounded-2xl [&_.bg-white\/5]:bg-[#e8d5c4]/20 [&_.rounded-xl]:rounded-2xl"
        />
      </section>
      
      {/* Program */}
      {data.eventProgram.length > 0 && (
        <section className="py-20 px-6 bg-[#e8d5c4]/20">
          <ProgramTimeline 
            program={data.eventProgram}
            title="Programa del Día"
            dressCode={data.dressCode}
            className="[&_.text-white]:text-[#2d2d2d] [&_.text-white\/40]:text-[#2d2d2d]/40 [&_.text-white\/50]:text-[#2d2d2d]/50 [&_.text-white\/80]:text-[#2d2d2d]/80 [&_.bg-white\/5]:bg-white/50 [&_.border-white\/10]:border-[#7d8471]/20 [&_.rounded-xl]:rounded-xl [&_.shadow-lg]:shadow-none"
          />
        </section>
      )}
      
      {/* Gallery */}
      {data.galleryPhotos.length > 0 && (
        <section className="py-20 px-6 bg-[#fdf8f5]">
          <PhotoGallery 
            photos={data.galleryPhotos}
            title="Momentos Juntos"
            className="[&_.text-white]:text-[#2d2d2d] [&_.rounded-lg]:rounded-xl"
          />
        </section>
      )}
      
      {/* Message */}
      {data.personalMessage && (
        <section className="py-20 px-6 bg-[#d4a5a5]/10">
          <PersonalMessage 
            message={data.personalMessage}
            hostNames={data.hostNames}
            className="[&_.text-white\/80]:text-[#2d2d2d]/80 [&_.text-white]:text-[#2d2d2d]"
          />
        </section>
      )}
      
      {/* RSVP */}
      <section className="py-20 px-6 bg-[#fdf8f5]">
        <RSVPForm
          contactEmail={data.contactEmail}
          contactPhone={data.contactPhone}
          rsvpDeadline={data.rsvpDeadline}
          className="[&_.text-white]:text-[#2d2d2d] [&_.bg-white\/5]:bg-[#e8d5c4]/20 [&_.border-white\/20]:border-[#7d8471]/30 [&_.text-white\/40]:text-[#2d2d2d]/40 [&_.text-white\/60]:text-[#2d2d2d]/60 [&_.placeholder-white\/30]::placeholder:text-[#2d2d2d]/30 [&_.rounded-lg]:rounded-xl"
        />
      </section>
      
      {/* Footer */}
      <footer className="py-12 bg-[#e8d5c4]/30 text-center">
        <p className="text-[#7d8471] text-sm">
          Creado con InviteFlow
        </p>
      </footer>
      
      <MusicControls 
        src={data.backgroundMusic}
        defaultVolume={data.musicVolume}
      />
    </div>
  );
}
```

---

### Task 2.3: Template - Golden Celebration (XV Años)

**Files:**
- Create: `src/components/invitation/templates/GoldenCelebration.tsx`

**Código:**

```tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { TemplateComponentProps } from '@/types/invitation';
import { CountdownTimer } from '@/components/invitation/ui/CountdownTimer';
import { MapEmbed } from '@/components/invitation/sections/MapEmbed';
import { ProgramTimeline } from '@/components/invitation/sections/ProgramTimeline';
import { PhotoGallery } from '@/components/invitation/sections/PhotoGallery';
import { PersonalMessage } from '@/components/invitation/sections/PersonalMessage';
import { RSVPForm } from '@/components/invitation/sections/RSVPForm';
import { MusicControls } from '@/components/invitation/sections/MusicControls';
import { staggerContainer, staggerItem } from '@/lib/animations';

export function GoldenCelebration({ data }: TemplateComponentProps) {
  return (
    <div className="min-h-screen bg-[#1a1a2e] text-white overflow-x-hidden relative">
      {/* Animated stars background */}
      <div className="fixed inset-0 pointer-events-none">
        <canvas id="stars-canvas" className="w-full h-full" />
      </div>
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          {data.headerMedia ? (
            <Image
              src={data.headerMedia}
              alt="Header"
              fill
              className="object-cover opacity-70"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#1a1a2e] via-[#2a2a4e] to-[#1a1a2e]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e]/50 via-transparent to-[#1a1a2e]" />
        </div>
        
        {/* Starburst effect */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.3, scale: 1 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="w-[800px] h-[800px] bg-gradient-to-br from-[#ffd700]/20 via-transparent to-transparent rounded-full blur-3xl" />
        </motion.div>
        
        {/* Content */}
        <div className="relative z-10 text-center px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.p
              variants={staggerItem}
              className="text-sm uppercase tracking-[0.4em] text-[#ffd700]"
            >
              {data.eventType === 'quince' ? 'Mis XV Años' : 'Celebración'}
            </motion.p>
            
            <motion.h1
              variants={staggerItem}
              className="text-6xl md:text-8xl lg:text-9xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] via-[#ffec8b] to-[#ffd700]"
              style={{ textShadow: '0 0 80px rgba(255, 215, 0, 0.5)' }}
            >
              {data.eventName}
            </motion.h1>
            
            <motion.p
              variants={staggerItem}
              className="text-2xl md:text-3xl text-white/80"
            >
              {data.hostNames[0]}
            </motion.p>
            
            <motion.div
              variants={staggerItem}
              className="pt-8 space-y-2"
            >
              <p className="text-xl text-[#ffd700]">{data.eventDate}</p>
              <p className="text-lg text-white/60">{data.eventTime}</p>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Sparkle effects */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#ffd700] rounded-full"
            initial={{ 
              x: `${20 + i * 15}%`, 
              y: `${30 + (i % 3) * 20}%`,
              scale: 0
            }}
            animate={{ 
              scale: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.5
            }}
          />
        ))}
      </section>
      
      {/* Countdown */}
      {data.countdownActive && (
        <section className="py-20 px-6 bg-[#1a1a2e]">
          <CountdownTimer 
            targetDate={data.eventDate}
            className="[&_.bg-gradient-to-b]:bg-gradient-to-b [&_.from-white\/10]:from-[#ffd700]/20 [&_.to-white\/5]:to-[#ffd700]/10 [&_.border-white\/20]:border-[#ffd700]/30 [&_.text-white]:text-[#ffd700] [&_.text-white\/60]:text-[#ffd700]/60"
          />
        </section>
      )}
      
      {/* Where */}
      <section className="py-20 px-6 bg-[#1a1a2e]">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-widest text-[#ffd700] mb-12 text-center"
        >
          Ubicación
        </motion.h2>
        
        <MapEmbed
          location={data.eventLocation}
          address={data.locationAddress}
          embedUrl={data.mapEmbedUrl}
          className="[&_.border-white\/10]:border-[#ffd700]/20 [&_iframe]:rounded-2xl"
        />
      </section>
      
      {/* Program */}
      {data.eventProgram.length > 0 && (
        <section className="py-20 px-6 bg-gradient-to-b from-[#1a1a2e] to-[#2a2a4e]">
          <ProgramTimeline 
            program={data.eventProgram}
            title="Programa de la Noche"
            dressCode={data.dressCode}
            className="[&_.bg-white\/5]:bg-[#ffd700]/10 [&_.border-white\/10]:border-[#ffd700]/20 [&_.rounded-xl]:rounded-xl [&_.shadow-lg]:shadow-[#ffd700]/20 [&_.text-white\/40]:text-[#ffd700]/60"
          />
        </section>
      )}
      
      {/* Gallery */}
      {data.galleryPhotos.length > 0 && (
        <section className="py-20 px-6 bg-[#1a1a2e]">
          <PhotoGallery 
            photos={data.galleryPhotos}
            title="Mis Momentos"
            className="[&_.rounded-lg]:rounded-xl [&_.group-hover\:bg-black\/30]:hover:bg-[#ffd700]/20"
          />
        </section>
      )}
      
      {/* Message */}
      {data.personalMessage && (
        <section className="py-20 px-6 bg-gradient-to-b from-[#2a2a4e] to-[#1a1a2e]">
          <PersonalMessage 
            message={data.personalMessage}
            hostNames={data.hostNames}
          />
        </section>
      )}
      
      {/* RSVP */}
      <section className="py-20 px-6 bg-[#1a1a2e]">
        <RSVPForm
          contactEmail={data.contactEmail}
          contactPhone={data.contactPhone}
          rsvpDeadline={data.rsvpDeadline}
          className="[&_.bg-white\/5]:bg-[#ffd700]/10 [&_.border-white\/20]:border-[#ffd700]/30 [&_.text-white\/40]:text-[#ffd700]/60 [&_.text-white\/60]:text-[#ffd700]/80 [&_.placeholder-white\/30]::placeholder:text-white/30 [&_.rounded-lg]:rounded-xl"
        />
      </section>
      
      {/* Footer */}
      <footer className="py-12 bg-[#1a1a2e] text-center border-t border-[#ffd700]/10">
        <p className="text-[#ffd700]/40 text-sm">
          Creado con InviteFlow ✨
        </p>
      </footer>
      
      <MusicControls 
        src={data.backgroundMusic}
        defaultVolume={data.musicVolume}
      />
    </div>
  );
}
```

---

### Task 2.4: Template - Modern Editorial (Corporativo/Graduación)

**Files:**
- Create: `src/components/invitation/templates/ModernEditorial.tsx`

**Código:**

```tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { TemplateComponentProps } from '@/types/invitation';
import { CountdownTimer } from '@/components/invitation/ui/CountdownTimer';
import { MapEmbed } from '@/components/invitation/sections/MapEmbed';
import { ProgramTimeline } from '@/components/invitation/sections/ProgramTimeline';
import { PhotoGallery } from '@/components/invitation/sections/PhotoGallery';
import { PersonalMessage } from '@/components/invitation/sections/PersonalMessage';
import { RSVPForm } from '@/components/invitation/sections/RSVPForm';
import { MusicControls } from '@/components/invitation/sections/MusicControls';
import { staggerContainer, staggerItem, fadeInUp } from '@/lib/animations';
import { MapPin, Calendar, Clock, Users } from 'lucide-react';

export function ModernEditorial({ data }: TemplateComponentProps) {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-bold text-xl tracking-tight">InviteFlow</span>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {data.eventDate}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {data.eventLocation}
            </span>
          </div>
        </div>
      </nav>
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={staggerItem}>
              <p className="text-sm uppercase tracking-widest text-[#0066ff] mb-4">
                {data.eventType === 'corporate' ? 'Evento Corporativo' : 
                 data.eventType === 'graduation' ? 'Graduación' : 'Evento'}
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none mb-6">
                {data.eventName}
              </h1>
              <p className="text-xl text-gray-500 mb-8">
                Organizado por {data.hostNames.join(', ')}
              </p>
              
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  {data.eventDate}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-4 h-4" />
                  {data.eventTime}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  {data.eventLocation}
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              variants={staggerItem}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100"
            >
              {data.headerMedia ? (
                <Image
                  src={data.headerMedia}
                  alt="Header"
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <span className="text-gray-400">Imagen del evento</span>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>
      
      {/* Countdown */}
      {data.countdownActive && (
        <section className="py-16 px-6 bg-[#f5f5f5]">
          <div className="max-w-4xl mx-auto">
            <CountdownTimer 
              targetDate={data.eventDate}
              className="[&_.bg-gradient-to-b]:bg-white [&_.from-white\/10]:from-gray-100 [&_.to-white\/5]:to-white [&_.border-white\/20]:border-gray-200 [&_.text-white]:text-black [&_.text-white\/60]:text-gray-500 [&_.rounded-lg]:rounded-xl [&_.shadow-lg]:shadow-sm"
            />
          </div>
        </section>
      )}
      
      {/* Where */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest text-[#0066ff] mb-8"
          >
            Ubicación
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <MapEmbed
              location={data.eventLocation}
              address={data.locationAddress}
              embedUrl={data.mapEmbedUrl}
              className="[&_.border-white\/10]:border-gray-200 [&_iframe]:rounded-xl"
            />
            
            <div className="space-y-6">
              <h3 className="text-3xl font-bold">{data.eventLocation}</h3>
              <p className="text-gray-500">{data.locationAddress}</p>
              
              {data.mapEmbedUrl && (
                <a
                  href={data.mapEmbedUrl.replace('/embed?', '/dir/?')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#0066ff] hover:underline"
                >
                  <MapPin className="w-4 h-4" />
                  Abrir en Google Maps
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
      
      {/* Program */}
      {data.eventProgram.length > 0 && (
        <section className="py-20 px-6 bg-[#f5f5f5]">
          <ProgramTimeline 
            program={data.eventProgram}
            title="Agenda"
            dressCode={data.dressCode}
            className="[&_.bg-white\/5]:bg-white [&_.border-white\/10]:border-gray-200 [&_.rounded-xl]:rounded-xl [&_.shadow-lg]:shadow-sm [&_.text-white]:text-black [&_.text-white\/40]:text-gray-400 [&_.text-white\/50]:text-gray-500 [&_.text-white\/80]:text-gray-600"
          />
        </section>
      )}
      
      {/* Gallery */}
      {data.galleryPhotos.length > 0 && (
        <section className="py-20 px-6 bg-white">
          <PhotoGallery 
            photos={data.galleryPhotos}
            title="Galería"
            className="[&_.rounded-lg]:rounded-xl [&_.group-hover\:bg-black\/30]:hover:bg-black/5"
          />
        </section>
      )}
      
      {/* Message */}
      {data.personalMessage && (
        <section className="py-20 px-6 bg-[#f5f5f5]">
          <PersonalMessage 
            message={data.personalMessage}
            hostNames={data.hostNames}
            className="[&_.text-white\/80]:text-gray-600 [&_.text-white]:text-black"
          />
        </section>
      )}
      
      {/* RSVP */}
      <section className="py-20 px-6 bg-white">
        <RSVPForm
          contactEmail={data.contactEmail}
          contactPhone={data.contactPhone}
          rsvpDeadline={data.rsvpDeadline}
          className="[&_.bg-white\/5]:bg-gray-50 [&_.border-white\/20]:border-gray-200 [&_.text-white\/40]:text-gray-400 [&_.text-white\/60]:text-gray-500 [&_.placeholder-white\/30]::placeholder:text-gray-400/50 [&_.rounded-lg]:rounded-xl"
        />
      </section>
      
      {/* Footer */}
      <footer className="py-12 bg-black text-white text-center">
        <p className="text-gray-400 text-sm">
          Creado con InviteFlow
        </p>
      </footer>
      
      <MusicControls 
        src={data.backgroundMusic}
        defaultVolume={data.musicVolume}
      />
    </div>
  );
}
```

---

### Task 2.5: Template - Garden Party (Cumpleaños/Bodas)

**Files:**
- Create: `src/components/invitation/templates/GardenParty.tsx`

**ódigo:**

```tsx
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { TemplateComponentProps } from '@/types/invitation';
import { CountdownTimer } from '@/components/invitation/ui/CountdownTimer';
import { MapEmbed } from '@/components/invitation/sections/MapEmbed';
import { ProgramTimeline } from '@/components/invitation/sections/ProgramTimeline';
import { PhotoGallery } from '@/components/invitation/sections/PhotoGallery';
import { PersonalMessage } from '@/components/invitation/sections/PersonalMessage';
import { RSVPForm } from '@/components/invitation/sections/RSVPForm';
import { MusicControls } from '@/components/invitation/sections/MusicControls';
import { staggerContainer, staggerItem } from '@/lib/animations';

export function GardenParty({ data }: TemplateComponentProps) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <div className="min-h-screen bg-[#f0f7f4] text-[#2c3e2d] overflow-x-hidden">
      {/* Floating leaves */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-6 h-6 bg-[#a8c5a8]/20 rounded-full"
            initial={{ 
              x: `${10 + i * 12}%`, 
              y: '-5%',
              rotate: 0
            }}
            animate={{ 
              y: '105vh',
              rotate: 360,
              x: `${15 + (i % 2 === 0 ? 5 : -5)}%`
            }}
            transition={{
              duration: 20 + i * 3,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 1.5
            }}
          />
        ))}
      </div>
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen overflow-hidden">
        <motion.div 
          style={{ y, scale }}
          className="absolute inset-0"
        >
          {data.headerMedia ? (
            <Image
              src={data.headerMedia}
              alt="Header"
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#f0f7f4] via-[#a8c5a8]/30 to-[#d4a5a5]/30" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#f0f7f4] via-[#f0f7f4]/20 to-transparent" />
        </motion.div>
        
        <div className="relative z-10 min-h-screen flex flex-col justify-end pb-20 px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.p
              variants={staggerItem}
              className="text-sm uppercase tracking-[0.3em] text-[#e07b53] mb-4"
            >
              {data.eventType === 'birthday' ? 'Cumpleaños' : 
               data.eventType === 'wedding' ? 'Boda' : 'Celebración'}
            </motion.p>
            
            <motion.h1
              variants={staggerItem}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
            >
              {data.eventName}
            </motion.h1>
            
            <motion.p
              variants={staggerItem}
              className="text-2xl text-[#7d8471]"
            >
              {data.hostNames.join(' & ')}
            </motion.p>
            
            <motion.div
              variants={staggerItem}
              className="mt-8 flex flex-wrap gap-6 text-[#2c3e2d]/70"
            >
              <span className="text-lg">{data.eventDate}</span>
              <span className="text-lg">•</span>
              <span className="text-lg">{data.eventTime}</span>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-[#7d8471]/40 rounded-full flex justify-center pt-2"
          >
            <motion.div 
              animate={{ height: [8, 14, 8] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-0.5 bg-[#7d8471]/50 rounded-full"
            />
          </motion.div>
        </motion.div>
      </section>
      
      {/* Countdown */}
      {data.countdownActive && (
        <section className="py-20 px-6 bg-[#f0f7f4]">
          <CountdownTimer 
            targetDate={data.eventDate}
            className="[&_.bg-gradient-to-b]:bg-gradient-to-b [&_.from-white\/10]:from-[#a8c5a8]/30 [&_.to-white\/5]:to-[#a8c5a8]/10 [&_.border-white\/20]:border-[#7d8471]/30 [&_.text-white]:text-[#2c3e2d] [&_.text-white\/60]:text-[#2c3e2d]/60 [&_.rounded-lg]:rounded-2xl"
          />
        </section>
      )}
      
      {/* Where */}
      <section className="py-20 px-6 bg-[#f0f7f4]">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest text-[#e07b53] mb-12 text-center"
          >
            Ubicación
          </motion.h2>
          
          <MapEmbed
            location={data.eventLocation}
            address={data.locationAddress}
            embedUrl={data.mapEmbedUrl}
            className="[&_.border-white\/10]:border-[#a8c5a8]/30 [&_iframe]:rounded-3xl"
          />
        </div>
      </section>
      
      {/* Program */}
      {data.eventProgram.length > 0 && (
        <section className="py-20 px-6 bg-[#a8c5a8]/10">
          <ProgramTimeline 
            program={data.eventProgram}
            title="Programa"
            dressCode={data.dressCode}
            className="[&_.bg-white\/5]:bg-white/70 [&_.border-white\/10]:border-[#a8c5a8]/30 [&_.rounded-xl]:rounded-2xl [&_.text-white]:text-[#2c3e2d] [&_.text-white\/40]:text-[#2c3e2d]/40 [&_.text-white\/50]:text-[#2c3e2d]/50 [&_.text-white\/80]:text-[#2c3e2d]/80"
          />
        </section>
      )}
      
      {/* Gallery */}
      {data.galleryPhotos.length > 0 && (
        <section className="py-20 px-6 bg-[#f0f7f4]">
          <PhotoGallery 
            photos={data.galleryPhotos}
            title="Momentos"
            className="[&_.rounded-lg]:rounded-2xl"
          />
        </section>
      )}
      
      {/* Message */}
      {data.personalMessage && (
        <section className="py-20 px-6 bg-[#d4a5a5]/10">
          <PersonalMessage 
            message={data.personalMessage}
            hostNames={data.hostNames}
            className="[&_.text-white\/80]:text-[#2c3e2d]/80 [&_.text-white]:text-[#2c3e2d]"
          />
        </section>
      )}
      
      {/* RSVP */}
      <section className="py-20 px-6 bg-[#f0f7f4]">
        <RSVPForm
          contactEmail={data.contactEmail}
          contactPhone={data.contactPhone}
          rsvpDeadline={data.rsvpDeadline}
          className="[&_.bg-white\/5]:bg-white/70 [&_.border-white\/20]:border-[#a8c5a8]/30 [&_.text-white\/40]:text-[#2c3e2d]/40 [&_.text-white\/60]:text-[#2c3e2d]/60 [&_.placeholder-white\/30]::placeholder:text-[#2c3e2d]/30 [&_.rounded-lg]:rounded-2xl"
        />
      </section>
      
      {/* Footer */}
      <footer className="py-12 bg-[#a8c5a8]/20 text-center">
        <p className="text-[#7d8471] text-sm">
          Creado con InviteFlow 🌿
        </p>
      </footer>
      
      <MusicControls 
        src={data.backgroundMusic}
        defaultVolume={data.musicVolume}
      />
    </div>
  );
}
```

---

## FASE 3: Integración

### Task 3.1: Template Registry

**Files:**
- Create: `src/components/invitation/TemplateRenderer.tsx`

**Código:**

```tsx
'use client';

import { InvitationData } from '@/types/invitation';
import { CinematicNoir } from '@/components/invitation/templates/CinematicNoir';
import { EternalBloom } from '@/components/invitation/templates/EternalBloom';
import { GoldenCelebration } from '@/components/invitation/templates/GoldenCelebration';
import { ModernEditorial } from '@/components/invitation/templates/ModernEditorial';
import { GardenParty } from '@/components/invitation/templates/GardenParty';

const TEMPLATES = {
  'cinematic-noir': CinematicNoir,
  'eternal-bloom': EternalBloom,
  'golden-celebration': GoldenCelebration,
  'modern-editorial': ModernEditorial,
  'garden-party': GardenParty,
} as const;

export type TemplateId = keyof typeof TEMPLATES;

interface TemplateRendererProps {
  data: InvitationData;
  onRsvpSubmit?: (rsvp: any) => void;
}

export function TemplateRenderer({ data, onRsvpSubmit }: TemplateRendererProps) {
  const Template = TEMPLATES[data.templateId] || TEMPLATES['cinematic-noir'];
  
  return <Template data={data} onRsvpSubmit={onRsvpSubmit} />;
}

export const TEMPLATE_LIST = [
  {
    id: 'cinematic-noir',
    name: 'Cinematic Noir',
    description: 'Dark luxury con tipografía monumental',
    preview: '/templates/cinematic-noir-preview.jpg',
    category: 'premium'
  },
  {
    id: 'eternal-bloom',
    name: 'Eternal Bloom',
    description: 'Soft romantic con elementos florales',
    preview: '/templates/eternal-bloom-preview.jpg',
    category: 'wedding'
  },
  {
    id: 'golden-celebration',
    name: 'Golden Celebration',
    description: 'Glamour con brillos y dorado',
    preview: '/templates/golden-celebration-preview.jpg',
    category: 'quince'
  },
  {
    id: 'modern-editorial',
    name: 'Modern Editorial',
    description: 'Minimalista geométrico',
    preview: '/templates/modern-editorial-preview.jpg',
    category: 'corporate'
  },
  {
    id: 'garden-party',
    name: 'Garden Party',
    description: 'Fresco con naturaleza',
    preview: '/templates/garden-party-preview.jpg',
    category: 'birthday'
  },
] as const;
```

---

### Task 3.2: Lenis Smooth Scroll Provider

**Files:**
- Create: `src/components/providers/LenisProvider.tsx`

**Código:**

```tsx
'use client';

import { ReactNode, useEffect } from 'react';
import Lenis from 'lenis';

interface LenisProviderProps {
  children: ReactNode;
}

export function LenisProvider({ children }: LenisProviderProps) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
```

---

### Task 3.3: Page de Preview de Invitación

**Files:**
- Modify: `src/app/e/[slug]/page.tsx`

**Código:**

```tsx
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { TemplateRenderer } from '@/components/invitation/TemplateRenderer';
import { InvitationData } from '@/types/invitation';
import { LenisProvider } from '@/components/providers/LenisProvider';

interface PageProps {
  params: { slug: string };
}

async function getEvent(slug: string) {
  const event = await prisma.event.findUnique({
    where: { slug },
    include: {
      guests: true,
    },
  });
  return event;
}

export default async function InvitationPage({ params }: PageProps) {
  const event = await getEvent(params.slug);
  
  if (!event) {
    notFound();
  }

  const invitationData: InvitationData = {
    headerMedia: event.coverImage || null,
    galleryPhotos: [], // TODO: Add gallery photos to schema
    eventName: event.title,
    eventType: 'other',
    hostNames: [event.user?.name || 'Anfitrión'],
    eventDate: event.date.toISOString().split('T')[0],
    eventTime: event.time,
    countdownActive: true,
    eventLocation: event.location,
    locationAddress: event.location,
    mapEmbedUrl: event.mapUrl || '',
    eventProgram: [], // TODO: Add program to schema
    personalMessage: event.description || '',
    dressCode: undefined,
    contactName: event.user?.name || '',
    contactPhone: '',
    contactEmail: event.user?.email || '',
    rsvpDeadline: undefined,
    backgroundMusic: undefined,
    musicVolume: 50,
    templateId: (event.template as any) || 'cinematic-noir',
    customColors: event.customColors ? JSON.parse(event.customColors) : undefined,
  };

  return (
    <LenisProvider>
      <TemplateRenderer data={invitationData} />
    </LenisProvider>
  );
}
```

---

## FASE 4: Base de Datos

### Task 4.1: Actualizar Schema de Prisma

**Files:**
- Modify: `prisma/schema.prisma`

**Código:**

```prisma
model Event {
  id            String   @id @default(cuid())
  userId        String
  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  title         String
  slug          String   @unique
  description   String?
  date          DateTime
  time          String
  location      String
  locationAddress String?
  mapUrl        String?
  template      String   @default("cinematic-noir")
  coverImage    String?
  galleryImages String?  // JSON array of URLs
  program       String?  // JSON array of program items
  dressCode     String?
  backgroundMusic String?
  musicVolume    Int      @default(50)
  countdownActive Boolean @default(true)
  customColors  String?  // JSON object
  status        String   @default("draft")
  guests        Guest[]
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@index([userId])
  @@index([slug])
}
```

**Step 2: Apply migration**

```bash
cd /root/invitation-system
npx prisma db push
```

---

## ORDEN DE IMPLEMENTACIÓN

```
FASE 0: Setup
├── Task 0.1: Instalar dependencias
├── Task 0.2: Crear estructura
├── Task 0.3: Crear tipos
└── Task 0.4: Crear animaciones utils

FASE 1: Componentes UI (reutilizables)
├── Task 1.1: InvitationButton
├── Task 1.2: TextReveal
├── Task 1.3: CountdownTimer
├── Task 1.4: MapEmbed
├── Task 1.5: ProgramTimeline
├── Task 1.6: PhotoGallery
├── Task 1.7: MusicControls
├── Task 1.8: PersonalMessage
└── Task 1.9: RSVPForm

FASE 2: Plantillas (5 templates)
├── Task 2.1: Cinematic Noir
├── Task 2.2: Eternal Bloom
├── Task 2.3: Golden Celebration
├── Task 2.4: Modern Editorial
└── Task 2.5: Garden Party

FASE 3: Integración
├── Task 3.1: Template Registry
├── Task 3.2: Lenis Provider
└── Task 3.3: Preview Page

FASE 4: Base de datos
└── Task 4.1: Actualizar Prisma schema
```

---

## VERIFICACIÓN

Después de implementar:

1. **Build:** `npm run build` — debe compilar sin errores
2. **Dev:** `npm run dev` — debe correr en localhost:3000
3. **Preview:** Visitar `/e/[slug]` con un evento existente
4. **Test mobile:** Probar en responsive (375px, 768px, 1440px)

---

**¿Procedo con la implementación usando subagent-driven-development?**