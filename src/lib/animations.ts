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
