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