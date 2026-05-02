import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        khmer: {
          dark: '#1a1a1a',
          darker: '#111111',
          gold: '#D4A853',
          'gold-light': '#E8C97A',
          red: '#C4302B',
          cream: '#F5F0E1',
          'cream-dark': '#E0D5C0',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
