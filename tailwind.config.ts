import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#C5A059",
          dark: "#D4B06A",
          soft: "#2A2418",
        },
        ink: {
          DEFAULT: "#FAFAFA",
          muted: "#A1A1AA",
        },
        surface: {
          DEFAULT: "#09090B",
          muted: "#18181B",
          card: "#0F0F12",
        },
        line: "#27272A",
        up: "#4ADE80",
        down: "#F87171",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 0 0 1px rgba(255,255,255,0.03), 0 8px 24px rgba(0,0,0,0.35)",
      },
      borderRadius: {
        xl: "0.75rem",
      },
    },
  },
  plugins: [],
};

export default config;
