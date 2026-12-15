import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0D0F",
        surface: "#14171A",
        ivory: "#F5F3EE",
        brass: "#C8A45D",
        line: "#23272C",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "sans-serif"],
        display: ["var(--font-instrument)", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
