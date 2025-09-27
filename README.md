# Corey Inbox - AI Content Generation Interface

A modern, glassmorphic single-page application (SPA) for the Corey AI agent, built with Vite, React, TypeScript, and enhanced with advanced theming and personalization features.

## 🌟 Features

### 🔐 Authentication & Identity
- **Crossmint Integration**: Secure authentication with Crossmint for user identity management
- **Session Management**: Persistent sessions with automatic restoration
- **Demo Mode**: Fallback authentication for development and testing

### 🎨 Advanced Theming & Personalization
- **OKLCH Color System**: Modern color space with dynamic hue, saturation, and lightness adjustments
- **Glassmorphism Effects**: Beautiful glass-like UI with backdrop blur and transparency
- **Theme Modes**: 
  - Light Glass: Clean, bright interface with subtle transparency
  - Dark Glass: Elegant dark mode with enhanced contrast
  - Vibrant: High-saturation colors for creative workflows
  - Soft: Muted, gentle colors for extended use
- **Dynamic Personalization**: User-driven theme customization with accessibility support
- **Auto Theme Switching**: Automatic theme changes based on system preferences

### 📱 Responsive Design
- **Mobile-First**: Optimized for all screen sizes
- **Progressive Web App**: Installable with offline support
- **Touch-Friendly**: Gesture support and mobile-optimized interactions

### 🎭 Animations & Interactions
- **Framer Motion**: Smooth, performant animations throughout the interface
- **Micro-Interactions**: Hover effects, loading states, and transition animations
- **Reduced Motion Support**: Respects user accessibility preferences

### 🧠 AI Content Generation
- **Real-time Chat**: Live conversation with Corey AI agent
- **Content Types**: Support for hooks, taglines, social posts, and general content
- **Artifact Management**: View, organize, and manage generated content
- **Remix Functionality**: Regenerate content with the same prompt for variations

### 🔧 Accessibility & Usability
- **WCAG Compliance**: High contrast ratios and keyboard navigation
- **Screen Reader Support**: Optimized for assistive technologies
- **Font Size Options**: Small, medium, and large text sizes
- **Compact Mode**: Reduced spacing for power users
- **High Contrast Mode**: Enhanced visibility for users with visual impairments

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + OKLCH colors
- **Animations**: Framer Motion
- **UI Components**: Shadcn/ui + Radix primitives
- **Authentication**: Crossmint SDK
- **State Management**: React Context + Local Storage

### Project Structure
```
src/
├── components/
│   ├── corey/           # Corey-specific components
│   │   ├── ArtifactCard.tsx
│   │   ├── ConversationPanel.tsx
│   │   ├── GlassCard.tsx
│   │   ├── PromptInput.tsx
│   │   ├── SectionHeader.tsx
│   │   └── Sidebar.tsx
│   └── ui/              # Reusable UI components
├── contexts/            # React contexts
│   ├── AuthContext.tsx
│   ├── PersonalizationContext.tsx
│   └── ThemeContext.tsx
├── pages/               # Page components
│   └── Inbox.tsx
├── api/                 # API integration
│   └── corey.ts
├── types/               # TypeScript definitions
│   └── index.ts
└── utils/               # Utility functions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20.11.0 or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd s0-craftthefuture-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your configuration:
   ```env
   VITE_CROSSMINT_CLIENT_ID=your_crossmint_client_id_here
   VITE_CROSSMINT_ENVIRONMENT=staging
   VITE_API_BASE_URL=https://etherith-memory-extractor.carl-6e7.workers.dev
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` - The Corey Inbox interface will load as the main application

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## 🎨 Theming & Customization

### OKLCH Color System
The application uses OKLCH (OK Lightness Chroma Hue) color space for:
- **Better Color Consistency**: More perceptually uniform colors
- **Dynamic Theming**: Easy hue, saturation, and lightness adjustments
- **Accessibility**: Better contrast ratio calculations

### Theme Configuration
Themes are configured in `src/contexts/ThemeContext.tsx`:

```typescript
const themeConfig: ThemeConfig = {
  mode: 'light-glass',
  primaryHue: 240,      // Blue
  secondaryHue: 280,    // Purple
  accentHue: 120,       // Green
  saturation: 0.2,      // 20% saturation
  lightness: 0.5,       // 50% lightness
};
```

### Personalization Options
Users can customize:
- **Theme Mode**: Choose from 4 predefined themes
- **Color Preferences**: Adjust hue, saturation, and lightness
- **UI Preferences**: Compact mode, animations, timestamps
- **Accessibility**: Font size, high contrast, reduced motion
- **Content Preferences**: Default prompt type, auto-save settings

## 🔌 API Integration

### Corey API Endpoints
The application integrates with the following endpoints:

- `POST /generate` - Generate new content
- `GET /artifacts` - Fetch user's artifacts
- `GET /memory` - Load user sessions and preferences
- `POST /memory` - Store user preferences
- `POST /artifacts/{id}/remix` - Remix existing artifacts

### Authentication Flow
1. User authenticates via Crossmint
2. Session is created with `userId`, `sessionId`, and `threadId`
3. All API calls include authentication headers
4. Session persists across browser refreshes

## 🎯 Usage Guide

### Starting a Conversation
1. Click "New Conversation" in the sidebar or header
2. Select a content type (Hook, Tagline, Social Post, or General)
3. Enter your prompt in the text area
4. Click the send button or press Enter

### Managing Artifacts
- **View**: Click on any artifact to see the full content
- **Copy**: Use the copy button to copy content to clipboard
- **Remix**: Click the remix button to generate variations
- **Organize**: Use the sidebar to filter and search artifacts

### Customizing Your Experience
1. Open the sidebar (menu button on mobile)
2. Use the theme selector to change appearance
3. Adjust personalization settings for your preferences
4. Settings are automatically saved and restored

## 🛠️ Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style
- **TypeScript**: Strict mode enabled
- **ESLint**: Configured with React and TypeScript rules
- **Prettier**: Code formatting (if configured)
- **Conventional Commits**: Use semantic commit messages

### Component Guidelines
- Use TypeScript interfaces for all props
- Implement proper error boundaries
- Follow accessibility best practices
- Use Framer Motion for animations
- Apply glassmorphism styles consistently

## 🚀 Deployment

### Environment Setup
1. Set production environment variables
2. Configure Crossmint for production
3. Update API endpoints to production URLs

### Build Optimization
- Vite automatically optimizes the build
- Code splitting is enabled
- Assets are minified and compressed
- Service worker for offline support

### Hosting Options
- **Vercel**: Recommended for Vite applications
- **Netlify**: Good for static hosting
- **AWS S3 + CloudFront**: For enterprise deployments
- **GitHub Pages**: For open source projects

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Development Guidelines
- Follow the existing code style
- Add TypeScript types for new features
- Test on multiple devices and browsers
- Ensure accessibility compliance
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Shadcn/ui** for the excellent component library
- **Framer Motion** for smooth animations
- **Tailwind CSS** for utility-first styling
- **Crossmint** for authentication services
- **Vite** for the fast development experience

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples
- Contact the development team

---

Built with ❤️ for the Craft The Future community.