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
        brand: {
          yellow: "#FFD000",
          "yellow-hover": "#E6BC00",
          black: "#111111",
          "off-white": "#FAF8F2",
          "concrete-grey": "#E9E7E1",
          "warm-grey": "#686868",
          "warm-border": "#DDDAD0",
          surface: "#FFFFFF",
          "surface-alt": "#E9E7E1",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-plus-jakarta)",
          "var(--font-noto-sans-devanagari)",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        display: [
          "var(--font-plus-jakarta)",
          "var(--font-noto-sans-devanagari)",
          "system-ui",
          "sans-serif",
        ],
        serif: [
          "var(--font-instrument-serif)",
          "Georgia",
          "serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
