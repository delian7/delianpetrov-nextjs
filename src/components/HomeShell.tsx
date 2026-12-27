"use client";

/* Chooses DelianOS desktop vs the classic scrolling page.
   - DelianOS is the default experience for visitors.
   - Explicit choice persisted in localStorage ("delianos-mode"), so a
     visitor who switches to Classic keeps Classic on later visits.
   - No saved choice: DelianOS on every screen size, phones included
     (full-screen app windows there), unless prefers-reduced-motion,
     which auto-selects classic. Auto-selection is not persisted.
   - A ?open=<app> deep link forces the desktop for this visit (without
     overwriting a saved classic preference). */

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { APP_IDS, type AppId } from "./delianos/appIds";

const loadDelianOS = () => import("./delianos/DelianOS");
const loadClassic = () => import("./ClassicHome");
const DelianOS = dynamic(loadDelianOS, { ssr: false });
const ClassicHome = dynamic(loadClassic, { ssr: false });

/* Start fetching the likely chunk in parallel with hydration instead of
   waiting for the mode-decision effect — DelianOS is the default, so
   preload it unless this visitor previously chose Classic (or prefers
   reduced motion, which auto-selects Classic). */
if (typeof window !== "undefined") {
  try {
    const saved = localStorage.getItem("delianos-mode");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const open = new URLSearchParams(window.location.search).get("open");
    if (open || (saved !== "classic" && !reduced)) void loadDelianOS();
    else void loadClassic();
  } catch {
    void loadDelianOS();
  }
}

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
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setMode(reducedMotion ? "classic" : "desktop");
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
