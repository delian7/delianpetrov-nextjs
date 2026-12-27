"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { initAnalytics, track } from "../lib/analytics";

/**
 * Boots PostHog (lazy-loaded; no-op without NEXT_PUBLIC_POSTHOG_KEY) and
 * captures a $pageview on client-side navigations. The initial pageview is
 * captured automatically by posthog-js when it initializes.
 */
export default function AnalyticsInit() {
  const pathname = usePathname();
  const firstRun = useRef(true);

  useEffect(() => {
    /* Defer PostHog until the browser is idle so analytics never competes
       with first paint / DelianOS boot. */
    const idle = window.requestIdleCallback?.bind(window);
    if (idle) {
      const id = idle(() => initAnalytics(), { timeout: 4000 });
      return () => window.cancelIdleCallback?.(id);
    }
    const t = setTimeout(initAnalytics, 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    track("$pageview");
  }, [pathname]);

  return null;
}
