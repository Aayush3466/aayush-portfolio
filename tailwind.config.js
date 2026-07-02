/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f1e8d7",
        paperDeep: "#e7dcc6",
        ink: "#2a1a12",
        inkSoft: "#4a3226",
        rust: "#b95a34",
        rustDeep: "#8a3f22",
        clay: "#c98a5f",
        moss: "#5a6d3f",
        night: "#1a120c",
        cream: "#faf3e5",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        hand: ["Caveat", "cursive"],
      },
      letterSpacing: {
        widerx: "0.18em",
      },
    },
  },
  plugins: [],
};
