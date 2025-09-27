import React from 'react'
import { motion } from 'framer-motion'
import { Sun, Moon, Monitor, Palette, Contrast } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { GlassButton } from './glass-card'
import { cn } from '@/lib/utils'

export const ThemeToggle: React.FC<{ className?: string }> = ({ className }) => {
  const { theme, variant, setTheme, setVariant, primaryHue, setPrimaryHue } = useTheme()

  const themeOptions = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
  ] as const

  const variantOptions = [
    { value: 'default', label: 'Default', icon: Palette },
    { value: 'vibrant', label: 'Vibrant', icon: Palette },
    { value: 'soft', label: 'Soft', icon: Palette },
    { value: 'high-contrast', label: 'High Contrast', icon: Contrast },
  ] as const

  return (
    <div className={cn('flex items-center space-x-2', className)}>
      {/* Theme Toggle */}
      <div className="flex items-center space-x-1">
        {themeOptions.map(({ value, label, icon: Icon }) => (
          <motion.button
            key={value}
            onClick={() => setTheme(value)}
            className={cn(
              'p-2 rounded-md transition-colors',
              theme === value
                ? 'bg-primary-500/20 text-primary-500'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            )}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title={label}
          >
            <Icon className="w-4 h-4" />
          </motion.button>
        ))}
      </div>

      {/* Variant Toggle */}
      <div className="flex items-center space-x-1">
        {variantOptions.map(({ value, label, icon: Icon }) => (
          <motion.button
            key={value}
            onClick={() => setVariant(value)}
            className={cn(
              'p-2 rounded-md transition-colors',
              variant === value
                ? 'bg-accent-500/20 text-accent-500'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            )}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title={label}
          >
            <Icon className="w-4 h-4" />
          </motion.button>
        ))}
      </div>

      {/* Color Hue Slider */}
      <div className="flex items-center space-x-2 ml-4">
        <span className="text-xs text-white/70">Hue:</span>
        <input
          type="range"
          min="0"
          max="360"
          value={primaryHue}
          onChange={(e) => setPrimaryHue(Number(e.target.value))}
          className="w-20 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, 
              hsl(${primaryHue}, 70%, 50%), 
              hsl(${(primaryHue + 120) % 360}, 70%, 50%), 
              hsl(${(primaryHue + 240) % 360}, 70%, 50%))`
          }}
        />
      </div>
    </div>
  )
}
