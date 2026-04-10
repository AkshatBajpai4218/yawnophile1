/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#0a2e1b',
        },
        wood: {
          50: '#faf8f6',
          100: '#f5f1ed',
          200: '#ede5df',
          300: '#dcc9bd',
          400: '#c4a999',
          500: '#a68969',
          600: '#8b6f47',
          700: '#6b543a',
          800: '#574433',
          900: '#46372b',
          950: '#271e1a',
        },
        leaf: {
          50: '#f7fee7',
          100: '#edfecf',
          200: '#dbfba3',
          300: '#b8f46a',
          400: '#88d82a',
          500: '#65b827',
          600: '#4d8b2a',
          700: '#3d6b28',
          800: '#325424',
          900: '#2a4521',
          950: '#12260c',
        },
      },
      animation: {
        'grow': 'grow 3s ease-in-out forwards',
        'sway': 'sway 3s ease-in-out infinite',
        'wobble': 'wobble 0.5s ease-in-out',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'fade-in': 'fade-in 0.5s ease-in-out',
        'slide-up': 'slide-up 0.5s ease-out',
      },
      keyframes: {
        grow: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-1deg)' },
          '50%': { transform: 'rotate(1deg)' },
        },
        wobble: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(220, 38, 38, 0.7)' },
          '50%': { boxShadow: '0 0 0 10px rgba(220, 38, 38, 0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
