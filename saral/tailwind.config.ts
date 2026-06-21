import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: "var(--color-saffron)",
        "saffron-deep": "var(--color-saffron-deep)",
        navy: "var(--color-navy)",
        "navy-deep": "var(--color-navy-deep)",
        leaf: "var(--color-leaf)",
        wheat: "var(--color-wheat)",
        cream: "var(--color-cream)",
        ink: "var(--color-ink)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      boxShadow: {
        brand: "0 18px 45px rgba(27, 42, 74, 0.12)",
      },
    },
  },
};

export default config;
