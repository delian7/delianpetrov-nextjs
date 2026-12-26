"use client";

/* Chooses DelianOS desktop vs the classic scrolling page.
   - DelianOS is the default experience for visitors.
   - Explicit choice persisted in localStorage ("delianos-mode"), so a
     visitor who switches to Classic keeps Classic on later visits.
   - No saved choice: desktop (including tablets), unless phone-sized
     screen (<640px) or prefers-reduced-motion, which auto-select classic.
     Auto-selection is not persisted, so rotating/resizing can still get
     DelianOS on a later visit.
   - A ?open=<app> deep link forces the desktop for this visit (without
     overwriting a saved classic preference). */

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { APP_IDS, type AppId } from "./delianos/DelianOS";

const DelianOS = dynamic(() => import("./delianos/DelianOS"), { ssr: false });
const ClassicHome = dynamic(() => import("./ClassicHome"), { ssr: false });

type Mode = "boot" | "desktop" | "classic";
const STORAGE_KEY = "delianos-mode";

export default function HomeShell() {
  const [mode, setMode] = useState<Mode>("boot");
  const [initialApp, setInitialApp] = useState<AppId | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const open = params.get("open");
    const deepLink = APP_IDS.includes(open as AppId) ? (open as AppId) : null;
    setInitialApp(deepLink);

    const saved = localStorage.getItem(STORAGE_KEY);
    if (deepLink) {
      setMode("desktop");
    } else if (saved === "desktop" || saved === "classic") {
      setMode(saved);
    } else {
      const small = window.matchMedia("(max-width: 639px)").matches;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setMode(small || reducedMotion ? "classic" : "desktop");
    }
  }, []);

  const switchTo = useCallback((next: "desktop" | "classic") => {
    localStorage.setItem(STORAGE_KEY, next);
    if (next === "classic") {
      window.history.replaceState(null, "", "/");
    }
    setMode(next);
    window.scrollTo(0, 0);
  }, []);

  if (mode === "boot") {
    return (
      <div
        role="status"
        aria-label="Loading delianpetrov.com"
        style={{
          position: "fixed",
          inset: 0,
          display: "grid",
          placeItems: "center",
          background: "linear-gradient(180deg, #050510, #1c1145)",
          color: "#f0f0f2",
          fontFamily: "var(--font-display, system-ui, sans-serif)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: -0.5 }}>
            Delian<span style={{ color: "#a78bfa" }}>OS</span>
          </div>
          <div style={{ marginTop: 8, fontSize: 13, opacity: 0.65 }}>booting…</div>
        </div>
      </div>
    );
  }

  if (mode === "classic") {
    return <ClassicHome onSwitchToDesktop={() => switchTo("desktop")} />;
  }

  return <DelianOS initialApp={initialApp} onClassic={() => switchTo("classic")} />;
}
