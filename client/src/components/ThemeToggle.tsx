import { useState } from "react";
import { Moon, Sun } from "lucide-react";

/** The site starts in light mode. index.html applies a saved choice before first paint. */
export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const Icon = dark ? Sun : Moon;

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next ? "#0a0d0f" : "#ffffff");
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
      className="flex size-11 items-center justify-center rounded text-muted transition-colors hover:text-text"
    >
      <Icon className="size-5" aria-hidden />
    </button>
  );
}
