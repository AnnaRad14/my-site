/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Це каже Tailwind шукати класи у всіх файлах React
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        gold: '#D4AF37', // Наш фірмовий золотий колір
      }
    },
  },
  plugins: [],
}