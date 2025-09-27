import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { PromptInputProps } from '@/types';

const promptTypes = [
  { value: 'general', label: 'General', icon: '💬' },
  { value: 'hook', label: 'Hook', icon: '🎣' },
  { value: 'tagline', label: 'Tagline', icon: '🏷️' },
  { value: 'social_post', label: 'Social Post', icon: '📱' },
] as const;

export function PromptInput({ 
  onSubmit, 
  placeholder = "Ask Corey to generate content...",
  disabled = false,
  className 
}: PromptInputProps) {
  const [prompt, setPrompt] = useState('');
  const [selectedType, setSelectedType] = useState<string>('general');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || disabled || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSubmit(prompt.trim(), selectedType);
      setPrompt('');
    } catch (error) {
      console.error('Failed to submit prompt:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      className={cn('space-y-4', className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Prompt Type Selector */}
      <div className="flex flex-wrap gap-2">
        {promptTypes.map((type) => (
          <motion.div
            key={type.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Badge
              variant={selectedType === type.value ? 'default' : 'outline'}
              className={cn(
                'cursor-pointer transition-all duration-200',
                'hover:bg-primary/10 hover:border-primary/30',
                selectedType === type.value && 'bg-primary text-primary-foreground'
              )}
              onClick={() => setSelectedType(type.value)}
            >
              <span className="mr-1">{type.icon}</span>
              {type.label}
            </Badge>
          </motion.div>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={placeholder}
            disabled={disabled || isSubmitting}
            className={cn(
              'min-h-[120px] resize-none pr-12',
              'glass-input',
              'focus:border-primary/50 focus:ring-primary/20',
              'placeholder:text-muted-foreground/70'
            )}
            rows={4}
          />
          <motion.div
            className="absolute bottom-3 right-3"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button
              type="submit"
              size="sm"
              disabled={!prompt.trim() || disabled || isSubmitting}
              className="h-8 w-8 p-0 rounded-full glass-button"
            >
              {isSubmitting ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles className="h-4 w-4" />
                </motion.div>
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </motion.div>
        </div>
      </form>

      {/* Character count and hints */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{prompt.length} characters</span>
        <span className="text-xs">
          {selectedType === 'hook' && '🎣 Create compelling hooks that grab attention'}
          {selectedType === 'tagline' && '🏷️ Generate memorable taglines and slogans'}
          {selectedType === 'social_post' && '📱 Craft engaging social media content'}
          {selectedType === 'general' && '💬 Ask Corey anything about content creation'}
        </span>
      </div>
    </motion.div>
  );
}
