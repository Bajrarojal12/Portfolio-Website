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
          background: "#0A0A0A",
          gold: "#F5A623",
          card: "#111111",
          border: "#222222",
          muted: "#A0A0A0"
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
