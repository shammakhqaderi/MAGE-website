import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        mage: {
          graphite: "#1E293B",
          ink: "#334155",
          concrete: "#F8FAFC",
          line: "#E2E8F0",
          green: "#166534",
          accent: "#22C55E",
          gold: "#F59E0B"
        }
      },
      boxShadow: {
        firm: "0 18px 45px rgba(24, 24, 27, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
