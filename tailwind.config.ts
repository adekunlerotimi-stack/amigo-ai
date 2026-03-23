import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      colors: {
        cream: {
          50: "#fdfcf9",
          100: "#f8f5ef",
          200: "#f0ebe0",
        },
        ink: {
          DEFAULT: "#0e0d0b",
          soft: "#1c1b18",
          muted: "#4a4740",
          light: "#7a7570",
        },
        ember: {
          DEFAULT: "#e85d04",
          dark: "#c44d03",
          light: "#f97316",
          pale: "#fff3eb",
        },
        growth: {
          DEFAULT: "#166534",
          light: "#16a34a",
          pale: "#f0fdf4",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        pulse: "pulse 2s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
