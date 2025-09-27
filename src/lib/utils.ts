import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Glassmorphic variant utilities
export const glassVariants = {
  default: "glass-card",
  dark: "glass-card-dark", 
  vibrant: "glass-card-vibrant",
  soft: "glass-card-soft",
} as const

export type GlassVariant = keyof typeof glassVariants

// Animation utilities
export const animationVariants = {
  fadeIn: "animate-fade-in",
  slideUp: "animate-slide-up", 
  slideDown: "animate-slide-down",
  scaleIn: "animate-scale-in",
  shimmer: "glass-shimmer",
} as const

export type AnimationVariant = keyof typeof animationVariants

// Theme utilities
export const themeVariants = {
  light: "theme-light-glass",
  dark: "theme-dark-glass",
  vibrant: "theme-vibrant",
  soft: "theme-soft",
  highContrast: "high-contrast",
} as const

export type ThemeVariant = keyof typeof themeVariants

// Personalization utilities
export const personalizationVariants = {
  compact: "compact-mode",
  highContrast: "high-contrast",
  screenReader: "screen-reader-optimized",
  fontSizeSmall: "font-size-small",
  fontSizeMedium: "font-size-medium", 
  fontSizeLarge: "font-size-large",
} as const

export type PersonalizationVariant = keyof typeof personalizationVariants