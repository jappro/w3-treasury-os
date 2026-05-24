import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#080b12",
        surface: "#0d1120",
        surface2: "#111827",
        surface3: "#1a2235",
        border: "#1e2d45",
        border2: "#243350",
        accent: "#00e5ff",
        accent2: "#7c3aed",
        accent3: "#10b981",
        accent4: "#f59e0b",
      },
      fontFamily: {
        mono: ["IBM Plex Mono", "monospace"],
        display: ["Syne", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
      animation: {
        "pulse-ring": "pulse-ring 1.5s ease-out infinite",
        shimmer: "shimmer 1.5s linear infinite",
        blink: "blink 1s ease infinite",
        "float-up": "float-up 0.5s ease forwards",
        "fade-slide": "fade-slide 0.4s ease forwards",
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "1" },
          "100%": { transform: "scale(2)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        "float-up": {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-slide": {
          "0%": { transform: "translateY(-8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
