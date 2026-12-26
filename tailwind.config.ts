import type { Config } from "tailwindcss";

// Dizayn tizimi: "Doira va ovoz" — siyoh ko'k, elektr binafsha, anor, zarg'aldoq.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#14123A",
        inkdeep: "#0B0A28",
        violet2: "#5B3DF5",
        coral: "#FF3D6E",
        amber2: "#FFB020",
        ice: "#F3F4FF",
        muted: "#6E6FA3",
      },
      fontFamily: {
        display: ["Unbounded", "Manrope", "system-ui", "sans-serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: {
        phone: "0 40px 90px -24px rgba(11,10,40,.55)",
        card: "0 24px 60px -24px rgba(20,18,58,.28)",
        glow: "0 18px 50px -12px rgba(91,61,245,.55)",
      },
      borderRadius: { "4xl": "2rem", "5xl": "2.75rem" },
    },
  },
  plugins: [],
};

export default config;
