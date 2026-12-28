import { useState } from "react";
import { Contrast } from "lucide-react";

/** The site starts in light mode. index.html applies a saved choice before first paint. */
export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next ? "#110c08" : "#ffffff");
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage can be blocked; the switch still works for this visit
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex size-11 items-center justify-center rounded text-muted transition-colors hover:bg-panel hover:text-text"
    >
      <Contrast className="size-5" aria-hidden />
    </button>
  );
}
