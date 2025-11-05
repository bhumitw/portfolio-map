/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'pirate': ['Pirata One', 'cursive'],
        'uncial': ['Uncial Antiqua', 'cursive'],
      },
      colors: {
        parchment: {
          50: '#fefcf3',
          100: '#fef8e8',
          200: '#fbedc5',
          300: '#f6dc97',
          400: '#f0c369',
          500: '#eba948',
          600: '#de9031',
          700: '#c17726',
          800: '#9b5f25',
          900: '#7d4f23',
        },
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'scroll-unfurl': 'scroll-unfurl 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(251, 191, 36, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(251, 191, 36, 0.8)' },
        },
        'scroll-unfurl': {
          '0%': { transform: 'scaleY(0) rotateX(90deg)', opacity: '0' },
          '100%': { transform: 'scaleY(1) rotateX(0deg)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}