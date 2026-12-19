import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#3E2415",
          secondary: "#C8623B",
          accent: "#D2691E",
          highlight: "#E8B84B",
          bg: "#FFFFFF",
          surface: "#FAF6F1",
          muted: "#8A7A6D",
          border: "#EDE4DA",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px rgba(62,36,21,0.06)",
        card: "0 2px 12px rgba(62,36,21,0.08)",
      },
      borderRadius: {
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};
export default config;