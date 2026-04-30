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
