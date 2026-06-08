export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        dental: {
          ink: "#123044",
          teal: "#10b8b0",
          aqua: "#67e8f9",
          mint: "#9df5cf",
          sky: "#e0f7ff"
        }
      },
      boxShadow: {
        glow: "0 22px 70px rgba(16, 184, 176, 0.2)",
        soft: "0 16px 45px rgba(18, 48, 68, 0.1)"
      }
    }
  },
  plugins: []
};
