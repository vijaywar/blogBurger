/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0d0d14',
          secondary: '#13131e',
          card: '#16161f',
          elevated: '#1c1c2a',
        },
        border: {
          subtle: '#1e1e2e',
          default: '#2a2a3c',
          strong: '#3a3a50',
        },
        accent: {
          50: '#f0ebff',
          100: '#e0d5ff',
          200: '#c4adff',
          300: '#a97fff',
          400: '#9060ff',
          500: '#7c5cfc',
          600: '#6840e0',
          700: '#5530b8',
          800: '#3d2280',
          900: '#281655',
        },
        text: {
          primary: '#e8e8f0',
          secondary: '#9090b0',
          muted: '#56566e',
          inverse: '#0d0d14',
        },
        activity: {
          empty: '#1a1a28',
          low: '#3b1d8e',
          medium: '#5b2ed4',
          high: '#7c5cfc',
          max: '#a78bfa',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04)',
        'card-hover':
          '0 4px 20px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,92,252,0.3)',
        glow: '0 0 20px rgba(124,92,252,0.25)',
        'glow-strong': '0 0 40px rgba(124,92,252,0.4)',
      },
    },
  },
  plugins: [],
};
