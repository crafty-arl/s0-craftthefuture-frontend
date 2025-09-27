// import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { GlassCardProps } from '@/types';

const glassVariants = {
  light: 'glass-card',
  dark: 'glass-card-dark',
  vibrant: 'glass-card-vibrant',
  soft: 'glass-card-soft',
};

export function GlassCard({ 
  children, 
  variant = 'light', 
  className,
  onClick,
  ...props 
}: GlassCardProps & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <motion.div
      className={cn(
        'rounded-xl p-6 transition-all duration-300',
        'glass-card glass-interactive',
        glassVariants[variant],
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      whileHover={{ 
        scale: 1.02,
        y: -2,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
