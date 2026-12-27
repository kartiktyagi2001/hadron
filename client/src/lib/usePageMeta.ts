import { useEffect } from "react";

const SITE = "Hadron Electronics";

/** Sets the tab title and meta description for the current page. */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} – ${SITE}`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [title, description]);
}
