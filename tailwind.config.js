/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '320px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        // Dynamic OKLCH color tokens - will be overridden by CSS variables
        primary: {
          50: 'var(--primary-50, oklch(0.95 0.02 240))',
          100: 'var(--primary-100, oklch(0.90 0.04 240))',
          200: 'var(--primary-200, oklch(0.80 0.08 240))',
          300: 'var(--primary-300, oklch(0.70 0.12 240))',
          400: 'var(--primary-400, oklch(0.60 0.16 240))',
          500: 'var(--primary-500, oklch(0.50 0.20 240))',
          600: 'var(--primary-600, oklch(0.40 0.18 240))',
          700: 'var(--primary-700, oklch(0.30 0.15 240))',
          800: 'var(--primary-800, oklch(0.20 0.12 240))',
          900: 'var(--primary-900, oklch(0.10 0.08 240))',
          950: 'var(--primary-950, oklch(0.05 0.04 240))',
        },
        secondary: {
          50: 'var(--secondary-50, oklch(0.95 0.02 280))',
          100: 'var(--secondary-100, oklch(0.90 0.04 280))',
          200: 'var(--secondary-200, oklch(0.80 0.08 280))',
          300: 'var(--secondary-300, oklch(0.70 0.12 280))',
          400: 'var(--secondary-400, oklch(0.60 0.16 280))',
          500: 'var(--secondary-500, oklch(0.50 0.20 280))',
          600: 'var(--secondary-600, oklch(0.40 0.18 280))',
          700: 'var(--secondary-700, oklch(0.30 0.15 280))',
          800: 'var(--secondary-800, oklch(0.20 0.12 280))',
          900: 'var(--secondary-900, oklch(0.10 0.08 280))',
          950: 'var(--secondary-950, oklch(0.05 0.04 280))',
        },
        accent: {
          50: 'var(--accent-50, oklch(0.95 0.02 120))',
          100: 'var(--accent-100, oklch(0.90 0.04 120))',
          200: 'var(--accent-200, oklch(0.80 0.08 120))',
          300: 'var(--accent-300, oklch(0.70 0.12 120))',
          400: 'var(--accent-400, oklch(0.60 0.16 120))',
          500: 'var(--accent-500, oklch(0.50 0.20 120))',
          600: 'var(--accent-600, oklch(0.40 0.18 120))',
          700: 'var(--accent-700, oklch(0.30 0.15 120))',
          800: 'var(--accent-800, oklch(0.20 0.12 120))',
          900: 'var(--accent-900, oklch(0.10 0.08 120))',
          950: 'var(--accent-950, oklch(0.05 0.04 120))',
        },
        // Enhanced glassmorphic backgrounds with theme variants
        glass: {
          light: 'var(--glass-light, oklch(0.98 0.01 240 / 0.8))',
          dark: 'var(--glass-dark, oklch(0.15 0.02 240 / 0.8))',
          vibrant: 'var(--glass-vibrant, oklch(0.95 0.05 240 / 0.9))',
          soft: 'var(--glass-soft, oklch(0.96 0.02 240 / 0.7))',
        },
        // Dynamic semantic colors
        background: 'var(--background, oklch(0.98 0.01 240))',
        foreground: 'var(--foreground, oklch(0.15 0.02 240))',
        card: 'var(--card, oklch(0.99 0.01 240))',
        'card-foreground': 'var(--card-foreground, oklch(0.15 0.02 240))',
        popover: 'var(--popover, oklch(0.99 0.01 240))',
        'popover-foreground': 'var(--popover-foreground, oklch(0.15 0.02 240))',
        muted: 'var(--muted, oklch(0.96 0.01 240))',
        'muted-foreground': 'var(--muted-foreground, oklch(0.45 0.02 240))',
        border: 'var(--border, oklch(0.90 0.02 240))',
        input: 'var(--input, oklch(0.90 0.02 240))',
        ring: 'var(--ring, oklch(0.50 0.20 240))',
        destructive: 'var(--destructive, oklch(0.55 0.22 15))',
        'destructive-foreground': 'var(--destructive-foreground, oklch(0.98 0.01 240))',
      },
      backdropBlur: {
        xs: '2px',
        '4xl': '72px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'glass-shimmer': 'glassShimmer 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        glassShimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-2px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 30px rgba(59, 130, 246, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}
