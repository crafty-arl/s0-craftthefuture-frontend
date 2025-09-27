import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User, Session, AuthState } from '@/types';

interface AuthContextType extends AuthState {
  login: () => Promise<void>;
  logout: () => Promise<void>;
  createSession: () => Promise<Session>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    session: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  const login = async () => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      
      // Demo user login
      const user: User = {
        id: 'demo-user',
        email: 'demo@example.com',
        name: 'Demo User',
      };
      
      setAuthState(prev => ({
        ...prev,
        user,
        isAuthenticated: true,
        isLoading: false,
      }));
      
      await createSession();
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Login failed',
        isLoading: false,
      }));
    }
  };

  const logout = async () => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true }));
      
      // Clear local session
      localStorage.removeItem('corey-session');
      
      setAuthState({
        user: null,
        session: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Logout failed',
        isLoading: false,
      }));
    }
  };

  const createSession = async (): Promise<Session> => {
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const threadId = `thread_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const session: Session = {
      userId: authState.user?.id || '',
      sessionId,
      threadId,
      createdAt: new Date().toISOString(),
      lastActivity: new Date().toISOString(),
    };
    
    setAuthState(prev => ({ ...prev, session }));
    
    // Store session in localStorage for persistence
    localStorage.setItem('corey-session', JSON.stringify(session));
    
    return session;
  };

  const refreshSession = async () => {
    const storedSession = localStorage.getItem('corey-session');
    if (storedSession && authState.user) {
      try {
        const session = JSON.parse(storedSession) as Session;
        setAuthState(prev => ({ ...prev, session }));
      } catch (error) {
        console.error('Failed to restore session:', error);
        await createSession();
      }
    }
  };

  // Initialize auth state
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // For demo purposes, auto-authenticate with demo user
        const demoUser: User = {
          id: 'demo-user-123',
          email: 'demo@example.com',
          name: 'Demo User',
        };
        
        setAuthState(prev => ({
          ...prev,
          user: demoUser,
          isAuthenticated: true,
          isLoading: false,
        }));
        
        // Create a demo session
        await createSession();
      } catch (error) {
        console.error('Auth initialization error:', error);
        setAuthState(prev => ({
          ...prev,
          error: error instanceof Error ? error.message : 'Auth initialization failed',
          isLoading: false,
        }));
      }
    };

    initializeAuth();
  }, []);

  const value: AuthContextType = {
    ...authState,
    login,
    logout,
    createSession,
    refreshSession,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
