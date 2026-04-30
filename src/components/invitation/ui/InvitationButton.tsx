'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface InvitationButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'dark' | 'golden';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function InvitationButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className
}: InvitationButtonProps) {
  const baseStyles = 'relative inline-block px-8 py-4 font-medium tracking-wide transition-colors duration-300 text-center';
  
  const variants: Record<string, string> = {
    primary: 'bg-white text-black hover:bg-opacity-90',
    secondary: 'bg-transparent text-white border border-white/30 hover:bg-white/10',
    outline: 'border-2 border-current hover:bg-current hover:text-inverse',
    dark: 'bg-neutral-900 text-white hover:bg-neutral-800',
    golden: 'bg-gradient-to-r from-amber-400 to-amber-600 text-black hover:from-amber-300 hover:to-amber-500 font-semibold',
  };
  
  const sizes = {
    sm: 'text-sm px-6 py-3',
    md: 'text-base px-8 py-4',
    lg: 'text-lg px-10 py-5'
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        <motion.span
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
          className="block"
        >
          {children}
        </motion.span>
      </Link>
    );
  }

  return (
    <motion.button
      className={classes}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
