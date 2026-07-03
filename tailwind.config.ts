import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        rojal: {
          background: "var(--color-background)",
          gold: "var(--color-gold)",
          card: "var(--color-card)",
          border: "var(--color-border)",
          muted: "var(--color-muted)"
        }
      },
      boxShadow: {
        gold: "0 0 30px rgba(245, 166, 35, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
