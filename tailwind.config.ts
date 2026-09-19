import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/_components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/_layouts/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // fontFamily: {
      //   rubik: ['"Rubik One"', 'sans-serif'],
      // },
      spacing: {
        "128": "32rem", // создает класс p-128, m-128, pt-128 и т.д.
        "12c": "12px",
      },
      colors: {
        "custom-blue": "#4054B2",
        "custom-blue-light": "#488fe6ff",
        "custom-cyan": "#60F5DD",
        "custom-green": "#39be4fff",
        "custom-green-dark": "#247932ff",
        "custom-green-light": "#97f4a7ff",
        "custom-orange": "#f3760fff",
        "custom-orange-light": "#ffe2caff",
        "custom-grey": "#e4e2e2ff",
        "custom-grey-light": "rgb(244 244 245)",
        "custom-grey-dark": "rgb(63 63 70)",
      },
      keyframes: {
        "ticker-slow": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-100%)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
      animation: {
        ticker3: "ticker-slow 35s linear infinite",
        wiggle: "wiggle 1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
