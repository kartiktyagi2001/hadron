import type { Config } from "tailwindcss";

export default {
  content: ["./client/index.html", "./client/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Themed values are set in index.css
      colors: {
        page: "var(--page)", // page background
        panel: "var(--panel)", // raised surfaces
        line: "var(--line)", // the few hairlines, e.g. chart grids
        text: "var(--text)",
        muted: "var(--muted)",
        signal: "var(--signal)", // the accent for text, lines and chart marks
        fault: "var(--fault)", // only for a cut-off, always with an icon and label
        brand: { DEFAULT: "var(--brand)", light: "var(--brand-light)" },
        "on-brand": "var(--on-brand)",
      },
      fontFamily: {
        sans: ['"Instrument Sans"', "system-ui", "sans-serif"],
        mono: ['"Roboto Mono"', "ui-monospace", "monospace"], // has slashed zeros
      },
      // The smaller the text, the heavier it is, so it never looks thin
      fontSize: {
        xs: ["0.8125rem", { lineHeight: "1.25rem", fontWeight: "500" }],
        sm: ["0.9375rem", { lineHeight: "1.375rem", fontWeight: "450" }],
      },
      borderRadius: { DEFAULT: "3px" },
      // Tinted with the accent hue instead of grey
      boxShadow: {
        bar: "0 1px 14px var(--shadow)",
        card: "0 1px 2px var(--shadow), 0 12px 28px -14px var(--shadow)",
      },
    },
  },
  plugins: [],
} satisfies Config;
