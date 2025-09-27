# 🚀 Craft The Future: The New Inbox Experience

A progressive, single-page application (SPA) built to feel like both a real-time messaging interface and a creative command line. Designed for modern creators who need strategic, on-brand content fast — without the friction of traditional workflows.

## ✨ Features

### 🎨 **Glassmorphic Design with OKLCH Theming**
- Real-time OKLCH color tokens for personalized themes
- Elegant, legible visuals that remain tuned to your context
- Dynamic theme switching (Light, Dark, System, Vibrant, Soft, High Contrast)
- Customizable color hues for personalization

### 💻 **CLI-Powered Chat Experience**
- Terminal-style chat input with autocomplete
- Command history and keyboard navigation
- Built-in commands: `hook:`, `tagline:`, `remix`
- Blinking cursor and terminal aesthetics

### 🧠 **Artifact-Aware Memory**
- Corey remembers what you've made and why
- Threads, artifacts, and prompts live side by side
- Persistent, visually-rich Inbox panel
- Creative inbox + content archive + strategy board

### 🔐 **Crossmint Auth Integration**
- Secure authentication via Crossmint
- Creative identity linked to session and workspace preferences
- Cross-device synchronization

### 🌐 **PWA Capabilities**
- Installable as a native app
- Offline-ready with service worker
- Lightning-fast Vite frontend
- Zero load lag across desktop and mobile

## 🛠️ Tech Stack

### **Core Libraries**
- **React 19** - Modern React with concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool

### **UI & Animation**
- **Framer Motion** - Smooth animations and transitions
- **React Spring** - Physics-based animations
- **Tailwind CSS** - Utility-first styling with OKLCH colors
- **Lucide React** - Beautiful, consistent icons

### **Command Interface**
- **CMDK** - Fast, unstyled command menu component
- **Custom CLI Parser** - Terminal-style command processing

### **Design System**
- **Glassmorphic Components** - Custom glassmorphic UI components
- **OKLCH Color System** - Modern, perceptually uniform colors
- **Responsive Design** - Mobile-first approach

### **State Management**
- **React Context** - Theme and personalization state
- **Local Storage** - Persistent user preferences
- **Custom Hooks** - Reusable state logic

## 🏗️ Architecture

### **Component Structure**
```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── glass-card.tsx  # Glassmorphic card components
│   │   └── theme-toggle.tsx # Theme switching component
│   └── corey/              # Corey-specific components
│       ├── CLIChatBar.tsx  # Terminal-style chat input
│       └── InboxLayout.tsx # Main inbox layout
├── contexts/
│   └── ThemeContext.tsx    # Theme and personalization state
├── api/
│   └── corey.ts           # Corey Worker Agent API integration
└── lib/
    └── utils.ts           # Utility functions and variants
```

### **Key Components**

#### **InboxLayout**
The main application layout featuring:
- Collapsible sidebar with tabs (Chat, Artifacts, History)
- Real-time message display with animations
- Integrated CLI chat bar
- Responsive design with mobile support

#### **CLIChatBar**
Terminal-style command interface with:
- Command autocomplete and suggestions
- Command history with arrow key navigation
- Built-in commands for content generation
- Blinking cursor and terminal aesthetics

#### **ThemeContext**
Comprehensive theming system with:
- OKLCH color customization
- Multiple theme variants
- Real-time color updates
- Persistent user preferences

## 🎨 Design System

### **Glassmorphic Components**
- `GlassCard` - Base glassmorphic card with variants
- `GlassPanel` - Soft glassmorphic panel
- `GlassModal` - Vibrant glassmorphic modal
- `GlassInput` - Glassmorphic input field
- `GlassButton` - Glassmorphic button with hover effects

### **Color System**
- **Primary Colors** - Customizable hue (default: 240°)
- **Secondary Colors** - Complementary colors
- **Accent Colors** - Highlight colors
- **Semantic Colors** - Background, foreground, borders

### **Animation System**
- **Framer Motion** - Layout animations and transitions
- **React Spring** - Physics-based micro-interactions
- **Custom Animations** - Fade, slide, scale, shimmer effects

## 🚀 Getting Started

### **Prerequisites**
- Node.js 20.18.0 or higher
- npm or yarn package manager

### **Installation**
```bash
# Clone the repository
git clone <repository-url>
cd s0-craftthefuture-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### **Environment Setup**
Create a `.env.local` file:
```env
VITE_API_BASE_URL=https://etherith-memory-extractor.carl-6e7.workers.dev
```

## 🎯 Usage

### **Basic Commands**
- `hook: [prompt]` - Generate a marketing hook
- `tagline: [prompt]` - Create a brand tagline
- `remix [id]` - Remix an existing artifact

### **Navigation**
- **Sidebar Toggle** - Click menu button or use keyboard shortcut
- **Tab Switching** - Click Chat, Artifacts, or History tabs
- **Theme Switching** - Use theme toggle in header

### **Keyboard Shortcuts**
- `↑/↓` - Navigate command history
- `Tab` - Autocomplete commands
- `Escape` - Clear input or close suggestions
- `Enter` - Send message or execute command

## 🔧 Configuration

### **Theme Customization**
```typescript
// Customize theme in ThemeContext
const { setTheme, setVariant, setPrimaryHue } = useTheme()

// Available themes
setTheme('light' | 'dark' | 'system')

// Available variants
setVariant('default' | 'vibrant' | 'soft' | 'high-contrast')

// Customize color hue (0-360)
setPrimaryHue(240)
```

### **Glassmorphic Variants**
```typescript
// Use different glassmorphic variants
<GlassCard variant="default" />    // Standard glass effect
<GlassCard variant="vibrant" />    // Colorful glass effect
<GlassCard variant="soft" />       // Subtle glass effect
<GlassCard variant="dark" />       // Dark glass effect
```

## 🌟 Future Enhancements

### **Planned Features**
- **Agent Ecosystem** - Nia for campaign planning, Cleo for design feedback
- **Advanced Memory** - Semantic search and content relationships
- **Collaboration** - Multi-user workspaces and sharing
- **Analytics** - Content performance and usage insights

### **Technical Improvements**
- **Offline Support** - Enhanced offline capabilities
- **Performance** - Virtual scrolling for large datasets
- **Accessibility** - Enhanced screen reader support
- **Testing** - Comprehensive test coverage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Framer Motion** - For smooth animations
- **React Spring** - For physics-based interactions
- **CMDK** - For the command interface
- **Tailwind CSS** - For the utility-first styling
- **Lucide** - For the beautiful icons

---

**Built with ❤️ for creators who want to craft the future of content.**
