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
        black: "#000000",
        white: "#FFFFFF",
        gray: {
          DEFAULT: "#737373",
          accent: "#737373",
        },
      },
      fontFamily: {
        serif: ['"Crimson Pro"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      fontSize: {
        "display": ["clamp(2.5rem, 8vw, 5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "headline": ["clamp(1.75rem, 4vw, 2.5rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "subhead": ["clamp(1rem, 2vw, 1.25rem)", { lineHeight: "1.5" }],
        "body": ["1rem", { lineHeight: "1.6" }],
        "small": ["0.875rem", { lineHeight: "1.5" }],
        "tiny": ["0.75rem", { lineHeight: "1.5" }],
      },
      spacing: {
        "section": "clamp(6rem, 15vh, 10rem)",
      },
      transitionDuration: {
        "DEFAULT": "200ms",
      },
      transitionTimingFunction: {
        "DEFAULT": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
