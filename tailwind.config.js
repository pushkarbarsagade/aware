/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aware: {
          dark: '#0A0F1D',
          navy: '#0F172A',
          charcoal: '#1E293B',
          muted: '#64748B',
          light: '#F8FAFC',
          cream: '#FFFDF9',
        },
        food: {
          primary: '#EA580C', // vibrant warm orange
          hover: '#C2410C',
          accent: '#16A34A',  // fresh green
          bg: '#FFFBF5',
          card: '#FFFFFF',
          tag: '#FFEDD5',
          border: '#FED7AA',
          light: '#FFF7ED',
          badge: '#F97316',
        },
        health: {
          primary: '#0284C7', // bright cyan/blue
          hover: '#0369A1',
          accent: '#7C3AED',  // violet
          bg: '#F8FAFC',
          card: '#FFFFFF',
          tag: '#E0F2FE',
          border: '#BAE6FD',
          light: '#F0F9FF',
          badge: '#0EA5E9',
        },
        eco: {
          primary: '#059669', // emerald green
          hover: '#047857',
          accent: '#0D9488',  // teal
          bg: '#F7FAF7',
          card: '#FFFFFF',
          tag: '#D1FAE5',
          border: '#A7F3D0',
          light: '#ECFDF5',
          badge: '#10B981',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        pulseSlow: 'pulseSlow 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
