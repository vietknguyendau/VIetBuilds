"use client";

import { useEffect } from "react";

/**
 * Keeps the phone screen from dimming while the QR code is showing,
 * so people have time to scan it. Uses the Screen Wake Lock API where available.
 */
export function KeepAwake() {
  useEffect(() => {
    type WakeLock = { release: () => Promise<void> };
    const nav = navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<WakeLock> } };
    if (!nav.wakeLock) return;

    let lock: WakeLock | null = null;
    const acquire = async () => {
      try {
        lock = await nav.wakeLock!.request("screen");
      } catch {
        /* denied (e.g. battery saver) — the page still works */
      }
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") acquire();
    };

    acquire();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      lock?.release().catch(() => {});
    };
  }, []);

  return null;
}
