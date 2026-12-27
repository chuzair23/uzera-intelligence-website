/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        navy: {
          deep: '#071A38',
          dark: '#0B1630',
        },
        brand: {
          blue: '#3978F6',
        },
        white: '#FFFFFF',
        light: '#F5F7FB',
        gray: {
          muted: '#6B7280',
          light: '#E5E7EB',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '4.5xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.02em' }],
        '5xl': ['3rem', { lineHeight: '1', letterSpacing: '-0.02em' }],
        '6xl': ['3.75rem', { lineHeight: '1', letterSpacing: '-0.03em' }],
        '7xl': ['4.5rem', { lineHeight: '1', letterSpacing: '-0.03em' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-up-fast': 'slideUp 0.5s ease-out forwards',
        'fade-in-fast': 'fadeIn 0.4s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '28': '7rem',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #071A38 0%, #0B1630 100%)',
        'gradient-brand-subtle': 'linear-gradient(135deg, rgba(7, 26, 56, 0.05) 0%, rgba(57, 120, 246, 0.10) 100%)',
        'gradient-brand-light': 'linear-gradient(135deg, rgba(57, 120, 246, 0.10) 0%, rgba(7, 26, 56, 0.05) 100%)',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
