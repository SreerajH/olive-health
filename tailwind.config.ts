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
        bg: "#FBFCF8",
        panel: "#FFFFFF",
        ink: "#1E2A1C",
        olive: "#6E7A3A",
        "olive-d": "#4E5828",
        leaf: "#8FA04A",
        signal: "#C0492E",
        line: "#E6E8DC",
      },
      fontFamily: {
        display: ["var(--font-hanken)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        malayalam: ["var(--font-malayalam)", "system-ui", "sans-serif"],
      },
      fontSize: {
        eyebrow: ["0.74rem", { lineHeight: "1.4", letterSpacing: "0.22em" }],
      },
      maxWidth: {
        content: "1180px",
      },
      borderRadius: {
        card: "16px",
      },
      boxShadow: {
        soft: "0 4px 18px rgba(30,42,28,0.05)",
        lift: "0 18px 50px -20px rgba(30,42,28,0.18)",
        ring: "0 0 0 4px rgba(110,122,58,0.12)",
      },
      backgroundImage: {
        "leaf-wash":
          "radial-gradient(60% 50% at 80% 14%, rgba(143,160,74,0.14) 0%, rgba(143,160,74,0.04) 42%, rgba(251,252,248,0) 72%)",
      },
      keyframes: {
        pulseSignal: {
          "0%, 100%": {
            transform: "scale(1)",
            boxShadow: "0 0 0 0 rgba(192,73,46,0.45)",
          },
          "50%": {
            transform: "scale(1.08)",
            boxShadow: "0 0 0 8px rgba(192,73,46,0)",
          },
        },
      },
      animation: {
        pulseSignal: "pulseSignal 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
