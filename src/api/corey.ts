// Corey Worker Agent API Integration
const COREY_API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://etherith-memory-extractor.carl-6e7.workers.dev'
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API === 'true' || true // Enable mock for development

export interface CoreyMessage {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
  type: 'message' | 'command' | 'artifact'
}

export interface Artifact {
  id: string
  type: 'hook' | 'tagline' | 'campaign' | 'remix'
  content: string
  metadata: {
    prompt: string
    createdAt: Date
    remixCount?: number
    tags?: string[]
  }
}

export interface CoreyResponse {
  message: string
  artifacts?: Artifact[]
  suggestions?: string[]
  error?: string
}

export interface CoreyCommand {
  command: string
  args: string[]
  context?: string
}

class CoreyAPI {
  private baseUrl: string
  private sessionId: string

  constructor() {
    this.baseUrl = COREY_API_BASE
    this.sessionId = this.getOrCreateSessionId()
  }

  private getOrCreateSessionId(): string {
    let sessionId = localStorage.getItem('corey-session-id')
    if (!sessionId) {
      sessionId = `corey-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem('corey-session-id', sessionId)
    }
    return sessionId
  }

  private async makeRequest(endpoint: string, options: RequestInit = {}): Promise<Response> {
    const url = `${this.baseUrl}${endpoint}`
    
    const defaultHeaders = {
      'Content-Type': 'application/json',
      'X-Session-ID': this.sessionId,
    }

    const response = await fetch(url, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    })

    if (!response.ok) {
      throw new Error(`Corey API error: ${response.status} ${response.statusText}`)
    }

    return response
  }

  async sendMessage(message: string, context?: string): Promise<CoreyResponse> {
    try {
      const response = await this.makeRequest('/corey/chat', {
        method: 'POST',
        body: JSON.stringify({
          message,
          context,
          sessionId: this.sessionId,
        }),
      })

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Error sending message to Corey:', error)
      return {
        message: 'Sorry, I encountered an error. Please try again.',
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  }

  async executeCommand(command: CoreyCommand): Promise<CoreyResponse> {
    try {
      const response = await this.makeRequest('/corey/command', {
        method: 'POST',
        body: JSON.stringify({
          command: command.command,
          args: command.args,
          context: command.context,
          sessionId: this.sessionId,
        }),
      })

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Error executing command:', error)
      return {
        message: `Error executing command: ${command.command}`,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  }

  async generateHook(prompt: string): Promise<CoreyResponse> {
    return this.executeCommand({
      command: 'hook:',
      args: [prompt],
      context: 'Generate a compelling marketing hook'
    })
  }

  async generateTagline(prompt: string): Promise<CoreyResponse> {
    return this.executeCommand({
      command: 'tagline:',
      args: [prompt],
      context: 'Create a memorable brand tagline'
    })
  }

  async remixArtifact(artifactId: string, variation?: string): Promise<CoreyResponse> {
    return this.executeCommand({
      command: 'remix',
      args: [artifactId, ...(variation ? [variation] : [])],
      context: 'Remix existing artifact with new variations'
    })
  }

  async getArtifacts(): Promise<Artifact[]> {
    try {
      const response = await this.makeRequest(`/corey/artifacts?sessionId=${this.sessionId}`)
      const data = await response.json()
      return data.artifacts || []
    } catch (error) {
      console.error('Error fetching artifacts:', error)
      return []
    }
  }

  async saveArtifact(artifact: Omit<Artifact, 'id'>): Promise<Artifact> {
    try {
      const response = await this.makeRequest('/corey/artifacts', {
        method: 'POST',
        body: JSON.stringify({
          ...artifact,
          sessionId: this.sessionId,
        }),
      })

      const data = await response.json()
      return data.artifact
    } catch (error) {
      console.error('Error saving artifact:', error)
      throw error
    }
  }

  async deleteArtifact(artifactId: string): Promise<boolean> {
    try {
      await this.makeRequest(`/corey/artifacts/${artifactId}`, {
        method: 'DELETE',
      })
      return true
    } catch (error) {
      console.error('Error deleting artifact:', error)
      return false
    }
  }

  async getConversationHistory(): Promise<CoreyMessage[]> {
    try {
      const response = await this.makeRequest(`/corey/history?sessionId=${this.sessionId}`)
      const data = await response.json()
      return data.messages || []
    } catch (error) {
      console.error('Error fetching conversation history:', error)
      return []
    }
  }

  async clearConversation(): Promise<boolean> {
    try {
      await this.makeRequest('/corey/clear', {
        method: 'POST',
        body: JSON.stringify({ sessionId: this.sessionId }),
      })
      return true
    } catch (error) {
      console.error('Error clearing conversation:', error)
      return false
    }
  }

  // Health check
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.makeRequest('/health')
      return response.ok
    } catch (error) {
      console.error('Corey API health check failed:', error)
      return false
    }
  }
}

// Mock API for development and testing
class MockCoreyAPI extends CoreyAPI {
  private mockArtifacts: Artifact[] = []
  private mockMessages: CoreyMessage[] = []

  async sendMessage(message: string, context?: string): Promise<CoreyResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))
    
    const responses = [
      "I understand you're looking for help with that. Let me assist you with creating compelling content.",
      "That's an interesting request! I can help you craft something amazing for that.",
      "Great idea! I'll help you develop that concept into something engaging and effective.",
      "I love working on projects like this. Let me create something special for you.",
      "Perfect! I'm excited to help you with this creative challenge."
    ]
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    
    return {
      message: randomResponse,
      suggestions: [
        "Try asking for a specific type of content",
        "Be more specific about your target audience",
        "Consider adding more context about your brand"
      ]
    }
  }

  async executeCommand(command: CoreyCommand): Promise<CoreyResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000))
    
    if (command.command === 'hook:') {
      const hooks = [
        "Transform your productivity with AI-powered insights that adapt to your workflow.",
        "Stop juggling multiple tools. Start mastering your craft with intelligent automation.",
        "The future of productivity isn't about doing more—it's about doing what matters most.",
        "Unlock your creative potential with tools that think as fast as you do.",
        "From chaos to clarity: the productivity app that actually understands your goals."
      ]
      
      const hook = hooks[Math.floor(Math.random() * hooks.length)]
      const artifact: Artifact = {
        id: `hook-${Date.now()}`,
        type: 'hook',
        content: hook,
        metadata: {
          prompt: command.args.join(' '),
          createdAt: new Date(),
          tags: ['productivity', 'AI', 'workflow']
        }
      }
      
      this.mockArtifacts.unshift(artifact)
      
      return {
        message: `Here's a compelling hook for your productivity app:\n\n"${hook}"\n\nThis hook focuses on the transformation and value proposition that resonates with busy professionals.`,
        artifacts: [artifact]
      }
    }
    
    if (command.command === 'tagline:') {
      const taglines = [
        "Creative AI for the Modern Designer",
        "Where Ideas Meet Intelligence",
        "Design Smarter, Create Faster",
        "The Future of Creative Workflows",
        "Intelligence Amplified, Creativity Unleashed"
      ]
      
      const tagline = taglines[Math.floor(Math.random() * taglines.length)]
      const artifact: Artifact = {
        id: `tagline-${Date.now()}`,
        type: 'tagline',
        content: tagline,
        metadata: {
          prompt: command.args.join(' '),
          createdAt: new Date(),
          tags: ['branding', 'creative', 'AI']
        }
      }
      
      this.mockArtifacts.unshift(artifact)
      
      return {
        message: `Here's a memorable tagline for your creative AI platform:\n\n"${tagline}"\n\nThis tagline emphasizes the synergy between human creativity and AI intelligence.`,
        artifacts: [artifact]
      }
    }
    
    if (command.command === 'remix') {
      const originalArtifact = this.mockArtifacts.find(a => a.id === command.args[0])
      if (originalArtifact) {
        const remixContent = `${originalArtifact.content} (Remixed)`
        const artifact: Artifact = {
          id: `remix-${Date.now()}`,
          type: originalArtifact.type,
          content: remixContent,
          metadata: {
            prompt: `Remix of: ${originalArtifact.metadata.prompt}`,
            createdAt: new Date(),
            remixCount: (originalArtifact.metadata.remixCount || 0) + 1,
            tags: [...(originalArtifact.metadata.tags || []), 'remix']
          }
        }
        
        this.mockArtifacts.unshift(artifact)
        
        return {
          message: `Here's a remix of your original content:\n\n"${remixContent}"\n\nI've added a fresh perspective while maintaining the core message.`,
          artifacts: [artifact]
        }
      }
    }
    
    return {
      message: `Command "${command.command}" executed successfully!`,
      suggestions: ["Try 'hook: [prompt]' for marketing hooks", "Try 'tagline: [prompt]' for brand taglines"]
    }
  }

  async getArtifacts(): Promise<Artifact[]> {
    await new Promise(resolve => setTimeout(resolve, 500))
    return this.mockArtifacts
  }

  async getConversationHistory(): Promise<CoreyMessage[]> {
    await new Promise(resolve => setTimeout(resolve, 300))
    return this.mockMessages
  }

  async healthCheck(): Promise<boolean> {
    return true
  }
}

// Export singleton instance
export const coreyAPI = USE_MOCK_API ? new MockCoreyAPI() : new CoreyAPI()

// Export types and utilities
export type { CoreyAPI }
export { COREY_API_BASE }