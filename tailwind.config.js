/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        mk: {
          bg: "#0a0906",
          panel: "#12100b",
          panel2: "#181410",
          gold: "#d4af37",
          goldLight: "#f2d879",
          goldDim: "#8a7128",
          line: "#3a2f16"
        }
      },
      fontFamily: {
        display: ["'Cinzel'", "serif"],
        body: ["'Inter'", "sans-serif"]
      },
      backgroundImage: {
        circuit: "url('/circuit.svg')"
      }
    }
  },
  plugins: []
};
