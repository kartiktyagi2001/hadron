import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

/** On page change, start at the top and move focus to the new content. */
export default function ScrollToTop() {
  const [location] = useLocation();
  const previous = useRef(location);

  useEffect(() => {
    if (previous.current === location) return;
    previous.current = location;
    document.getElementById("main")?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}
