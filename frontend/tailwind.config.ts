import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#080808",
        surface: {
          DEFAULT: "#111215",
          elevated: "#16181D",
          subtle: "#1C1F26",
        },
        border: {
          subtle: "rgba(255, 255, 255, 0.08)",
          strong: "rgba(255, 255, 255, 0.16)",
          hover: "rgba(255, 255, 255, 0.24)",
        },
        muted: "#9CA3AF",
        textPrimary: "#FFFFFF",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      letterSpacing: {
        display: "-0.03em",
      },
      backgroundImage: {
        "radial-contour": "radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.05) 0%, rgba(8, 8, 8, 0) 70%)",
        "radial-ambient": "radial-gradient(circle at top right, rgba(255, 255, 255, 0.03) 0%, transparent 60%)",
      },
    },
  },
  plugins: [],
};
export default config;
