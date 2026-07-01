/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#22c55e',
          dark: '#16a34a',
          light: '#4ade80',
        },
        dark: {
          DEFAULT: '#0f172a',
          card: '#1e293b',
          sidebar: '#0c1222',
          border: '#334155',
        },
      },
    },
  },
  plugins: [],
};
