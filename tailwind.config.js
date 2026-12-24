/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        border: 'rgba(184,138,101,0.25)',
        input: '#E5E7EB',
        ring: '#A3A3A3',
        background: '#111111',
        'background-secondary': '#191919',
        'card': '#202020',
        'rose-gold': '#B88A65',
        'light-gold': '#D6B18E',
        'main-text': '#F5F5F5',
        'secondary-text': '#A5A5A5',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}