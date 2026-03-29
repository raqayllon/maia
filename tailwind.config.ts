import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      colors: {
        bk: '#0e1117',
        bg: '#f8f9fb',
        gr: '#f1f3f6',
        tx: '#0e1117',
        tx2: '#5c6370',
        tx3: '#9ca3af',
        ln: '#e2e5eb',
        bl: '#1a3a6b',
        bl2: '#25508a',
        'bl-bg': '#eaf0fa',
        'bl-tx': '#142d54',
      },
      animation: {
        shimmer: 'shimmer 6s ease infinite',
        'pill-scroll': 'pill-scroll 8s linear infinite',
        float: 'float 4s ease-in-out infinite',
        glow: 'glow 2.5s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'pill-scroll': {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
