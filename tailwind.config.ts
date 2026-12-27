import type { Config } from "tailwindcss";

export default {
  content: ["./client/index.html", "./client/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0D0F", // page background
        panel: "#11161A", // raised surfaces
        line: "#242C32", // hairlines and borders
        text: "#EEF1F2",
        muted: "#9BA6AD",
        signal: "#F5A83C", // the one accent
        fault: "#EF4452", // only for a cut-off, always with an icon and label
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
