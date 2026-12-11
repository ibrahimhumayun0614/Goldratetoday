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
          DEFAULT: "#9A7328",
          dark: "#7D5C1E",
          soft: "#F7F0E1",
        },
        ink: {
          DEFAULT: "#18181B",
          muted: "#52525B",
        },
        surface: {
          DEFAULT: "#FAFAF9",
          muted: "#F4F4F5",
          card: "#FFFFFF",
        },
        line: "#E4E4E7",
        up: "#16A34A",
        down: "#DC2626",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.06)",
      },
      borderRadius: {
        xl: "0.75rem",
      },
    },
  },
  plugins: [],
};

export default config;
