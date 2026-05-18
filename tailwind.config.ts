import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ageas: {
          'purple-deep': '#3D2B5E',
          'purple': '#5B3F8E',
          'purple-soft': '#7B5FB0',
          'sky': '#7DC4E8',
          'sky-soft': '#B8DEF0',
          'orange': '#F47B20',
        },
        tier: {
          leader: '#5BB85B',
          strong: '#A8D86A',
          mid: '#F4D35E',
          weak: '#F08A4B',
          lagging: '#E04E3D',
        },
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-on-purple': 'var(--text-on-purple)',
        'border-subtle': 'var(--border-subtle)',
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
