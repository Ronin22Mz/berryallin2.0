/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6b46c1', // Morado
        secondary: '#2b6cb0', // Azul
      }
    },
  },
  plugins: [],
}