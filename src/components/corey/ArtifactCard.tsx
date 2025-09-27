import React from 'react';
import { motion } from 'framer-motion';
import { Clock, RefreshCw, ExternalLink, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ArtifactCard as ArtifactCardType } from '@/types';

interface ArtifactCardProps {
  artifact: ArtifactCardType;
  onRemix?: (artifact: ArtifactCardType) => void;
  onView?: (artifact: ArtifactCardType) => void;
  className?: string;
  variant?: 'compact' | 'full';
  isRemixing?: boolean;
}

const typeIcons = {
  hook: '🎣',
  tagline: '🏷️',
  social_post: '📱',
  content: '📝',
  other: '💡',
};

const typeColors = {
  hook: 'bg-orange-100 text-orange-800 border-orange-200',
  tagline: 'bg-blue-100 text-blue-800 border-blue-200',
  social_post: 'bg-purple-100 text-purple-800 border-purple-200',
  content: 'bg-green-100 text-green-800 border-green-200',
  other: 'bg-gray-100 text-gray-800 border-gray-200',
};

export function ArtifactCard({ 
  artifact, 
  onRemix, 
  onView, 
  className,
  variant = 'full',
  isRemixing = false
}: ArtifactCardProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    const content = artifact.body.content
      .map(item => item.value)
      .join('\n\n');
    
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (variant === 'compact') {
    return (
      <motion.div
        className={cn('cursor-pointer', className)}
        onClick={() => onView?.(artifact)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Card className="glass-card hover:shadow-lg transition-all duration-200">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-1 sm:gap-2 min-w-0 flex-1">
                <span className="text-base sm:text-lg flex-shrink-0">{typeIcons[artifact.header.type]}</span>
                <h3 className="font-semibold text-xs sm:text-sm truncate">
                  {artifact.header.title}
                </h3>
              </div>
              <Badge
                variant="outline"
                className={cn('text-xs flex-shrink-0 ml-2', typeColors[artifact.header.type])}
              >
                {artifact.header.type.replace('_', ' ')}
              </Badge>
            </div>
            <p className="text-muted-foreground text-xs sm:text-sm line-clamp-2">
              {artifact.body.content[0]?.value || 'No content'}
            </p>
            <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {formatTimestamp(artifact.footer.timestamp)}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={cn('space-y-3 sm:space-y-4', className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="glass-card">
        <CardHeader className="pb-3 sm:pb-4 p-4 sm:p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xl sm:text-2xl">{typeIcons[artifact.header.type]}</span>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold">{artifact.header.title}</h2>
                  {artifact.header.subtitle && (
                    <p className="text-muted-foreground">{artifact.header.subtitle}</p>
                  )}
                </div>
              </div>
              <Badge 
                variant="outline" 
                className={cn('w-fit', typeColors[artifact.header.type])}
              >
                {artifact.header.type.replace('_', ' ')}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                className="h-8 w-8 p-0"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
              {onRemix && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemix(artifact)}
                  disabled={isRemixing}
                  className="h-8 w-8 p-0"
                >
                  {isRemixing ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <RefreshCw className="h-4 w-4" />
                    </motion.div>
                  ) : (
                    <RefreshCw className="h-4 w-4" />
                  )}
                </Button>
              )}
              {onView && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onView(artifact)}
                  className="h-8 w-8 p-0"
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-3">
            {artifact.body.content.map((item, index) => (
              <motion.div
                key={index}
                className="prose prose-sm max-w-none"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                {item.type === 'text' && (
                  <p className="text-foreground leading-relaxed">{item.value}</p>
                )}
                {item.type === 'image' && (
                  <div className="rounded-lg overflow-hidden">
                    <img 
                      src={item.value} 
                      alt="Generated content" 
                      className="w-full h-auto"
                    />
                  </div>
                )}
                {item.type === 'link' && (
                  <a 
                    href={item.value} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {item.value}
                  </a>
                )}
              </motion.div>
            ))}
          </div>

          {artifact.metadata?.tags && artifact.metadata.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {artifact.metadata.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>

        <CardFooter className="pt-4 border-t border-white/10">
          <div className="flex items-center justify-between w-full text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {formatTimestamp(artifact.footer.timestamp)}
            </div>
            <div className="text-right max-w-md">
              <p className="text-xs truncate" title={artifact.footer.source_prompt}>
                Source: {artifact.footer.source_prompt}
              </p>
            </div>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
