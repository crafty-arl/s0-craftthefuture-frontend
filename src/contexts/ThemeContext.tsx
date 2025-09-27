import React, { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark' | 'system'
type ThemeVariant = 'default' | 'vibrant' | 'soft' | 'high-contrast'

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  defaultVariant?: ThemeVariant
  storageKey?: string
}

type ThemeProviderState = {
  theme: Theme
  variant: ThemeVariant
  setTheme: (theme: Theme) => void
  setVariant: (variant: ThemeVariant) => void
  // OKLCH color customization
  primaryHue: number
  secondaryHue: number
  accentHue: number
  setPrimaryHue: (hue: number) => void
  setSecondaryHue: (hue: number) => void
  setAccentHue: (hue: number) => void
}

const initialState: ThemeProviderState = {
  theme: 'system',
  variant: 'default',
  setTheme: () => null,
  setVariant: () => null,
  primaryHue: 240,
  secondaryHue: 280,
  accentHue: 120,
  setPrimaryHue: () => null,
  setSecondaryHue: () => null,
  setAccentHue: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = 'system',
  defaultVariant = 'default',
  storageKey = 'craft-the-future-theme',
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(storageKey)
      if (stored) {
        const parsed = JSON.parse(stored)
        return parsed.theme || defaultTheme
      }
    }
    return defaultTheme
  })

  const [variant, setVariant] = useState<ThemeVariant>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(storageKey)
      if (stored) {
        const parsed = JSON.parse(stored)
        return parsed.variant || defaultVariant
      }
    }
    return defaultVariant
  })

  const [primaryHue, setPrimaryHue] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(storageKey)
      if (stored) {
        const parsed = JSON.parse(stored)
        return parsed.primaryHue || 240
      }
    }
    return 240
  })

  const [secondaryHue, setSecondaryHue] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(storageKey)
      if (stored) {
        const parsed = JSON.parse(stored)
        return parsed.secondaryHue || 280
      }
    }
    return 280
  })

  const [accentHue, setAccentHue] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(storageKey)
      if (stored) {
        const parsed = JSON.parse(stored)
        return parsed.accentHue || 120
      }
    }
    return 120
  })

  useEffect(() => {
    const root = window.document.documentElement

    // Remove existing theme classes
    root.classList.remove('light', 'dark', 'theme-light-glass', 'theme-dark-glass', 'theme-vibrant', 'theme-soft', 'high-contrast')

    // Apply theme
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      root.classList.add(systemTheme)
    } else {
      root.classList.add(theme)
    }

    // Apply variant
    if (variant === 'high-contrast') {
      root.classList.add('high-contrast')
    } else if (variant === 'vibrant') {
      root.classList.add('theme-vibrant')
    } else if (variant === 'soft') {
      root.classList.add('theme-soft')
    } else {
      root.classList.add(theme === 'dark' ? 'theme-dark-glass' : 'theme-light-glass')
    }

    // Apply OKLCH color customization
    root.style.setProperty('--primary-hue', primaryHue.toString())
    root.style.setProperty('--secondary-hue', secondaryHue.toString())
    root.style.setProperty('--accent-hue', accentHue.toString())

    // Update CSS custom properties for OKLCH colors
    const updateOKLCHColors = () => {
      const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
      
      // Primary colors
      for (let i = 0; i <= 9; i++) {
        const lightness = isDark ? 0.95 - (i * 0.1) : 0.05 + (i * 0.1)
        const chroma = isDark ? 0.02 + (i * 0.02) : 0.02 + (i * 0.02)
        root.style.setProperty(`--primary-${i}50`, `oklch(${lightness} ${chroma} ${primaryHue})`)
      }

      // Secondary colors
      for (let i = 0; i <= 9; i++) {
        const lightness = isDark ? 0.95 - (i * 0.1) : 0.05 + (i * 0.1)
        const chroma = isDark ? 0.02 + (i * 0.02) : 0.02 + (i * 0.02)
        root.style.setProperty(`--secondary-${i}50`, `oklch(${lightness} ${chroma} ${secondaryHue})`)
      }

      // Accent colors
      for (let i = 0; i <= 9; i++) {
        const lightness = isDark ? 0.95 - (i * 0.1) : 0.05 + (i * 0.1)
        const chroma = isDark ? 0.02 + (i * 0.02) : 0.02 + (i * 0.02)
        root.style.setProperty(`--accent-${i}50`, `oklch(${lightness} ${chroma} ${accentHue})`)
      }
    }

    updateOKLCHColors()
  }, [theme, variant, primaryHue, secondaryHue, accentHue])

  // Save to localStorage
  useEffect(() => {
    const themeData = {
      theme,
      variant,
      primaryHue,
      secondaryHue,
      accentHue,
    }
    localStorage.setItem(storageKey, JSON.stringify(themeData))
  }, [theme, variant, primaryHue, secondaryHue, accentHue, storageKey])

  const value = {
    theme,
    variant,
    setTheme: (theme: Theme) => {
      setTheme(theme)
    },
    setVariant: (variant: ThemeVariant) => {
      setVariant(variant)
    },
    primaryHue,
    secondaryHue,
    accentHue,
    setPrimaryHue: (hue: number) => {
      setPrimaryHue(hue)
    },
    setSecondaryHue: (hue: number) => {
      setSecondaryHue(hue)
    },
    setAccentHue: (hue: number) => {
      setAccentHue(hue)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if (context === undefined)
    throw new Error('useTheme must be used within a ThemeProvider')

  return context
}