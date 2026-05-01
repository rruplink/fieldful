import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        clay: "#8f5f3f",
        moss: "#008947",
        petal: "#f1dfd5",
        cream: "#fffdf7",
        ink: "#2b2922",
        pasture: "#00a858",
        buttercup: "#e8b94d"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(35, 56, 34, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
