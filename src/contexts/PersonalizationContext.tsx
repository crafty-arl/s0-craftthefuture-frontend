import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { ThemeConfig, ThemeMode } from '@/types';

interface PersonalizationSettings {
  // Theme preferences
  preferredTheme: ThemeMode;
  autoThemeSwitch: boolean;
  highContrast: boolean;
  
  // Color preferences
  primaryHue: number;
  secondaryHue: number;
  accentHue: number;
  saturation: number;
  lightness: number;
  
  // UI preferences
  reducedMotion: boolean;
  compactMode: boolean;
  showAnimations: boolean;
  
  // Content preferences
  defaultPromptType: 'general' | 'hook' | 'tagline' | 'social_post';
  autoSaveArtifacts: boolean;
  showTimestamps: boolean;
  
  // Accessibility
  fontSize: 'small' | 'medium' | 'large';
  screenReader: boolean;
}

interface PersonalizationContextType {
  settings: PersonalizationSettings;
  updateSettings: (updates: Partial<PersonalizationSettings>) => void;
  resetToDefaults: () => void;
  applyPersonalization: () => void;
}

const defaultSettings: PersonalizationSettings = {
  // Theme preferences
  preferredTheme: 'light-glass',
  autoThemeSwitch: false,
  highContrast: false,
  
  // Color preferences
  primaryHue: 240,
  secondaryHue: 280,
  accentHue: 120,
  saturation: 0.2,
  lightness: 0.5,
  
  // UI preferences
  reducedMotion: false,
  compactMode: false,
  showAnimations: true,
  
  // Content preferences
  defaultPromptType: 'general',
  autoSaveArtifacts: true,
  showTimestamps: true,
  
  // Accessibility
  fontSize: 'medium',
  screenReader: false,
};

const PersonalizationContext = createContext<PersonalizationContextType | undefined>(undefined);

interface PersonalizationProviderProps {
  children: ReactNode;
}

export function PersonalizationProvider({ children }: PersonalizationProviderProps) {
  const [settings, setSettings] = useState<PersonalizationSettings>(() => {
    const saved = localStorage.getItem('corey-personalization');
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  });

  const updateSettings = (updates: Partial<PersonalizationSettings>) => {
    const newSettings = { ...settings, ...updates };
    setSettings(newSettings);
    localStorage.setItem('corey-personalization', JSON.stringify(newSettings));
    applyPersonalization();
  };

  const resetToDefaults = () => {
    setSettings(defaultSettings);
    localStorage.removeItem('corey-personalization');
    applyPersonalization();
  };

  const applyPersonalization = () => {
    const root = document.documentElement;
    
    // Apply accessibility settings
    if (settings.reducedMotion) {
      root.style.setProperty('--animation-duration', '0.01ms');
      root.style.setProperty('--animation-iteration-count', '1');
    } else {
      root.style.removeProperty('--animation-duration');
      root.style.removeProperty('--animation-iteration-count');
    }

    // Apply font size
    const fontSizeMap = {
      small: '14px',
      medium: '16px',
      large: '18px',
    };
    root.style.setProperty('--base-font-size', fontSizeMap[settings.fontSize]);

    // Apply compact mode
    if (settings.compactMode) {
      root.classList.add('compact-mode');
    } else {
      root.classList.remove('compact-mode');
    }

    // Apply high contrast
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    // Apply screen reader optimizations
    if (settings.screenReader) {
      root.classList.add('screen-reader-optimized');
    } else {
      root.classList.remove('screen-reader-optimized');
    }

    // Auto theme switching based on system preference
    if (settings.autoThemeSwitch) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleThemeChange = (e: MediaQueryListEvent) => {
        const newTheme = e.matches ? 'dark-glass' : 'light-glass';
        updateSettings({ preferredTheme: newTheme });
      };
      
      mediaQuery.addEventListener('change', handleThemeChange);
      
      // Set initial theme
      const initialTheme = mediaQuery.matches ? 'dark-glass' : 'light-glass';
      if (settings.preferredTheme !== initialTheme) {
        updateSettings({ preferredTheme: initialTheme });
      }
      
      return () => mediaQuery.removeEventListener('change', handleThemeChange);
    }
  };

  useEffect(() => {
    applyPersonalization();
  }, [settings]);

  // Listen for system theme changes
  useEffect(() => {
    if (settings.autoThemeSwitch) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleThemeChange = (e: MediaQueryListEvent) => {
        const newTheme = e.matches ? 'dark-glass' : 'light-glass';
        updateSettings({ preferredTheme: newTheme });
      };
      
      mediaQuery.addEventListener('change', handleThemeChange);
      
      return () => mediaQuery.removeEventListener('change', handleThemeChange);
    }
  }, [settings.autoThemeSwitch]);

  const value: PersonalizationContextType = {
    settings,
    updateSettings,
    resetToDefaults,
    applyPersonalization,
  };

  return (
    <PersonalizationContext.Provider value={value}>
      {children}
    </PersonalizationContext.Provider>
  );
}

export function usePersonalization() {
  const context = useContext(PersonalizationContext);
  if (context === undefined) {
    throw new Error('usePersonalization must be used within a PersonalizationProvider');
  }
  return context;
}

// Helper hook for theme integration
export function usePersonalizedTheme() {
  const { settings } = usePersonalization();
  
  return {
    themeConfig: {
      mode: settings.preferredTheme,
      primaryHue: settings.primaryHue,
      secondaryHue: settings.secondaryHue,
      accentHue: settings.accentHue,
      saturation: settings.saturation,
      lightness: settings.lightness,
    } as ThemeConfig,
    accessibility: {
      reducedMotion: settings.reducedMotion,
      highContrast: settings.highContrast,
      fontSize: settings.fontSize,
      screenReader: settings.screenReader,
    },
    ui: {
      compactMode: settings.compactMode,
      showAnimations: settings.showAnimations,
      showTimestamps: settings.showTimestamps,
    },
    content: {
      defaultPromptType: settings.defaultPromptType,
      autoSaveArtifacts: settings.autoSaveArtifacts,
    },
  };
}
