/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fredoka One"', 'Nunito', 'sans-serif'],
        body: ['Nunito', 'Inter', 'sans-serif'],
      },
      colors: {
        wonder: '#c084fc',
        story: '#fb923c',
        explore: '#38bdf8',
        learn: '#a78bfa',
        practice: '#4ade80',
        challenge: '#f472b6',
        celebration: '#facc15',
        gold: '#facc15',
      }
    },
  },
  plugins: [],
};
