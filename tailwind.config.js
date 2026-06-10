/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50:  '#fdfcfa',
          100: '#faf8f5',
          200: '#f2ede6',
          300: '#e8e0d5',
        },
        ink: {
          900: '#1a1a1a',
          800: '#2c2c2c',
          700: '#3d3d3d',
          600: '#525252',
          400: '#8a8a8a',
          300: '#b0b0b0',
          200: '#d4d4d4',
          100: '#ebebeb',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse-slow 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-slow': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.55', transform: 'scale(0.92)' },
        },
      },
    },
  },
  plugins: [],
}
