/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdf9f0',
          100: '#faf0d7',
          200: '#f4dea0',
          300: '#ecc960',
          400: '#e4b332',
          500: '#d4941a',
          600: '#b87513',
          700: '#925810',
          800: '#764613',
          900: '#623b14',
        },
        surface: {
          50: '#1e2535',
          100: '#171d2c',
          200: '#131720',
          300: '#0f1319',
          400: '#0c1016',
          500: '#0a0c10',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
};
