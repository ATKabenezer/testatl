/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { atlNavy: "#0C1C3A", atlGold: "#D4AF37" }
    }
  },
  plugins: []
}