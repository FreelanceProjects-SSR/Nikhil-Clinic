export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        dental: {
          ink: "#2f2412",
          gold: "#b8860b",
          honey: "#d7a52f",
          cream: "#fff8e6",
          pearl: "#fffdf7"
        }
      },
      boxShadow: {
        glow: "0 22px 70px rgba(184, 134, 11, 0.22)",
        soft: "0 16px 45px rgba(47, 36, 18, 0.1)"
      }
    }
  },
  plugins: []
};
