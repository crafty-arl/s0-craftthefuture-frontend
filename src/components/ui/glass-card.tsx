import React from 'react'
import { motion } from 'framer-motion'
import { cn, glassVariants, animationVariants, type GlassVariant, type AnimationVariant } from '@/lib/utils'

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: GlassVariant
  animation?: AnimationVariant
  interactive?: boolean
  children: React.ReactNode
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = 'default', animation, interactive = false, children, ...props }, ref) => {
    const baseClasses = cn(
      'glass-card rounded-lg p-6 transition-all duration-300',
      glassVariants[variant],
      animation && animationVariants[animation],
      interactive && 'glass-interactive cursor-pointer',
      className
    )

    const motionProps = {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3, ease: 'easeOut' },
      whileHover: interactive ? { y: -2, transition: { duration: 0.2 } } : undefined,
      whileTap: interactive ? { y: 0, transition: { duration: 0.1 } } : undefined,
    }

    return (
      <motion.div
        ref={ref}
        className={baseClasses}
        {...motionProps}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)

GlassCard.displayName = 'GlassCard'

// Specialized glass card variants
export const GlassPanel = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, ...props }, ref) => (
    <GlassCard
      ref={ref}
      className={cn('glass-card-soft border-0 shadow-xl', className)}
      {...props}
    />
  )
)

GlassPanel.displayName = 'GlassPanel'

export const GlassModal = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, ...props }, ref) => (
    <GlassCard
      ref={ref}
      className={cn('glass-card-vibrant border-0 shadow-2xl max-w-md mx-auto', className)}
      {...props}
    />
  )
)

GlassModal.displayName = 'GlassModal'

export const GlassInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'glass-input flex h-10 w-full rounded-md border border-white/20 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
)

GlassInput.displayName = 'GlassInput'

export const GlassButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'glass-button inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
)

GlassButton.displayName = 'GlassButton'
