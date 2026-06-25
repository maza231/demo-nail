import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette soft, beauty-focused: nude/rosa cipria + bordeaux elegante
        cream: "#FAF6F2",
        nude: "#EFE3DA",
        blush: "#E7BEB0",
        rose: "#D89A8B",
        mauve: "#A86C73",
        wine: "#6E3B47",
        ink: "#2B2326",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(110, 59, 71, 0.18)",
        card: "0 8px 30px -10px rgba(43, 35, 38, 0.12)",
      },
      borderRadius: {
        xl2: "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
