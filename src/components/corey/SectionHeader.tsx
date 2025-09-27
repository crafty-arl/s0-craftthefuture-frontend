// import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { SectionHeaderProps } from '@/types';

export function SectionHeader({ 
  title, 
  subtitle, 
  action, 
  className 
}: SectionHeaderProps) {
  return (
    <motion.div
      className={cn(
        'flex items-center justify-between mb-6',
        className
      )}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className="space-y-1">
        <motion.h2
          className="text-2xl font-bold text-foreground"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {title}
        </motion.h2>
        {subtitle && (
          <motion.p
            className="text-muted-foreground"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
      {action && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {action}
        </motion.div>
      )}
    </motion.div>
  );
}
