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
          red: "#EB1C24",
          black: "#0A0A0A",
          surface: "#F5F7FA",
          line: "#E5E7EB",
          muted: "#565D6B",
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
        dash: { to: { strokeDashoffset: "-44" } },
      },
      animation: {
        dash: "dash 3.2s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
