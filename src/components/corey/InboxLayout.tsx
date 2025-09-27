import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSpring, animated } from '@react-spring/web'
import { 
  MessageSquare, 
  Sparkles, 
  History, 
  Settings, 
  Menu, 
  X,
  Bot,
  FileText,
  Zap
} from 'lucide-react'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { cn } from '@/lib/utils'
import { GlassCard, GlassPanel } from '@/components/ui/glass-card'
import { CLIChatBar } from './CLIChatBar'
import { coreyAPI, type CoreyMessage, type Artifact } from '@/api/corey'
import { StatePersistence } from '@/utils/statePersistence'

interface InboxLayoutProps {
  className?: string
}

export const InboxLayout: React.FC<InboxLayoutProps> = ({ className }) => {
  // Load state from localStorage using StatePersistence utility
  const uiState = StatePersistence.loadUIState()
  const conversationData = StatePersistence.loadConversationData()
  
  const [sidebarOpen, setSidebarOpen] = useState(uiState.sidebarOpen || false)
  const [isMobile, setIsMobile] = useState(false)
  const [messages, setMessages] = useState<CoreyMessage[]>(conversationData.messages)
  const [artifacts, setArtifacts] = useState<Artifact[]>(conversationData.artifacts)
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'chat' | 'artifacts' | 'history'>(uiState.activeTab || 'chat')

  // Spring animation for sidebar
  const sidebarSpring = useSpring({
    width: sidebarOpen ? 320 : 0,
    opacity: sidebarOpen ? 1 : 0,
    config: { tension: 300, friction: 30 }
  })

  // Save UI state using StatePersistence utility
  useEffect(() => {
    StatePersistence.saveUIState({ sidebarOpen, activeTab })
  }, [sidebarOpen, activeTab])

  // Save conversation data using StatePersistence utility
  useEffect(() => {
    StatePersistence.saveConversationData({ messages, artifacts })
  }, [messages, artifacts])

  // Initialize session tracking
  useEffect(() => {
    StatePersistence.initializeSession()
  }, [])

  // Load initial data and handle responsive sidebar
  useEffect(() => {
    loadArtifacts()
    loadConversationHistory()

    // Check if mobile and set initial sidebar state
    const checkMobile = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      if (mobile) {
        setSidebarOpen(false)
      }
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const loadArtifacts = async () => {
    try {
      const loadedArtifacts = await coreyAPI.getArtifacts()
      setArtifacts(loadedArtifacts)
    } catch (error) {
      console.error('Failed to load artifacts:', error)
    }
  }

  const loadConversationHistory = async () => {
    try {
      // Messages are already loaded from localStorage in component initialization
      // Now try to load from API and update if there's new data
      const history = await coreyAPI.getConversationHistory()
      if (history && history.length > 0) {
        setMessages(history)
        StatePersistence.saveConversationData({ messages: history })
        StatePersistence.updateSessionActivity(history.length)
      }
    } catch (error) {
      console.error('Failed to load conversation history:', error)
      // Messages are already loaded from localStorage, so we can continue
    }
  }

  const handleSendMessage = async (message: string) => {
    setIsLoading(true)
    
    // Add user message
    const userMessage: CoreyMessage = {
      id: `user-${Date.now()}`,
      content: message,
      role: 'user',
      timestamp: new Date(),
      type: 'message'
    }
    
    setMessages(prev => [...prev, userMessage])

    try {
      const response = await coreyAPI.sendMessage(message)
      
      // Add Corey's response
      const coreyMessage: CoreyMessage = {
        id: `corey-${Date.now()}`,
        content: response.message,
        role: 'assistant',
        timestamp: new Date(),
        type: 'message'
      }
      
      setMessages(prev => [...prev, coreyMessage])

      // Update artifacts if any were created
      if (response.artifacts) {
        setArtifacts(prev => [...prev, ...response.artifacts!])
      }

      // Update session activity
      StatePersistence.updateSessionActivity(messages.length + 2) // +2 for user and corey messages
    } catch (error) {
      console.error('Error sending message:', error)
      
      // Add error message
      const errorMessage: CoreyMessage = {
        id: `error-${Date.now()}`,
        content: 'Sorry, I encountered an error. Please try again or check your connection.',
        role: 'assistant',
        timestamp: new Date(),
        type: 'message'
      }
      
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleCommand = async (command: string, args: string[]) => {
    setIsLoading(true)
    
    const commandMessage: CoreyMessage = {
      id: `command-${Date.now()}`,
      content: `${command} ${args.join(' ')}`,
      role: 'user',
      timestamp: new Date(),
      type: 'command'
    }
    
    setMessages(prev => [...prev, commandMessage])

    try {
      let response
      
      if (command === 'hook:') {
        response = await coreyAPI.generateHook(args.join(' '))
      } else if (command === 'tagline:') {
        response = await coreyAPI.generateTagline(args.join(' '))
      } else if (command === 'remix') {
        response = await coreyAPI.remixArtifact(args[0], args[1])
      } else {
        response = await coreyAPI.executeCommand({ command, args })
      }

      // Add Corey's response
      const coreyMessage: CoreyMessage = {
        id: `corey-${Date.now()}`,
        content: response.message,
        role: 'assistant',
        timestamp: new Date(),
        type: 'artifact'
      }
      
      setMessages(prev => [...prev, coreyMessage])

      // Update artifacts if any were created
      if (response.artifacts) {
        setArtifacts(prev => [...prev, ...response.artifacts!])
      }
    } catch (error) {
      console.error('Error executing command:', error)
      
      // Add error message
      const errorMessage: CoreyMessage = {
        id: `error-${Date.now()}`,
        content: `Error executing command: ${command}. Please try again or check your connection.`,
        role: 'assistant',
        timestamp: new Date(),
        type: 'message'
      }
      
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const sidebarVariants = {
    open: { x: 0, opacity: 1 },
    closed: { x: -320, opacity: 0 }
  }

  const contentVariants = {
    open: { x: 0 },
    closed: { x: 0 }
  }

  return (
    <div className={cn('flex h-screen bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-950 dark:to-secondary-950 overflow-hidden', className)}>
      {/* Mobile Overlay */}
      {sidebarOpen && isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={sidebarVariants}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className={cn(
              'relative z-50',
              isMobile ? 'fixed left-0 top-0 h-full' : 'relative'
            )}
          >
            <animated.div style={sidebarSpring} className="h-full overflow-hidden">
              <GlassPanel className="h-full w-80 flex flex-col">
                {/* Sidebar Header */}
                <div className="flex items-center justify-between p-4 border-b border-white/10">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-6 h-6 text-primary-500" />
                    <h2 className="text-lg font-semibold">Corey Inbox</h2>
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1 rounded-md hover:bg-white/10 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Sidebar Tabs */}
                <div className="flex border-b border-white/10">
                  {[
                    { id: 'chat', label: 'Chat', icon: MessageSquare },
                    { id: 'artifacts', label: 'Artifacts', icon: FileText },
                    { id: 'history', label: 'History', icon: History }
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      onClick={() => setActiveTab(id as any)}
                      className={cn(
                        'flex-1 flex items-center justify-center space-x-2 p-3 text-sm font-medium transition-colors',
                        activeTab === id
                          ? 'text-primary-500 border-b-2 border-primary-500'
                          : 'text-white/70 hover:text-white'
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>

                {/* Sidebar Content */}
                <div className="flex-1 overflow-y-auto p-4">
                  <AnimatePresence mode="wait">
                    {activeTab === 'chat' && (
                      <motion.div
                        key="chat"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-3"
                      >
                        <div className="text-sm text-white/70 mb-4">
                          Start a conversation with Corey, your AI content strategist.
                        </div>
                        <div className="space-y-2">
                          <div className="text-xs font-medium text-white/50 uppercase tracking-wide">Quick Commands</div>
                          <div className="space-y-1">
                            <div className="text-sm font-mono text-primary-400">hook: [prompt]</div>
                            <div className="text-sm font-mono text-primary-400">tagline: [prompt]</div>
                            <div className="text-sm font-mono text-primary-400">remix [id]</div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'artifacts' && (
                      <motion.div
                        key="artifacts"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-3"
                      >
                        <div className="text-sm text-white/70 mb-4">
                          Your creative artifacts and content pieces.
                        </div>
                        {artifacts.length === 0 ? (
                          <div className="text-center text-white/50 py-8">
                            <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-50" />
                            <div className="text-sm">No artifacts yet</div>
                            <div className="text-xs">Create some content to see it here</div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {artifacts.map((artifact, index) => (
                              <GlassCard
                                key={`${artifact.id}-${index}`}
                                variant="soft"
                                className="p-3 cursor-pointer hover:scale-105 transition-transform"
                              >
                                <div className="flex items-start space-x-2">
                                  <Zap className="w-4 h-4 text-accent-500 mt-0.5" />
                                  <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium truncate">
                                      {artifact.type}
                                    </div>
                                    <div className="text-xs text-white/70 truncate">
                                      {artifact.content}
                                    </div>
                                  </div>
                                </div>
                              </GlassCard>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}

                    {activeTab === 'history' && (
                      <motion.div
                        key="history"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-3"
                      >
                        <div className="text-sm text-white/70 mb-4">
                          Recent conversation history.
                        </div>
                        {messages.length === 0 ? (
                          <div className="text-center text-white/50 py-8">
                            <History className="w-8 h-8 mx-auto mb-2 opacity-50" />
                            <div className="text-sm">No messages yet</div>
                            <div className="text-xs">Start chatting to see history</div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {messages.slice(-10).reverse().map((message) => (
                              <GlassCard
                                key={message.id}
                                variant="soft"
                                className="p-3"
                              >
                                <div className="flex items-start space-x-2">
                                  <div className={cn(
                                    'w-2 h-2 rounded-full mt-1.5',
                                    message.role === 'user' ? 'bg-primary-500' : 'bg-accent-500'
                                  )} />
                                  <div className="flex-1 min-w-0">
                                    <div className="text-xs text-white/50 mb-1">
                                      {message.role === 'user' ? 'You' : 'Corey'} • {message.timestamp.toLocaleTimeString()}
                                    </div>
                                    <div className="text-sm truncate">
                                      {message.content}
                                    </div>
                                  </div>
                                </div>
                              </GlassCard>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </GlassPanel>
            </animated.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.div
        variants={contentVariants}
        animate={sidebarOpen && !isMobile ? 'open' : 'closed'}
        className="flex-1 flex flex-col min-w-0 relative"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            {!sidebarOpen && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 rounded-md hover:bg-white/10 transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}
            <div>
              <h1 className="text-xl font-semibold">Craft The Future</h1>
              <p className="text-sm text-white/70">Your creative command center</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <button className="p-2 rounded-md hover:bg-white/10 transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-2 sm:p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Bot className="w-16 h-16 text-primary-500 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold mb-2">Welcome to Corey</h2>
                <p className="text-white/70 mb-6">
                  Your AI content strategist is ready to help you create amazing content.
                </p>
                <div className="space-y-2 text-sm text-white/60">
                  <div>Try: <span className="font-mono text-primary-400">hook: new productivity app</span></div>
                  <div>Or: <span className="font-mono text-primary-400">tagline: creative AI for designers</span></div>
                </div>
              </div>
            </div>
          ) : (
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={`${message.id}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={cn(
                    'flex',
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  <GlassCard
                    variant={message.role === 'user' ? 'default' : 'soft'}
                    className={cn(
                      'max-w-2xl w-full sm:max-w-md md:max-w-lg lg:max-w-2xl',
                      message.role === 'user' ? 'bg-primary-500/20' : 'bg-white/10'
                    )}
                  >
                    <div className="flex items-start space-x-3">
                      {message.role === 'assistant' && (
                        <Bot className="w-5 h-5 text-accent-500 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <div className="text-sm font-medium mb-1">
                          {message.role === 'user' ? 'You' : 'Corey'}
                        </div>
                        <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                        <div className="text-xs text-white/50 mt-2">
                          {message.timestamp.toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* CLI Chat Bar - Fixed at bottom on mobile */}
        <div className="sticky bottom-0 left-0 right-0 p-2 sm:p-4 border-t border-white/10 bg-white/5 backdrop-blur-md">
          <CLIChatBar
            onSendMessage={handleSendMessage}
            onCommand={handleCommand}
            isLoading={isLoading}
          />
        </div>
      </motion.div>
    </div>
  )
}
