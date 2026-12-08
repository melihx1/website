/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      colors: {
        // Primary accent — warm sunset coral/orange (holiday vibe).
        sunset: {
          50: '#fff4f0', 100: '#ffe6dc', 200: '#ffc9b5', 300: '#ffa184', 400: '#ff7a54',
          500: '#fb5e34', 600: '#e8470f', 700: '#c0350c', 800: '#992d12', 900: '#7b2912', 950: '#431206',
        },
        // Turquoise sea — secondary accent and dark-mode surfaces.
        ocean: {
          50: '#effcfb', 100: '#c9f5f2', 200: '#96ebe8', 300: '#5bd9d6', 400: '#2cc0c0',
          500: '#13a0a3', 600: '#0d7f84', 700: '#10656a', 800: '#125054', 900: '#124448', 950: '#052b2e',
        },
        // Warm sand — light-mode page background.
        sand: {
          50: '#fbf7f1', 100: '#f5ece0', 200: '#ead7c0',
        },
      },
      boxShadow: { card: '0 1px 2px rgb(6 26 40 / .06), 0 8px 24px -8px rgb(6 26 40 / .12)' },
    },
  },
  plugins: [],
};
