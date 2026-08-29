/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'x-bg': '#000000',
        'x-surface': '#16181C',
        'x-border': '#2F3336',
        'x-text': '#E7E9EA',
        'x-text-muted': '#71767B',
        'x-blue': '#1D9BF0',
        'x-hover': '#181818',
        'x-red': '#F4212E',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}