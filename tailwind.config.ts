import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f9f5ff',
          100: '#f3ebff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
        dark: {
          bg: '#0f0f1e',
          surface: '#1a1a2e',
          border: '#2d2d44',
          hover: '#252538',
        }
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #a855f7 0%, #9333ea 100%)',
        'gradient-dark': 'linear-gradient(180deg, #1a1a2e 0%, #0f0f1e 100%)',
      }
    }
  },
  plugins: [],
}

export default config