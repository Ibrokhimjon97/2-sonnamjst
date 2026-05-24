import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        brand: {
          50: "#f0fbf6",
          100: "#daf5e9",
          200: "#b6ead4",
          300: "#83d9b6",
          400: "#4cc193",
          500: "#22a677",
          600: "#15885f",
          700: "#0f6d4d",
          800: "#0e573f",
          900: "#0c4835",
          950: "#05291e",
        },
        accent: {
          50: "#fef7ee",
          100: "#feedd6",
          200: "#fcd6ad",
          300: "#fab979",
          400: "#f79143",
          500: "#f5731e",
          600: "#e65a14",
          700: "#bf4413",
          800: "#983717",
          900: "#7b3015",
          950: "#421608",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 6px 24px -8px rgba(15, 109, 77, 0.18)",
        glow: "0 0 0 6px rgba(34, 166, 119, 0.18)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.5s ease-out both",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
