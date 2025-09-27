// Core API types for Corey Worker Agent
export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface Session {
  userId: string;
  sessionId: string;
  threadId: string;
  createdAt: string;
  lastActivity: string;
}

export interface ArtifactCard {
  id: string;
  header: {
    title: string;
    subtitle?: string;
    type: 'hook' | 'tagline' | 'social_post' | 'content' | 'other';
  };
  body: {
    content: Array<{
      type: 'text' | 'image' | 'link';
      value: string;
    }>;
  };
  footer: {
    timestamp: string;
    source_prompt: string;
  };
  metadata?: {
    tags?: string[];
    category?: string;
    priority?: 'low' | 'medium' | 'high';
  };
}

export interface ConversationMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  type?: 'hook' | 'tagline' | 'social_post' | 'general';
}

export interface Conversation {
  id: string;
  title: string;
  messages: ConversationMessage[];
  createdAt: string;
  lastActivity: string;
  status: 'active' | 'archived' | 'deleted';
}

export interface GenerateRequest {
  prompt: string;
  type?: 'hook' | 'tagline' | 'social_post' | 'general';
  userId: string;
  sessionId: string;
  threadId: string;
}

export interface GenerateResponse {
  artifact_card: ArtifactCard;
  success: boolean;
  message?: string;
}

export interface MemoryRequest {
  userId: string;
  sessionId: string;
  threadId: string;
  preferences?: Record<string, any>;
}

export interface MemoryResponse {
  sessions: Session[];
  preferences: Record<string, any>;
  success: boolean;
  message?: string;
}

// Theme and UI types
export type ThemeMode = 'vibrant' | 'soft' | 'dark-glass' | 'light-glass';

export interface ThemeConfig {
  mode: ThemeMode;
  primaryHue: number;
  secondaryHue: number;
  accentHue: number;
  saturation: number;
  lightness: number;
}

export interface AuthState {
  user: User | null;
  session: Session | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Component prop types
export interface GlassCardProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark' | 'vibrant' | 'soft';
  className?: string;
  onClick?: () => void;
}

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export interface PromptInputProps {
  onSubmit: (prompt: string, type?: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

// API Error types
export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

export interface ApiResponse<T> {
  data?: T;
  error?: ApiError;
  success: boolean;
}
