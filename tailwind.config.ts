// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#00D4FF",
          dark: "#0097A7",
          light: "#E0F7FA",
        },
        bg: {
          base: "#0A0F1A",
          card: "#111827",
          elevated: "#1A2235",
          overlay: "#060B14",
        },
        aqi: {
          good: "#2E7D32",
          moderate: "#F9A825",
          sensitive: "#E65100",
          unhealthy: "#B71C1C",
          veryBad: "#4A148C",
          hazardous: "#880E4F",
        },
      },
      boxShadow: {
        "glow-teal": "0 0 20px rgba(0, 212, 255, 0.3)",
        "glow-teal-lg": "0 0 40px rgba(0, 212, 255, 0.5)",
        "glow-red": "0 0 20px rgba(183, 28, 28, 0.4)",
        "glow-amber": "0 0 20px rgba(249, 168, 37, 0.4)",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0, 212, 255, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(0, 212, 255, 0.5)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "float": "float 4s ease-in-out infinite",
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        heading: ["var(--font-heading)"],
      },
    },
  },
  plugins: [],
};
export default config;
