import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#090909",
        card: "#111111",
        card2: "#161616",
        "border-dim": "rgba(255,255,255,0.07)",
        "border-mid": "rgba(255,255,255,0.13)",
        green: "#6BE675",
        red: "#FF5B5B",
        orange: "#FFA45B",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "scroll-logos": "scroll-logos 28s linear infinite",
        "fade-up": "fade-up 0.6s ease forwards",
        "counter": "counter 2s ease-out forwards",
      },
      keyframes: {
        "scroll-logos": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
