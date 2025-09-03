/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'rgb(255 255 255)',
        foreground: 'rgb(9 9 11)',
        border: 'rgb(228 228 231)'
      }
    },
  },
  plugins: [],
}
