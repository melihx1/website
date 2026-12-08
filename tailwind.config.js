/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      colors: {
        ocean: {
          50: '#eef7fb', 100: '#d5ecf5', 200: '#a9d7ea', 300: '#6fb9d8', 400: '#3797bf',
          500: '#1a7aa3', 600: '#126188', 700: '#0f4e6f', 800: '#0c3b55', 900: '#0a2b40', 950: '#061a28',
        },
      },
      boxShadow: { card: '0 1px 2px rgb(6 26 40 / .06), 0 8px 24px -8px rgb(6 26 40 / .12)' },
    },
  },
  plugins: [],
};
