// import React from 'react';
import { motion } from 'framer-motion';
import { WifiOff, RefreshCw, Archive, MessageSquare } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';

interface OfflineViewProps {
  onRetry: () => void;
  cachedArtifacts?: any[];
  cachedThreads?: any[];
}

export function OfflineView({ onRetry, cachedArtifacts = [], cachedThreads = [] }: OfflineViewProps) {
  const { theme } = useTheme();

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full text-center"
      >
        <div 
          className="rounded-2xl border p-8 shadow-xl backdrop-blur-md"
          style={{
            backgroundColor: `oklch(${0.95} ${theme.saturation * 0.2} ${theme.primaryHue} / 0.8)`,
            borderColor: `oklch(${0.8} ${theme.saturation * 0.3} ${theme.primaryHue} / 0.3)`,
          }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20"
          >
            <WifiOff className="h-8 w-8 text-red-500" />
          </motion.div>

          <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-gray-100">
            You're Offline
          </h1>
          <p className="mb-6 text-gray-600 dark:text-gray-400">
            Don't worry! You can still view your cached conversations and artifacts.
          </p>

          <div className="mb-6 space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-white/50 dark:bg-gray-800/50 p-3">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-blue-500" />
                <span className="text-sm font-medium">Cached Conversations</span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {cachedThreads.length}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg bg-white/50 dark:bg-gray-800/50 p-3">
              <div className="flex items-center gap-3">
                <Archive className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium">Cached Artifacts</span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {cachedArtifacts.length}
              </span>
            </div>
          </div>

          <Button
            onClick={onRetry}
            className="w-full gap-2"
            variant="outline"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>

          <p className="mt-4 text-xs text-gray-500 dark:text-gray-500">
            Your data will automatically sync when you're back online
          </p>
        </div>
      </motion.div>
    </div>
  );
}
