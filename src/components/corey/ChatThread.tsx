import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Bot, Sparkles, Copy, ExternalLink, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { ArtifactCard } from './ArtifactCard';
import type { ArtifactCard as ArtifactCardType } from '@/types';

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  command?: string;
  commandType?: string;
  artifact?: ArtifactCardType;
  isTyping?: boolean;
}

interface ChatThreadProps {
  messages: ChatMessage[];
  isLoading?: boolean;
  onCopyMessage?: (content: string) => void;
  onDeleteMessage?: (messageId: string) => void;
  onViewArtifact?: (artifact: ArtifactCardType) => void;
  className?: string;
}

interface TypingAnimationProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

function TypingAnimation({ text, speed = 30, onComplete }: TypingAnimationProps) {
  const [displayText, setDisplayText] = React.useState('');
  const [currentIndex, setCurrentIndex] = React.useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timer);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, speed, onComplete]);

  return (
    <span>
      {displayText}
      {currentIndex < text.length && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="text-primary"
        >
          |
        </motion.span>
      )}
    </span>
  );
}

function MessageBubble({ message, onCopy, onDelete, onViewArtifact }: {
  message: ChatMessage;
  onCopy?: (content: string) => void;
  onDelete?: (messageId: string) => void;
  onViewArtifact?: (artifact: ArtifactCardType) => void;
}) {
  const isUser = message.type === 'user';
  const isSystem = message.type === 'system';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'flex gap-3 group',
        isUser ? 'flex-row-reverse' : 'flex-row',
        isSystem && 'justify-center'
      )}
    >
      {!isSystem && (
        <Avatar className={cn('h-8 w-8 flex-shrink-0', isUser ? 'ml-2' : 'mr-2')}>
          <AvatarFallback className={cn(
            'text-sm font-medium',
            isUser
              ? 'bg-primary text-primary-foreground'
              : 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'
          )}>
            {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
          </AvatarFallback>
        </Avatar>
      )}

      <div className={cn(
        'flex flex-col',
        isUser ? 'items-end' : 'items-start',
        isSystem && 'items-center',
        'flex-1 max-w-[90%] sm:max-w-[80%]'
      )}>
        {/* Message Header */}
        {!isSystem && (
          <div className={cn(
            'flex items-center gap-2 mb-1',
            isUser ? 'flex-row-reverse' : 'flex-row'
          )}>
            <span className="text-xs font-medium text-muted-foreground">
              {isUser ? 'You' : 'Corey'}
            </span>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              {message.timestamp.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
            {message.command && (
              <Badge variant="outline" className="text-xs font-mono hidden sm:inline-block">
                {message.commandType}: {message.command.slice(0, 15)}...
              </Badge>
            )}
          </div>
        )}

        {/* Message Content */}
        <motion.div
          className={cn(
            'relative p-2 sm:p-3 rounded-xl max-w-full',
            isUser
              ? 'bg-primary text-primary-foreground'
              : isSystem
                ? 'bg-muted/50 text-muted-foreground text-center text-xs sm:text-sm'
                : 'bg-black/20 backdrop-blur-sm border border-white/10',
            'shadow-lg'
          )}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          {/* System messages */}
          {isSystem && (
            <div className="flex items-center gap-2 justify-center">
              <Sparkles className="h-4 w-4" />
              <span>{message.content}</span>
            </div>
          )}

          {/* Regular messages */}
          {!isSystem && (
            <>
              <div className="text-xs sm:text-sm leading-relaxed">
                {message.isTyping ? (
                  <TypingAnimation text={message.content} />
                ) : (
                  message.content
                )}
              </div>

              {/* Message Actions */}
              <div className={cn(
                'absolute -top-1 sm:-top-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity',
                isUser ? '-left-1 sm:-left-2' : '-right-1 sm:-right-2'
              )}>
                {onCopy && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onCopy(message.content)}
                    className="h-5 w-5 sm:h-6 sm:w-6 p-0 rounded-full bg-background/80 backdrop-blur-sm border border-border/50"
                  >
                    <Copy className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                  </Button>
                )}
                {onDelete && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onDelete(message.id)}
                    className="h-5 w-5 sm:h-6 sm:w-6 p-0 rounded-full bg-background/80 backdrop-blur-sm border border-border/50 hover:bg-destructive/10"
                  >
                    <Trash2 className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                  </Button>
                )}
              </div>
            </>
          )}
        </motion.div>

        {/* Artifact Display */}
        {message.artifact && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mt-2 sm:mt-3 w-full max-w-xs sm:max-w-md"
          >
            <ArtifactCard
              artifact={message.artifact}
              variant="compact"
              onView={onViewArtifact}
              className="glass-card"
            />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export function ChatThread({
  messages,
  isLoading = false,
  onCopyMessage,
  onDeleteMessage,
  onViewArtifact,
  className
}: ChatThreadProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className={cn('flex flex-col h-full', className)}>
      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-2 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6">
        <AnimatePresence mode="popLayout">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              onCopy={onCopyMessage}
              onDelete={onDeleteMessage}
              onViewArtifact={onViewArtifact}
            />
          ))}
        </AnimatePresence>

        {/* Loading Indicator */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex gap-3"
          >
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                <Bot className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <div className="bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl p-2 sm:p-3 shadow-lg">
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles className="h-4 w-4 text-primary" />
                </motion.div>
                <span className="text-xs sm:text-sm text-muted-foreground">Corey is thinking...</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {messages.length === 0 && !isLoading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center h-full text-center space-y-4"
          >
            <div className="p-4 rounded-full bg-primary/10">
              <Sparkles className="h-12 w-12 text-primary" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-semibold">Start a conversation</h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xs sm:max-w-md">
                Use the CLI below to generate content. Try commands like "hook: your product" or "help" to get started.
              </p>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}