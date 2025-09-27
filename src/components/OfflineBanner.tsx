// import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface OfflineBannerProps {
  isOnline: boolean;
}

export function OfflineBanner({ isOnline }: OfflineBannerProps) {
  const { theme } = useTheme();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed top-0 left-0 right-0 z-50 p-4"
        >
          <div 
            className="mx-auto max-w-md rounded-lg border p-4 shadow-lg backdrop-blur-md"
            style={{
              backgroundColor: `oklch(${0.9} ${theme.saturation * 0.3} ${theme.primaryHue} / 0.8)`,
              borderColor: `oklch(${0.7} ${theme.saturation * 0.5} ${theme.primaryHue} / 0.3)`,
            }}
          >
            <div className="flex items-center gap-3">
              <WifiOff className="h-5 w-5 text-red-500" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  You're offline
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Some features may be limited. Your data will sync when you reconnect.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
