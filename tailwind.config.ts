import type { Config } from "tailwindcss";

// Dizayn tokenlari (DESIGN.md): sokin neytrallar + bitta accent. Gradientlar yo'q.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#12181F",
        inkdeep: "#0E1319",
        surface: "#F5F6F7",
        line: "#E4E7EA",
        muted: "#5F6B76",
        accent: "#5B3DF5",
        coral: "#E5484D",
        amber2: "#FFB020",
        // Eski nomlar mosligi uchun (yangi kod ink/surface ishlatadi)
        violet2: "#5B3DF5",
        ice: "#F5F6F7",
      },
      fontFamily: {
        display: ["Manrope", "system-ui", "sans-serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,24,40,.06), 0 12px 32px -16px rgba(16,24,40,.16)",
        phone: "0 24px 60px -24px rgba(16,24,40,.35)",
        sm2: "0 1px 2px rgba(16,24,40,.08)",
      },
    },
  },
  plugins: [],
};

export default config;
