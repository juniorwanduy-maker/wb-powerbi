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
        display: ["Sora", "Manrope", "sans-serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        label: ["0.72rem", { lineHeight: "1rem", letterSpacing: "0.14em" }],
        "display-sm": ["clamp(2.25rem, 5vw, 3.75rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        display: ["clamp(2.75rem, 7.5vw, 6rem)", { lineHeight: "1", letterSpacing: "-0.04em" }],
      },
      spacing: { section: "clamp(5rem, 11vw, 9rem)" },
      borderRadius: { lg: "1.5rem", md: "1rem", sm: "0.625rem" },
      transitionTimingFunction: { soft: "cubic-bezier(0.22, 1, 0.36, 1)" },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "grow-y": { from: { transform: "scaleY(0)" }, to: { transform: "scaleY(1)" } },
        "draw": { from: { strokeDashoffset: "600" }, to: { strokeDashoffset: "0" } },
        "pulse-dot": { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.3" } },
        "page-in": {
          from: { opacity: "0", transform: "translateY(12px)", filter: "blur(4px)" },
          to: { opacity: "1", transform: "none", filter: "blur(0)" },
        },
        "float-l": { "0%,100%": { transform: "rotate(-6deg) translateY(0)" }, "50%": { transform: "rotate(-5deg) translateY(-14px)" } },
        "float-r": { "0%,100%": { transform: "rotate(6deg) translateY(0)" }, "50%": { transform: "rotate(5deg) translateY(-12px)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        "glow-pulse": { "0%,100%": { opacity: "0.6", transform: "scale(1)" }, "50%": { opacity: "1", transform: "scale(1.08)" } },
        shimmer: { from: { backgroundPosition: "0% center" }, to: { backgroundPosition: "200% center" } },
      },
      animation: {
        "fade-up": "fade-up 1s cubic-bezier(0.22, 1, 0.36, 1) both",
        "grow-y": "grow-y 1.2s cubic-bezier(0.22, 1, 0.36, 1) both",
        draw: "draw 2.2s cubic-bezier(0.22, 1, 0.36, 1) both",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "page-in": "page-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "float-l": "float-l 7s ease-in-out infinite",
        "float-r": "float-r 8s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 6s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
