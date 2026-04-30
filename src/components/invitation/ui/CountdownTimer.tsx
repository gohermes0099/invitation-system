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