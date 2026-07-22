/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#fff1f1',
          100: '#ffe0e0',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        }
      }
    }
  },
  plugins: []
}