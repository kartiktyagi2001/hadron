import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

/**
 * On page change, move focus to the new content and start at the top, or at
 * the section named in the address (for example /#simulator).
 */
export default function ScrollToTop() {
  const [location] = useLocation();
  const previous = useRef<string | null>(null);

  useEffect(() => {
    if (previous.current === location) return;
    const firstLoad = previous.current === null;
    previous.current = location;

    const section = document.getElementById(window.location.hash.slice(1));
    const target = section ?? document.getElementById("main");
    if (!firstLoad) target?.focus({ preventScroll: true });
    if (section) section.scrollIntoView();
    else if (!firstLoad) window.scrollTo(0, 0);
  }, [location]);

  return null;
}
