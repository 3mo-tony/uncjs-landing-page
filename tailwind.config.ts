import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A1E30",
        panel: "#0F2942",
        "panel-alt": "#123350",
        grid: "#1E4266",
        ink: "#EAF2FA",
        "ink-dim": "#8FB4D9",
        "ink-faint": "#4A6B8A",
        accent: "#FF6B4A",
        "accent-dim": "#C94E36",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "monospace"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(rgba(30,66,102,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(30,66,102,0.55) 1px, transparent 1px)",
        "blueprint-major":
          "linear-gradient(rgba(30,66,102,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(30,66,102,0.9) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "24px 24px",
        "grid-major": "120px 120px",
      },
    },
  },
  plugins: [],
};
export default config;
