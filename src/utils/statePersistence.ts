/**
 * State Persistence Utilities
 * Handles saving and loading application state to/from localStorage and sessionStorage
 */

export interface AppState {
  // UI State
  sidebarOpen: boolean
  activeTab: 'chat' | 'artifacts' | 'history'
  isMobile: boolean
  
  // Conversation State
  messages: any[]
  artifacts: any[]
  commandHistory: string[]
  
  // User Preferences
  lastInputValue: string
  inputFocused: boolean
  
  // Session State (temporary)
  currentSession: {
    startTime: number
    messageCount: number
    lastActivity: number
  }
}

const STORAGE_KEYS = {
  SIDEBAR_OPEN: 'corey-sidebar-open',
  ACTIVE_TAB: 'corey-active-tab',
  MESSAGES: 'corey-messages',
  ARTIFACTS: 'corey-artifacts',
  COMMAND_HISTORY: 'corey-command-history',
  LAST_INPUT: 'corey-last-input',
  SESSION_DATA: 'corey-session-data',
} as const

export class StatePersistence {
  /**
   * Save UI state to localStorage
   */
  static saveUIState(state: Partial<Pick<AppState, 'sidebarOpen' | 'activeTab'>>) {
    if (typeof window === 'undefined') return

    if (state.sidebarOpen !== undefined) {
      localStorage.setItem(STORAGE_KEYS.SIDEBAR_OPEN, JSON.stringify(state.sidebarOpen))
    }
    
    if (state.activeTab !== undefined) {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_TAB, state.activeTab)
    }
  }

  /**
   * Load UI state from localStorage
   */
  static loadUIState(): Partial<Pick<AppState, 'sidebarOpen' | 'activeTab'>> {
    if (typeof window === 'undefined') return {}

    const sidebarOpen = localStorage.getItem(STORAGE_KEYS.SIDEBAR_OPEN)
    const activeTab = localStorage.getItem(STORAGE_KEYS.ACTIVE_TAB)

    return {
      sidebarOpen: sidebarOpen ? JSON.parse(sidebarOpen) : false,
      activeTab: (activeTab as 'chat' | 'artifacts' | 'history') || 'chat',
    }
  }

  /**
   * Save conversation data to localStorage
   */
  static saveConversationData(data: {
    messages?: any[]
    artifacts?: any[]
    commandHistory?: string[]
  }) {
    if (typeof window === 'undefined') return

    if (data.messages) {
      localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(data.messages))
    }
    
    if (data.artifacts) {
      localStorage.setItem(STORAGE_KEYS.ARTIFACTS, JSON.stringify(data.artifacts))
    }
    
    if (data.commandHistory) {
      localStorage.setItem(STORAGE_KEYS.COMMAND_HISTORY, JSON.stringify(data.commandHistory))
    }
  }

  /**
   * Load conversation data from localStorage
   */
  static loadConversationData(): {
    messages: any[]
    artifacts: any[]
    commandHistory: string[]
  } {
    if (typeof window === 'undefined') {
      return { messages: [], artifacts: [], commandHistory: [] }
    }

    const messages = localStorage.getItem(STORAGE_KEYS.MESSAGES)
    const artifacts = localStorage.getItem(STORAGE_KEYS.ARTIFACTS)
    const commandHistory = localStorage.getItem(STORAGE_KEYS.COMMAND_HISTORY)

    return {
      messages: messages ? JSON.parse(messages).map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      })) : [],
      artifacts: artifacts ? JSON.parse(artifacts) : [],
      commandHistory: commandHistory ? JSON.parse(commandHistory) : [],
    }
  }

  /**
   * Save session data to sessionStorage (temporary)
   */
  static saveSessionData(sessionData: AppState['currentSession']) {
    if (typeof window === 'undefined') return
    
    sessionStorage.setItem(STORAGE_KEYS.SESSION_DATA, JSON.stringify(sessionData))
  }

  /**
   * Load session data from sessionStorage
   */
  static loadSessionData(): AppState['currentSession'] | null {
    if (typeof window === 'undefined') return null
    
    const sessionData = sessionStorage.getItem(STORAGE_KEYS.SESSION_DATA)
    return sessionData ? JSON.parse(sessionData) : null
  }

  /**
   * Save last input value for restoration
   */
  static saveLastInput(input: string) {
    if (typeof window === 'undefined') return
    
    localStorage.setItem(STORAGE_KEYS.LAST_INPUT, input)
  }

  /**
   * Load last input value
   */
  static loadLastInput(): string {
    if (typeof window === 'undefined') return ''
    
    return localStorage.getItem(STORAGE_KEYS.LAST_INPUT) || ''
  }

  /**
   * Clear all stored state
   */
  static clearAllState() {
    if (typeof window === 'undefined') return

    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
      sessionStorage.removeItem(key)
    })
  }

  /**
   * Clear only conversation data (keep UI preferences)
   */
  static clearConversationData() {
    if (typeof window === 'undefined') return

    localStorage.removeItem(STORAGE_KEYS.MESSAGES)
    localStorage.removeItem(STORAGE_KEYS.ARTIFACTS)
    localStorage.removeItem(STORAGE_KEYS.COMMAND_HISTORY)
    localStorage.removeItem(STORAGE_KEYS.LAST_INPUT)
  }

  /**
   * Get storage usage information
   */
  static getStorageInfo(): {
    localStorage: { used: number; available: number }
    sessionStorage: { used: number; available: number }
  } {
    if (typeof window === 'undefined') {
      return { localStorage: { used: 0, available: 0 }, sessionStorage: { used: 0, available: 0 } }
    }

    const getStorageSize = (storage: Storage) => {
      let total = 0
      for (const key in storage) {
        if (storage.hasOwnProperty(key)) {
          total += storage[key].length + key.length
        }
      }
      return total
    }

    return {
      localStorage: {
        used: getStorageSize(localStorage),
        available: 5 * 1024 * 1024 - getStorageSize(localStorage), // 5MB limit
      },
      sessionStorage: {
        used: getStorageSize(sessionStorage),
        available: 5 * 1024 * 1024 - getStorageSize(sessionStorage), // 5MB limit
      },
    }
  }

  /**
   * Initialize session tracking
   */
  static initializeSession(): AppState['currentSession'] {
    const sessionData: AppState['currentSession'] = {
      startTime: Date.now(),
      messageCount: 0,
      lastActivity: Date.now(),
    }
    
    this.saveSessionData(sessionData)
    return sessionData
  }

  /**
   * Update session activity
   */
  static updateSessionActivity(messageCount?: number) {
    const currentSession = this.loadSessionData()
    if (!currentSession) return

    const updatedSession: AppState['currentSession'] = {
      ...currentSession,
      lastActivity: Date.now(),
      messageCount: messageCount !== undefined ? messageCount : currentSession.messageCount,
    }

    this.saveSessionData(updatedSession)
  }
}

/**
 * React hook for state persistence
 */
export function useStatePersistence<T>(
  key: string,
  defaultValue: T,
  storage: 'localStorage' | 'sessionStorage' = 'localStorage'
): [T, (value: T) => void] {
  const [state, setState] = React.useState<T>(() => {
    if (typeof window === 'undefined') return defaultValue

    const storageObj = storage === 'localStorage' ? localStorage : sessionStorage
    const saved = storageObj.getItem(key)
    
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch {
        return defaultValue
      }
    }
    
    return defaultValue
  })

  const setPersistedState = React.useCallback((value: T) => {
    setState(value)
    
    if (typeof window !== 'undefined') {
      const storageObj = storage === 'localStorage' ? localStorage : sessionStorage
      storageObj.setItem(key, JSON.stringify(value))
    }
  }, [key, storage])

  return [state, setPersistedState]
}

// Import React for the hook
import React from 'react'
