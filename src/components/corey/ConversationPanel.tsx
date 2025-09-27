import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { ConversationMessage, ArtifactCard as ArtifactCardType } from '@/types';
import { PromptInput } from './PromptInput';
import { ArtifactCard } from './ArtifactCard';
import { coreyApi } from '@/api/corey';
import { useAuthContext } from '@/contexts/AuthContext';

interface ConversationPanelProps {
  conversationId?: string;
  onArtifactGenerated?: (artifact: ArtifactCardType) => void;
  className?: string;
}

export function ConversationPanel({ 
  conversationId,
  onArtifactGenerated,
  className 
}: ConversationPanelProps) {
  const { user, session, isAuthenticated } = useAuthContext();
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remixingArtifact, setRemixingArtifact] = useState<string | null>(null);
  const [generatedArtifacts, setGeneratedArtifacts] = useState<ArtifactCardType[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handlePromptSubmit = async (prompt: string, type?: string) => {
    if (!isAuthenticated || !user || !session) {
      setError('Please log in to generate content');
      return;
    }

    setIsGenerating(true);
    setError(null);

    // Add user message
    const userMessage: ConversationMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: prompt,
      timestamp: new Date().toISOString(),
      type: type as any,
    };

    setMessages(prev => [...prev, userMessage]);

    try {
      const response = await coreyApi.generate({
        prompt,
        type: type as any,
        userId: user.id,
        sessionId: session.sessionId,
        threadId: session.threadId,
      });

      if (response.success && response.data) {
        // Add assistant message
        const assistantMessage: ConversationMessage = {
          id: `assistant_${Date.now()}`,
          role: 'assistant',
          content: `Generated ${type || 'content'} successfully!`,
          timestamp: new Date().toISOString(),
        };

        setMessages(prev => [...prev, assistantMessage]);
        
        // Add artifact to local state
        setGeneratedArtifacts(prev => [response.data.artifact_card, ...prev]);
        
        // Notify parent component about the generated artifact
        onArtifactGenerated?.(response.data.artifact_card);
      } else {
        throw new Error(response.error?.message || 'Failed to generate content');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      
      // Add error message
      const errorMsg: ConversationMessage = {
        id: `error_${Date.now()}`,
        role: 'assistant',
        content: `Sorry, I encountered an error: ${errorMessage}`,
        timestamp: new Date().toISOString(),
      };
      
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRemixArtifact = async (artifact: ArtifactCardType) => {
    if (!isAuthenticated || !user || !session) {
      setError('Please log in to remix content');
      return;
    }

    setRemixingArtifact(artifact.id);
    setError(null);

    try {
      const response = await coreyApi.remixArtifact(artifact.id, {
        prompt: artifact.footer.source_prompt,
        type: artifact.header.type,
        userId: user.id,
        sessionId: session.sessionId,
        threadId: session.threadId,
      });

      if (response.success && response.data) {
        // Add new artifact to local state
        setGeneratedArtifacts(prev => [response.data!.artifact_card, ...prev]);
        
        // Add assistant message
        const assistantMessage: ConversationMessage = {
          id: `remix_${Date.now()}`,
          role: 'assistant',
          content: `Remixed ${artifact.header.type} successfully!`,
          timestamp: new Date().toISOString(),
        };

        setMessages(prev => [...prev, assistantMessage]);
        
        // Notify parent component
        onArtifactGenerated?.(response.data.artifact_card);
      } else {
        throw new Error(response.error?.message || 'Failed to remix content');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      
      // Add error message
      const errorMsg: ConversationMessage = {
        id: `remix_error_${Date.now()}`,
        role: 'assistant',
        content: `Sorry, I encountered an error while remixing: ${errorMessage}`,
        timestamp: new Date().toISOString(),
      };
      
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setRemixingArtifact(null);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!isAuthenticated) {
    return (
      <div className={cn('flex items-center justify-center h-full', className)}>
        <Card className="glass-card text-center p-8">
          <CardContent>
            <Bot className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">Welcome to Corey</h3>
            <p className="text-muted-foreground">
              Please log in to start generating content with Corey's AI.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col h-full', className)}>
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className={cn(
                'flex gap-3',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'assistant' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
              )}
              
              <div className={cn(
                'max-w-[80%] space-y-1',
                message.role === 'user' ? 'order-first' : 'order-last'
              )}>
                <Card className={cn(
                  'glass-card p-3',
                  message.role === 'user' 
                    ? 'bg-primary/10 border-primary/20' 
                    : 'bg-muted/50'
                )}>
                  <CardContent className="p-0">
                    <p className="text-sm">{message.content}</p>
                  </CardContent>
                </Card>
                <div className={cn(
                  'text-xs text-muted-foreground',
                  message.role === 'user' ? 'text-right' : 'text-left'
                )}>
                  {formatTimestamp(message.timestamp)}
                </div>
              </div>

              {message.role === 'user' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-secondary text-secondary-foreground">
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isGenerating && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3 justify-start"
          >
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-primary text-primary-foreground">
                <Bot className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <Card className="glass-card p-3">
              <CardContent className="p-0">
                <div className="flex items-center gap-2 text-sm">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Corey is thinking...
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-destructive/10 border border-destructive/20 rounded-lg p-3"
          >
            <p className="text-sm text-destructive">{error}</p>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Generated Artifacts */}
      {generatedArtifacts.length > 0 && (
        <div className="border-t border-white/10 p-4">
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">
            Generated Artifacts ({generatedArtifacts.length})
          </h3>
          <div className="space-y-3 max-h-60 overflow-y-auto">
            <AnimatePresence>
              {generatedArtifacts.map((artifact, index) => (
                <motion.div
                  key={artifact.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <ArtifactCard
                    artifact={artifact}
                    variant="compact"
                    onRemix={handleRemixArtifact}
                    isRemixing={remixingArtifact === artifact.id}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="border-t border-white/10 p-4">
        <PromptInput
          onSubmit={handlePromptSubmit}
          disabled={isGenerating}
          placeholder="Ask Corey to generate content..."
        />
      </div>
    </div>
  );
}
