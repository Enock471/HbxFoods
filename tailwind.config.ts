import type { Config } from "tailwindcss";

/**
 * HBX Foods tokens. Hex values live in :root in src/app/globals.css.
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "var(--ivory)",
          muted: "var(--ivory-muted)",
        },
        ink: {
          DEFAULT: "var(--forest)",
          soft: "var(--forest-soft)",
          muted: "var(--forest-muted)",
        },
        "forest-rich": "var(--forest-rich)",
        gold: {
          DEFAULT: "var(--gold)",
          dark: "var(--gold-dark)",
          light: "var(--gold-light)",
        },
        line: "var(--line)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Source Sans 3", "system-ui", "sans-serif"],
      },
      boxShadow: {
        menu: "var(--shadow-menu)",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
