import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Command } from 'cmdk'
import { Send, Terminal, Sparkles, History, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { GlassInput, GlassButton } from '@/components/ui/glass-card'
import { StatePersistence } from '@/utils/statePersistence'

interface CLIChatBarProps {
  onSendMessage: (message: string) => void
  onCommand: (command: string, args: string[]) => void
  isLoading?: boolean
  className?: string
}

interface CommandSuggestion {
  command: string
  description: string
  icon: React.ReactNode
  category: 'corey' | 'artifacts' | 'system'
}

const COMMAND_SUGGESTIONS: CommandSuggestion[] = [
  {
    command: 'hook:',
    description: 'Generate a marketing hook',
    icon: <Zap className="w-4 h-4" />,
    category: 'corey'
  },
  {
    command: 'tagline:',
    description: 'Create a brand tagline',
    icon: <Sparkles className="w-4 h-4" />,
    category: 'corey'
  },
  {
    command: 'remix',
    description: 'Remix an existing artifact',
    icon: <History className="w-4 h-4" />,
    category: 'artifacts'
  },
  {
    command: 'clear',
    description: 'Clear the conversation',
    icon: <Terminal className="w-4 h-4" />,
    category: 'system'
  }
]

export const CLIChatBar: React.FC<CLIChatBarProps> = ({
  onSendMessage,
  onCommand,
  isLoading = false,
  className
}) => {
  const [input, setInput] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const [isFocused, setIsFocused] = useState(false)

  // Load command history from localStorage using StatePersistence
  useEffect(() => {
    const conversationData = StatePersistence.loadConversationData()
    setCommandHistory(conversationData.commandHistory)
  }, [])

  // Save command history using StatePersistence
  useEffect(() => {
    if (commandHistory.length > 0) {
      StatePersistence.saveConversationData({ commandHistory })
    }
  }, [commandHistory])

  // Save command history to localStorage
  const saveToHistory = (command: string) => {
    const newHistory = [command, ...commandHistory.filter(c => c !== command)].slice(0, 50)
    setCommandHistory(newHistory)
    localStorage.setItem('corey-command-history', JSON.stringify(newHistory))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const message = input.trim()
    setInput('')
    setShowSuggestions(false)
    saveToHistory(message)

    // Check if it's a command
    if (message.startsWith('hook:') || message.startsWith('tagline:') || message.startsWith('remix')) {
      const [command, ...args] = message.split(' ')
      onCommand(command, args)
    } else {
      onSendMessage(message)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp' && commandHistory.length > 0) {
      e.preventDefault()
      const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : 0
      setHistoryIndex(newIndex)
      setInput(commandHistory[newIndex])
    } else if (e.key === 'ArrowDown' && historyIndex > -1) {
      e.preventDefault()
      const newIndex = historyIndex > 0 ? historyIndex - 1 : -1
      setHistoryIndex(newIndex)
      setInput(newIndex === -1 ? '' : commandHistory[newIndex])
    } else if (e.key === 'Escape') {
      setShowSuggestions(false)
      setHistoryIndex(-1)
      setInput('')
    } else if (e.key === 'Tab') {
      e.preventDefault()
      if (showSuggestions && COMMAND_SUGGESTIONS.length > 0) {
        setInput(COMMAND_SUGGESTIONS[0].command + ' ')
        setShowSuggestions(false)
      }
    }
  }

  const handleInputChange = (value: string) => {
    setInput(value)
    setShowSuggestions(value.length > 0 && value.startsWith('hook:') || value.startsWith('tagline:') || value.startsWith('remix'))
    setHistoryIndex(-1)
  }

  const filteredSuggestions = COMMAND_SUGGESTIONS.filter(suggestion =>
    suggestion.command.toLowerCase().includes(input.toLowerCase()) ||
    suggestion.description.toLowerCase().includes(input.toLowerCase())
  )

  return (
    <div className={cn('relative w-full max-w-4xl mx-auto', className)}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center space-x-1 sm:space-x-2">
          {/* Terminal prompt indicator */}
          <div className="flex items-center space-x-1 sm:space-x-2 text-primary-500 flex-shrink-0">
            <Terminal className="w-4 h-4" />
            <span className="text-xs sm:text-sm font-mono hidden sm:inline">corey@inbox</span>
            <span className="text-primary-400">$</span>
          </div>

          {/* Input field */}
          <div className="flex-1 relative">
            <GlassInput
              ref={inputRef}
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="hook: new app, tagline: AI..."
              className="w-full font-mono text-xs sm:text-sm px-2 sm:px-3 py-2"
              disabled={isLoading}
            />

            {/* Blinking cursor effect */}
            {isFocused && (
              <motion.div
                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-0.5 h-4 bg-primary-500"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
          </div>

          {/* Send button */}
          <GlassButton
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-2 sm:px-3 flex-shrink-0"
          >
            <Send className="w-3 h-3 sm:w-4 sm:h-4" />
          </GlassButton>
        </div>
      </form>

      {/* Command suggestions */}
      <AnimatePresence>
        {showSuggestions && filteredSuggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 z-50 mx-2 sm:mx-0"
          >
            <div className="glass-card-soft rounded-lg p-2 space-y-1">
              {filteredSuggestions.map((suggestion, index) => (
                <motion.button
                  key={suggestion.command}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    setInput(suggestion.command + ' ')
                    setShowSuggestions(false)
                    inputRef.current?.focus()
                  }}
                  className="w-full flex items-center space-x-2 sm:space-x-3 p-2 rounded-md hover:bg-white/10 transition-colors text-left"
                >
                  {suggestion.icon}
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-xs sm:text-sm font-medium truncate">{suggestion.command}</div>
                    <div className="text-xs text-white/70 truncate">{suggestion.description}</div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading indicator */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute -top-8 left-0 flex items-center space-x-2 text-primary-400"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            <Sparkles className="w-4 h-4" />
          </motion.div>
          <span className="text-sm font-mono">Corey is thinking...</span>
        </motion.div>
      )}
    </div>
  )
}