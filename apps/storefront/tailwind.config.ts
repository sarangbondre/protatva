import type { Config } from "tailwindcss";

/**
 * The palette is taken off the packaging: roasted brown, turmeric gold, the
 * green of the vegetarian mark, and the cream the label is printed on.
 */
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bark: "#32200F",
        cocoa: "#5A3A1E",
        gold: "#C98A12",
        amber: "#EBB34A",
        moss: "#3F7D20",
        leaf: "#5BA02C",
        paper: "#FDF8EF",
        cream: "#F4E7CF",
        stone: "#7A6652",
        clay: "#B4472E",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        glow: "glow 7s ease-in-out infinite",
        drift: "drift 9s linear infinite",
        marquee: "marquee 32s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(-0.6deg)" },
          "50%": { transform: "translateY(-16px) rotate(0.6deg)" },
        },
        glow: {
          "0%, 100%": { opacity: "0.55", transform: "scale(0.94)" },
          "50%": { opacity: "0.9", transform: "scale(1.06)" },
        },
        drift: {
          "0%": { opacity: "0", transform: "translate(0, 0) scale(0.6)" },
          "15%": { opacity: "0.9" },
          "85%": { opacity: "0.6" },
          "100%": { opacity: "0", transform: "translate(18px, -120px) scale(1.1)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
