// import React from 'react';
import { motion } from 'framer-motion';
import { Download, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePWAInstall } from '@/hooks/usePWAInstall';

interface PWAInstallButtonProps {
  className?: string;
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'link' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export function PWAInstallButton({ 
  className = '', 
  variant = 'outline',
  size = 'default'
}: PWAInstallButtonProps) {
  const { canInstall, isInstalled, install, isInstalling } = usePWAInstall();

  if (isInstalled) {
    return (
      <Button
        className={`gap-2 ${className}`}
        variant="secondary"
        size={size}
        disabled
      >
        <Check className="h-4 w-4" />
        Installed
      </Button>
    );
  }

  if (!canInstall) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <Button
        onClick={install}
        disabled={isInstalling}
        className={`gap-2 ${className}`}
        variant={variant}
        size={size}
      >
        {isInstalling ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Download className="h-4 w-4" />
        )}
        {isInstalling ? 'Installing...' : 'Install App'}
      </Button>
    </motion.div>
  );
}
