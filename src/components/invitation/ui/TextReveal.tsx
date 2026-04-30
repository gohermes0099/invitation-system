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
