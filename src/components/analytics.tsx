"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

/**
 * Conversion tracking with Vercel Web Analytics (no cookies, no banner needed).
 * - Any link or button with data-track="event_name" sends that event when clicked.
 * - <TrackOnMount event="..." /> sends an event when a page is shown (e.g. the thank-you page).
 * Custom events show up in Vercel on the Pro plan; on Hobby they're simply ignored.
 */
export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-track]");
      const name = el?.getAttribute("data-track");
      if (name) track(name, { path: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

export function TrackOnMount({ event }: { event: string }) {
  useEffect(() => {
    track(event);
  }, [event]);
  return null;
}
