'use client';

import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { Heart } from 'lucide-react';

interface PersonalMessageProps {
  message: string;
  hostName?: string;
  className?: string;
}

export function PersonalMessage({ message, hostName, className }: PersonalMessageProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
    >
      <motion.div
        variants={staggerItem}
        className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10 text-center overflow-hidden"
      >
        {/* Decorative quote */}
        <div className="absolute top-4 left-6 text-8xl text-white/5 font-serif leading-none select-none">
          "
        </div>
        
        <Heart className="w-8 h-8 mx-auto mb-6 text-white/30" />
        
        <motion.p
          variants={staggerItem}
          className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto"
          style={{ fontFamily: 'var(--font-cormorant)' }}
        >
          {message}
        </motion.p>
        
        <motion.div
          variants={staggerItem}
          className="mt-8 flex items-center justify-center gap-3"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/30" />
          <span className="text-sm uppercase tracking-widest text-white/50">
            {hostName ? `— ${hostName}` : ''}
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/30" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}