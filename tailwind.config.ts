import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0057FF",
          red: "#FF2D2D",
          black: "#0A0A0A",
          surface: "#F5F7FA",
          line: "#E5E7EB",
          muted: "#6B7280",
        },
      },
      boxShadow: {
        premium: "0 24px 80px rgba(10, 10, 10, 0.14)",
        glass: "0 16px 50px rgba(10, 10, 10, 0.08)",
      },
      backgroundImage: {
        "subtle-grid":
          "linear-gradient(rgba(10,10,10,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(10,10,10,0.045) 1px, transparent 1px)",
      },
      keyframes: {
        pulseRoute: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" },
        },
      },
      animation: {
        "pulse-route": "pulseRoute 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
