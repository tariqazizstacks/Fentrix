/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        fg: 'rgb(var(--fg) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        brand: 'rgb(var(--brand) / <alpha-value>)',
        neon: { DEFAULT: '#00F078', bright: '#39FF88' },
        ember: { DEFAULT: '#FF6B35', soft: '#FF8A3D' },
      },
      fontFamily: {
        display: ['Sora', 'Helvetica Neue', 'Arial', 'sans-serif'],
        sans: ['Manrope', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 28px rgba(0,240,120,.28)',
        ember: '0 0 28px rgba(255,107,53,.38)',
      },
    },
  },
  plugins: [],
}
