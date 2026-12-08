import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2rem", xl: "3rem" },
      screens: { "2xl": "1320px" },
    },
    extend: {
      colors: {
        // Paleta WB (valores em CSS variables, ver src/index.css)
        bg: "hsl(var(--bg) / <alpha-value>)",
        surface: "hsl(var(--surface) / <alpha-value>)",
        line: "hsl(var(--line) / <alpha-value>)",
        fg: "hsl(var(--fg) / <alpha-value>)",
        muted: "hsl(var(--muted) / <alpha-value>)",
        brand: "hsl(var(--brand) / <alpha-value>)",
        cyan: "hsl(var(--cyan) / <alpha-value>)",
        violet: "hsl(var(--violet) / <alpha-value>)",

        // Tokens semânticos usados pelo shadcn/ui
        border: "hsl(var(--line))",
        input: "hsl(var(--line))",
        ring: "hsl(var(--brand))",
        background: "hsl(var(--bg))",
        foreground: "hsl(var(--fg))",
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--fg))" },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "Inter", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        label: ["0.72rem", { lineHeight: "1rem", letterSpacing: "0.14em" }],
        "display-sm": ["clamp(2.25rem, 5vw, 3.75rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        display: ["clamp(2.75rem, 7.5vw, 6rem)", { lineHeight: "1", letterSpacing: "-0.04em" }],
      },
      spacing: { section: "clamp(5rem, 11vw, 9rem)" },
      borderRadius: { lg: "1rem", md: "0.75rem", sm: "0.5rem" },
      transitionTimingFunction: { soft: "cubic-bezier(0.22, 1, 0.36, 1)" },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "grow-y": { from: { transform: "scaleY(0)" }, to: { transform: "scaleY(1)" } },
        "draw": { from: { strokeDashoffset: "600" }, to: { strokeDashoffset: "0" } },
        "pulse-dot": { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.3" } },
      },
      animation: {
        "fade-up": "fade-up 1s cubic-bezier(0.22, 1, 0.36, 1) both",
        "grow-y": "grow-y 1.2s cubic-bezier(0.22, 1, 0.36, 1) both",
        draw: "draw 2.2s cubic-bezier(0.22, 1, 0.36, 1) both",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
