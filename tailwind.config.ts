import type { Config } from "tailwindcss";

export default {
  content: ["./client/index.html", "./client/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Themed values are set in index.css
      colors: {
        page: "var(--page)", // page background
        panel: "var(--panel)", // raised surfaces
        line: "var(--line)", // hairlines and borders
        text: "var(--text)",
        muted: "var(--muted)",
        signal: "var(--signal)", // the accent for text, lines and chart marks
        fault: "var(--fault)", // only for a cut-off, always with an icon and label
        brand: { DEFAULT: "#F5A83C", light: "#FFC06A" }, // filled buttons, same in both themes
        "on-brand": "#0A0D0F",
      },
      fontFamily: {
        sans: ['"Instrument Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      borderRadius: { DEFAULT: "3px" },
    },
  },
  plugins: [],
} satisfies Config;
