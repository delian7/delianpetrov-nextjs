"use client";

/* DelianOS — a tiny desktop OS for delianpetrov.com.
   Plain pointer handlers for drag/resize (no extra deps), windows for the
   real site content, Cmd+K launcher, deep-linkable via ?open=<app>. */

/* eslint-disable @next/next/no-img-element */
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  projects,
  timeline,
  testimonials,
  stats,
  CONTACT_EMAIL,
  RESUME_DOWNLOAD_URL,
  RESUME_VIEW_URL,
} from "../../lib/content";
import dynamic from "next/dynamic";
import Image from "next/image";
import { PipeyAvatar } from "../PipeyAvatar";
import { APP_IDS, type AppId } from "./appIds";

/* Pipey chat (knowledge base + weather) loads only when his window opens. */
const PipeyChat = dynamic(
  () => import("../ClippyAgent").then((m) => m.PipeyChat),
  { ssr: false, loading: () => <div style={{ padding: 24 }}>Pipey is waking up… 📎</div> }
);
import { track } from "../../lib/analytics";
import styles from "./delianos.module.css";

export type { AppId };
export { APP_IDS };

interface AppMeta {
  id: AppId;
  title: string;
  glyph: string;
  hint: string;
  w: number;
  h: number;
}

const APPS: AppMeta[] = [
  { id: "about", title: "About Delian", glyph: "👋", hint: "Who is this guy?", w: 560, h: 650 },
  { id: "projects", title: "Projects", glyph: "🗂️", hint: "7 shipped things", w: 820, h: 560 },
  { id: "sideprojects", title: "Side Projects", glyph: "📁", hint: "Live builds + concepts", w: 760, h: 660 },
  { id: "resume", title: "Resume", glyph: "📄", hint: "Career + PDF download", w: 620, h: 580 },
  { id: "testimonials", title: "Testimonials", glyph: "📌", hint: "Nice things people said", w: 720, h: 540 },
  { id: "pipey", title: "Pipey", glyph: "📎", hint: "Full assistant + weather", w: 460, h: 600 },
  { id: "mail", title: "Contact", glyph: "✉️", hint: "Send a message", w: 520, h: 620 },
  { id: "terminal", title: "Terminal", glyph: "⌨️", hint: "sudo hire delian", w: 640, h: 440 },
  { id: "trash", title: "Trash", glyph: "🗑️", hint: "Where bad ideas go", w: 520, h: 460 },
];

const appMeta = (id: AppId) => APPS.find((a) => a.id === id)!;

export type WallpaperId = "seattle" | "bulgarian" | "musewall" | "sunset" | "aurora";
const WALLPAPERS: { id: WallpaperId; name: string; hint: string }[] = [
  { id: "seattle", name: "Starry Seattle", hint: "The original — Space Needle & moon" },
  { id: "bulgarian", name: "Bulgarian Dawn", hint: "White, green & red over the mountains" },
  { id: "musewall", name: "Muse Wall", hint: "Purple / pink / teal wave" },
  { id: "sunset", name: "Ballard Sunset", hint: "Warm orange-to-violet gradient" },
  { id: "aurora", name: "Aurora", hint: "Teal & green northern lights" },
];

interface WinState {
  open: boolean;
  minimized: boolean;
  maximized: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
}

function initialWindows(): Record<AppId, WinState> {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const out = {} as Record<AppId, WinState>;
  APPS.forEach((app, i) => {
    const w = Math.min(app.w, vw - 24);
    const h = Math.min(app.h, vh - 120);
    out[app.id] = {
      open: false,
      minimized: false,
      maximized: false,
      x: Math.max(12, Math.min(150 + i * 42, vw - w - 12)),
      y: Math.max(48, Math.min(64 + i * 30, vh - h - 96)),
      w,
      h,
      z: i + 1,
    };
    /* About opens by default at the top-left, inset from the edges (not
       flush) and clear of the menu bar and the right-side icon columns. */
    if (app.id === "about") {
      const aw = Math.min(500, vw - 56);
      const ah = Math.min(560, Math.max(320, vh - 190));
      out.about = {
        ...out.about,
        x: 28,
        y: 76,
        w: aw,
        h: ah,
      };
    }
  });
  return out;
}

export default function DelianOS({
  initialApp,
  onClassic,
}: {
  initialApp: AppId | null;
  onClassic: () => void;
}) {
  const [wins, setWins] = useState<Record<AppId, WinState>>(initialWindows);
  const [focused, setFocused] = useState<AppId | null>(null);
  const [selectedIcon, setSelectedIcon] = useState<AppId | null>(null);
  const [launcherOpen, setLauncherOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [hintVisible, setHintVisible] = useState(false);
  const [clock, setClock] = useState("");
  const [wallpaper, setWallpaper] = useState<WallpaperId>("seattle");
  const [wallpaperOpen, setWallpaperOpen] = useState(false);
  const zCounter = useRef(20);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const booted = useRef(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4200);
  }, []);

  const syncUrl = useCallback((id: AppId | null) => {
    const url = id ? `/?open=${id}` : "/";
    window.history.replaceState(null, "", url);
  }, []);

  const focusApp = useCallback(
    (id: AppId) => {
      zCounter.current += 1;
      const z = zCounter.current;
      setWins((prev) => ({
        ...prev,
        [id]: { ...prev[id], open: true, minimized: false, z },
      }));
      setFocused(id);
      syncUrl(id);
    },
    [syncUrl]
  );

  const openApp = useCallback(
    (id: AppId) => {
      setLauncherOpen(false);
      setOpenMenu(null);
      focusApp(id);
    },
    [focusApp]
  );

  /* Focus the topmost remaining window after close/minimize. */
  const refocus = useCallback(
    (next: Record<AppId, WinState>, except: AppId) => {
      const candidates = APP_IDS.filter(
        (id) => id !== except && next[id].open && !next[id].minimized
      ).sort((a, b) => next[b].z - next[a].z);
      const top = candidates[0] ?? null;
      setFocused(top);
      syncUrl(top);
    },
    [syncUrl]
  );

  const closeApp = useCallback(
    (id: AppId) => {
      setWins((prev) => {
        const next = { ...prev, [id]: { ...prev[id], open: false, minimized: false } };
        refocus(next, id);
        return next;
      });
    },
    [refocus]
  );

  const minimizeApp = useCallback(
    (id: AppId) => {
      setWins((prev) => {
        const next = { ...prev, [id]: { ...prev[id], minimized: true } };
        refocus(next, id);
        return next;
      });
    },
    [refocus]
  );

  const toggleMax = useCallback((id: AppId) => {
    setWins((prev) => ({
      ...prev,
      [id]: { ...prev[id], maximized: !prev[id].maximized },
    }));
  }, []);

  /* Boot: open the deep-linked app, or About on a fresh visit. */
  useEffect(() => {
    if (booted.current) return;
    booted.current = true;
    const savedWallpaper = localStorage.getItem("delianos-wallpaper");
    if (WALLPAPERS.some((w) => w.id === savedWallpaper)) setWallpaper(savedWallpaper as WallpaperId);
    focusApp(initialApp ?? "about");
    if (!localStorage.getItem("delianos-hint-dismissed")) setHintVisible(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Seattle clock */
  useEffect(() => {
    const tick = () =>
      setClock(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Los_Angeles",
          weekday: "short",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        }).format(new Date()) + " · Seattle"
      );
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);

  /* Keyboard: Cmd/Ctrl+K launcher, Esc closes launcher/menu/focused window. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setLauncherOpen((v) => !v);
      } else if (e.key === "Escape") {
        if (wallpaperOpen) setWallpaperOpen(false);
        else if (launcherOpen) setLauncherOpen(false);
        else if (openMenu) setOpenMenu(null);
        else if (focused) closeApp(focused);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [launcherOpen, wallpaperOpen, openMenu, focused, closeApp]);

  /* ── Drag + resize via pointer capture on window ── */
  const dragRef = useRef<{
    id: AppId;
    mode: "move" | "resize";
    startX: number;
    startY: number;
    orig: WinState;
  } | null>(null);

  useEffect(() => {
    let raf = 0;
    let pending: PointerEvent | null = null;
    const onMove = (e: PointerEvent) => {
      if (!dragRef.current) return;
      pending = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const ev = pending;
        pending = null;
        if (ev) applyMove(ev);
      });
    };
    const applyMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d) return;
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      setWins((prev) => {
        const cur = prev[d.id];
        if (d.mode === "move") {
          return {
            ...prev,
            [d.id]: {
              ...cur,
              x: Math.max(-cur.w + 90, Math.min(d.orig.x + dx, window.innerWidth - 70)),
              y: Math.max(36, Math.min(d.orig.y + dy, window.innerHeight - 56)),
            },
          };
        }
        return {
          ...prev,
          [d.id]: {
            ...cur,
            w: Math.max(320, Math.min(d.orig.w + dx, window.innerWidth - cur.x - 8)),
            h: Math.max(240, Math.min(d.orig.h + dy, window.innerHeight - cur.y - 8)),
          },
        };
      });
    };
    const onUp = () => {
      dragRef.current = null;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const startDrag = (id: AppId, mode: "move" | "resize") => (e: ReactPointerEvent) => {
    if (wins[id].maximized && mode === "move") return;
    if ((e.target as HTMLElement).closest("button")) return;
    e.preventDefault();
    focusApp(id);
    dragRef.current = { id, mode, startX: e.clientX, startY: e.clientY, orig: wins[id] };
  };

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      showToast(`Copied ${CONTACT_EMAIL} — no excuses now.`);
    } catch {
      showToast(`It's ${CONTACT_EMAIL} — copy it the old-fashioned way.`);
    }
  }, [showToast]);

  const pickWallpaper = useCallback((id: WallpaperId) => {
    setWallpaper(id);
    localStorage.setItem("delianos-wallpaper", id);
    setWallpaperOpen(false);
    setOpenMenu(null);
    showToast(`Wallpaper: ${WALLPAPERS.find((w) => w.id === id)?.name}`);
  }, [showToast]);

  const copyPageLink = useCallback(async () => {
    try { await navigator.clipboard.writeText(window.location.href); showToast("Copied link to this desktop."); }
    catch { showToast(window.location.href); }
  }, [showToast]);

  const selectWindowText = useCallback(() => {
    const el = document.querySelector('[role="dialog"]');
    if (el) { const r=document.createRange(); r.selectNodeContents(el); const sel=window.getSelection(); sel?.removeAllRanges(); sel?.addRange(r); showToast("Selected the focused window's text."); }
  }, [showToast]);

  const menus: Record<string, { label: string; shortcut?: string; checked?: boolean; action: () => void }[][]> = {
    File: [
      [
        { label: "Open About Delian", action: () => openApp("about") },
        { label: "Open Projects", action: () => openApp("projects") },
        { label: "Open Side Projects", action: () => openApp("sideprojects") },
        { label: "Open Resume", action: () => openApp("resume") },
        { label: "Download Resume PDF", action: () => window.open(RESUME_DOWNLOAD_URL, "_blank", "noopener") },
        { label: "Contact Delian…", action: () => openApp("mail") },
      ],
      [
        ...(focused ? [{ label: `Close ${appMeta(focused).title}`, shortcut: "Esc", action: () => closeApp(focused) }] : []),
        { label: "Switch to Classic mode", action: onClassic },
      ],
    ],
    Edit: [
      [
        { label: "Copy Email Address", action: copyEmail },
        { label: "Copy Link to This Desktop", action: copyPageLink },
        { label: "Select All Window Text", shortcut: "⌘A", action: selectWindowText },
      ],
    ],
    View: [
      [
        { label: "Change Wallpaper…", action: () => setWallpaperOpen(true) },
        { label: "App Launcher", shortcut: "⌘K", action: () => setLauncherOpen(true) },
      ],
      [
        ...(focused ? [
          { label: `Minimize ${appMeta(focused).title}`, action: () => minimizeApp(focused) },
          { label: `${wins[focused].maximized ? "Restore" : "Maximize"} ${appMeta(focused).title}`, action: () => toggleMax(focused) },
        ] : []),
        { label: "Classic (boring) Mode", action: onClassic },
      ],
    ],
    Go: [
      APPS.map((app) => ({ label: `${app.glyph}  ${app.title}`, action: () => openApp(app.id) })),
    ],
    Help: [
      [
        { label: "Keyboard & Touch Shortcuts", action: () => showToast("Single tap/click opens apps · ⌘K launcher · Esc closes window · drag title bars to move.") },
        { label: "Open Pipey", action: () => openApp("pipey") },
        { label: "About DelianOS", action: () => openApp("about") },
        { label: "It looks like you're hiring…", action: () => openApp("mail") },
      ],
    ],
  };

  const appBody = (id: AppId): ReactNode => {
    switch (id) {
      case "about":
        return <AboutApp openApp={openApp} />;
      case "projects":
        return <ProjectsApp />;
      case "sideprojects":
        return <SideProjectsApp />;
      case "resume":
        return <ResumeApp />;
      case "testimonials":
        return <TestimonialsApp />;
      case "pipey":
        return <PipeyApp />;
      case "mail":
        return <MailApp copyEmail={copyEmail} />;
      case "terminal":
        return <TerminalApp openApp={openApp} closeSelf={() => closeApp("terminal")} />;
      case "trash":
        return <TrashApp showToast={showToast} />;
    }
  };

  return (
    <div className={styles.desktop} data-wallpaper={wallpaper} onPointerDown={() => setOpenMenu(null)}>
      <div className={styles.starsFar} aria-hidden="true" />
      <div className={styles.stars} aria-hidden="true" />
      {(wallpaper === "seattle" || wallpaper === "bulgarian") && <div className={styles.moon} aria-hidden="true" />}
      {(wallpaper === "seattle" || wallpaper === "bulgarian") && <Skyline />}
      {wallpaper === "seattle" && <div className={styles.ribbon} aria-hidden="true" title="Bulgaria, always" />}

      {/* Menu bar */}
      <header className={styles.menubar} aria-label="DelianOS menu bar" onPointerDown={(e) => e.stopPropagation()}>
        <button
          className={styles.brand}
          onClick={() => openApp("about")}
          aria-label="DelianOS — open About Delian"
        >
          Delian<span>OS</span>
        </button>
        {Object.entries(menus).map(([name, groups]) => (
          <div className={styles.menuWrap} key={name}>
            <button
              className={styles.menuBtn}
              aria-haspopup="menu"
              aria-expanded={openMenu === name}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => setOpenMenu(openMenu === name ? null : name)}
              onPointerEnter={() => { if (openMenu && openMenu !== name) setOpenMenu(name); }}
            >
              {name}
            </button>
            {openMenu === name && (
              <div className={styles.menuDrop} role="menu" aria-label={`${name} menu`}>
                {groups.map((group, gi) => (
                  <div key={gi}>
                    {gi > 0 && <div className={styles.menuSep} />}
                    {group.map((item) => (
                      <button
                        key={item.label}
                        className={styles.menuItem}
                        role="menuitem"
                        onClick={() => {
                          setOpenMenu(null);
                          item.action();
                        }}
                      >
                        <span>{item.checked ? "✓ " : ""}{item.label}</span>
                        {item.shortcut && <kbd>{item.shortcut}</kbd>}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        <div className={styles.menuRight}>
          <span className={styles.clock} aria-label={`Current time in Seattle: ${clock}`}>
            {clock}
          </span>
          <button className={styles.classicBtn} onClick={onClassic} aria-label="Switch to classic scrolling page">
            Classic mode
          </button>
        </div>
      </header>

      {/* Desktop icons */}
      <div className={styles.icons} role="group" aria-label="Desktop icons">
        {APPS.map((app) => (
          <button
            key={app.id}
            className={`${styles.icon} ${selectedIcon === app.id ? styles.iconSelected : ""}`}
            aria-label={`Open ${app.title}`}
            onClick={() => { setSelectedIcon(app.id); openApp(app.id); }}
            onKeyDown={(e) => {
              if (e.key === "Enter") openApp(app.id);
            }}
          >
            <span className={styles.iconGlyph} aria-hidden="true">{app.glyph}</span>
            <span>{app.title}</span>
          </button>
        ))}
      </div>

      {/* Windows */}
      {APPS.map((app) => {
        const win = wins[app.id];
        if (!win.open || win.minimized) return null;
        const style = win.maximized
          ? { left: 8, top: 42, width: "calc(100vw - 16px)", height: "calc(100vh - 132px)", zIndex: win.z }
          : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z };
        return (
          <section
            key={app.id}
            className={`${styles.window} ${focused === app.id ? "" : styles.windowUnfocused}`}
            style={style}
            role="dialog"
            aria-label={`${app.title} window`}
            aria-modal="false"
            onPointerDown={() => {
              if (focused !== app.id) focusApp(app.id);
            }}
          >
            <div
              className={styles.titlebar}
              onPointerDown={startDrag(app.id, "move")}
            >
              <div className={styles.traffic}>
                <button
                  className={`${styles.tBtn} ${styles.tClose}`}
                  aria-label={`Close ${app.title}`}
                  onClick={() => closeApp(app.id)}
                >
                  ✕
                </button>
                <button
                  className={`${styles.tBtn} ${styles.tMin}`}
                  aria-label={`Minimize ${app.title}`}
                  onClick={() => minimizeApp(app.id)}
                >
                  −
                </button>
                <button
                  className={`${styles.tBtn} ${styles.tMax}`}
                  aria-label={`${win.maximized ? "Restore" : "Maximize"} ${app.title}`}
                  onClick={() => toggleMax(app.id)}
                >
                  ⤢
                </button>
              </div>
              <span aria-hidden="true">{app.glyph}</span>
              <span className={styles.winTitle}>{app.title}</span>
            </div>
            <div className={styles.winBody}>{appBody(app.id)}</div>
            {!win.maximized && (
              <button
                className={styles.resizeHandle}
                aria-label={`Resize ${app.title} window`}
                onPointerDown={startDrag(app.id, "resize")}
              />
            )}
          </section>
        );
      })}

      {/* Hint chip */}
      {hintVisible && (
        <div className={styles.hint} role="note">
          <span>Tap an icon to open · ⌘K launcher<br />Drag windows by their title bars</span>
          <button
            aria-label="Dismiss hint"
            onClick={() => {
              setHintVisible(false);
              localStorage.setItem("delianos-hint-dismissed", "1");
            }}
          >
            ×
          </button>
        </div>
      )}

      {toast && (
        <div className={styles.toast} role="status">
          {toast}
        </div>
      )}

      {/* Pipey companion — bottom-right, big, above open windows, one tap to open */}
      <button
        type="button"
        className={styles.pipeyCompanion}
        onClick={() => openApp("pipey")}
        aria-label="Open Pipey assistant"
      >
        <PipeyAvatar width={94} />
      </button>

      {/* Dock */}
      <div className={styles.dock} role="navigation" aria-label="DelianOS dock">
        {APPS.map((app) => (
          <button
            key={app.id}
            className={styles.dockBtn}
            title={app.title}
            aria-label={`${wins[app.id].open ? "Focus" : "Open"} ${app.title}`}
            onClick={() => openApp(app.id)}
          >
            <span aria-hidden="true">{app.glyph}</span>
            {wins[app.id].open && <span className={styles.dockDot} aria-hidden="true" />}
          </button>
        ))}
        <div className={styles.dockSep} aria-hidden="true" />
        <button
          className={styles.dockBtn}
          title="Classic mode (the boring scrolling page)"
          aria-label="Switch to classic mode"
          onClick={onClassic}
        >
          <span aria-hidden="true">🌐</span>
        </button>
      </div>

      {wallpaperOpen && (
        <div className={styles.launcherBackdrop} onPointerDown={() => setWallpaperOpen(false)}>
          <div className={styles.wallpaperPicker} role="dialog" aria-modal="true" aria-label="Choose wallpaper" onPointerDown={(e) => e.stopPropagation()}>
            <h2>Wallpaper</h2>
            <p>Single tap to apply. Your choice is remembered.</p>
            <div className={styles.wallpaperGrid}>
              {WALLPAPERS.map((w) => (
                <button key={w.id} className={`${styles.wallpaperCard} ${wallpaper === w.id ? styles.wallpaperCardActive : ""}`} onClick={() => pickWallpaper(w.id)} aria-pressed={wallpaper === w.id}>
                  <span className={styles.wallpaperSwatch} data-wallpaper={w.id} aria-hidden="true" />
                  <span className={styles.wallpaperName}>{wallpaper === w.id ? "✓ " : ""}{w.name}</span>
                  <span className={styles.wallpaperHint}>{w.hint}</span>
                </button>
              ))}
            </div>
            <button className={`${styles.btn} ${styles.btnGhost}`} onClick={() => setWallpaperOpen(false)}>Done</button>
          </div>
        </div>
      )}

      {launcherOpen && (
        <Launcher onClose={() => setLauncherOpen(false)} onOpen={openApp} />
      )}
    </div>
  );
}

function Skyline() {
  return (
    <svg
      className={styles.skyline}
      viewBox="0 0 1440 260"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#0a0721"
        d="M0,260 L0,190 L60,190 L60,150 L110,150 L110,205 L170,205 L170,120 L225,120 L225,175 L285,175 L285,95 L340,95 L340,165 L400,165 L400,135 L455,135 L455,200 L520,200 L520,110 L575,110 L575,180 L640,180 L640,145 L700,145 L700,205 L760,205 L760,125 L815,125 L815,170 L880,170 L880,100 L935,100 L935,190 L1000,190 L1000,140 L1060,140 L1060,210 L1130,210 L1130,155 L1190,155 L1190,195 L1255,195 L1255,130 L1315,130 L1315,180 L1380,180 L1380,150 L1440,150 L1440,260 Z"
      />
      {/* Space Needle */}
      <g fill="#0a0721">
        <path d="M1152,260 L1166,120 L1170,120 L1184,260 L1174,260 L1168,170 L1162,260 Z" />
        <ellipse cx="1168" cy="112" rx="34" ry="10" />
        <rect x="1166.5" y="72" width="3" height="34" />
      </g>
      {/* Lit windows */}
      <g fill="#ffd98a" opacity="0.75">
        {[
          [82, 168], [190, 140], [196, 162], [305, 115], [312, 140], [540, 132],
          [548, 158], [782, 148], [790, 172], [902, 122], [910, 150], [1082, 228],
          [1278, 152], [1286, 176], [420, 158], [660, 168], [1150, 230], [245, 196],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="4" height="5" />
        ))}
      </g>
    </svg>
  );
}

function Launcher({
  onClose,
  onOpen,
}: {
  onClose: () => void;
  onOpen: (id: AppId) => void;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return APPS;
    return APPS.filter(
      (a) => a.title.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q) || a.id.includes(q)
    );
  }, [query]);

  return (
    <div className={styles.launcherBackdrop} onPointerDown={onClose}>
      <div
        className={styles.launcher}
        role="dialog"
        aria-modal="true"
        aria-label="App launcher"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          className={styles.launcherInput}
          placeholder="Open an app… (try “projects”)"
          aria-label="Search apps"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && results[active]) {
              onOpen(results[active].id);
            } else if (e.key === "Escape") {
              onClose();
            }
          }}
        />
        <ul className={styles.launcherList} role="listbox" aria-label="Apps">
          {results.map((app, i) => (
            <li key={app.id}>
              <button
                className={`${styles.launcherItem} ${i === active ? styles.launcherItemActive : ""}`}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => onOpen(app.id)}
              >
                <span className={styles.launcherGlyph} aria-hidden="true">{app.glyph}</span>
                <span>
                  <span className={styles.launcherName}>{app.title}</span>
                  <br />
                  <span className={styles.launcherHint}>{app.hint}</span>
                </span>
              </button>
            </li>
          ))}
          {results.length === 0 && (
            <li className={styles.launcherItem}>No app by that name. Pipey is judging silently. 📎</li>
          )}
        </ul>
      </div>
    </div>
  );
}

/* ─── Apps ─── */

function AboutApp({ openApp }: { openApp: (id: AppId) => void }) {
  return (
    <div>
      {/* Header: avatar left; actions + socials top-right of it to save
          vertical real estate (no bottom button rows). */}
      <div className={styles.aboutHead}>
        <img src="/avatar.jpg" alt="Delian Petrov" width={104} height={104} fetchPriority="high" className={styles.avatar} />
        <div className={styles.aboutHeadMain}>
          <h2>Delian Petrov</h2>
          <p>
            Senior Software Engineer at <strong>Meta</strong> (Monetization) · Seattle 🌧️ ·
            originally from Bulgaria 🇧🇬
          </p>
          <div className={styles.aboutActions}>
            <button className={styles.btn} onClick={() => openApp("projects")}>🗂️ See projects</button>
            <button className={`${styles.btn} ${styles.btnGhost}`} onClick={() => openApp("resume")}>📄 Resume</button>
            <button className={`${styles.btn} ${styles.btnGhost}`} onClick={() => openApp("mail")}>✉️ Say hello</button>
          </div>
          <div className={styles.aboutSocials} aria-label="Delian elsewhere">
            <a className={styles.socialBtn} href="https://github.com/delian7" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a className={styles.socialBtn} href="https://www.linkedin.com/in/delianpetrov" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className={styles.socialBtn} href="https://codepen.io/delian7" target="_blank" rel="noopener noreferrer">CodePen ↗</a>
          </div>
        </div>
      </div>
      <p style={{ marginTop: 14 }}>
        Building AI-powered upsells for Facebook &amp; Messenger and paygated link-sharing
        for creators — work covered by BBC News.
      </p>
      <div className={styles.statsGrid}>
        {stats.map((s) => (
          <div className={styles.stat} key={s.l}>
            <div className={styles.statN}>{s.n}</div>
            <div className={styles.statL}>{s.l}</div>
          </div>
        ))}
      </div>
      <p>
        Full-stack engineer crafting experiences with React, TypeScript, Ruby on Rails, and
        whatever the problem actually needs. Co-founder twice, one exit, currently shipping
        at Meta scale. This whole desktop is the portfolio — poke around.
      </p>
    </div>
  );
}

function ProjectsApp() {
  const [selected, setSelected] = useState(projects[0].key);
  const project = projects.find((p) => p.key === selected) ?? projects[0];
  return (
    <div className={styles.explorer}>
      <div className={styles.sidebar} role="listbox" aria-label="Projects">
        {projects.map((p) => (
          <button
            key={p.key}
            role="option"
            aria-selected={p.key === selected}
            className={`${styles.sideItem} ${p.key === selected ? styles.sideItemActive : ""}`}
            onClick={() => setSelected(p.key)}
          >
            <span className={styles.sideMono} style={{ background: p.gradient }} aria-hidden="true">
              {p.monogram}
            </span>
            <span>{p.title}</span>
          </button>
        ))}
      </div>
      <div className={styles.detail}>
        <Image src={project.heroImage} alt={project.title} className={styles.heroImg} sizes="(max-width: 639px) 100vw, 620px" loading="lazy" />
        <div className={styles.tag}>{project.tag}</div>
        <h2>{project.title}</h2>
        <p>
          <strong>{project.role}</strong> — {project.subtitle}
        </p>
        <p style={{ marginTop: 10 }}>{project.overview}</p>
        <h3>Highlights</h3>
        <ul className={styles.highlights}>
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <h3>Tech</h3>
        <div>
          {project.fullTech.map((t) => (
            <span className={styles.pill} key={t}>{t}</span>
          ))}
        </div>
        {project.link && (
          <div className={styles.btnRow}>
            <a className={styles.btn} href={project.link} target="_blank" rel="noopener noreferrer">
              Visit project ↗
            </a>
          </div>
        )}
      </div>
    </div>
  );
}


/* ─── Side Projects folder ─── */

type SideStatus = "Live" | "In progress" | "Concept";
interface SideProject {
  glyph: string;
  name: string;
  desc: string;
  status: SideStatus;
  href?: string;
  note?: string;
}

const SIDE_LIVE: SideProject[] = [
  {
    glyph: "🖥️",
    name: "Muse Wall",
    desc: "Beam boards, photos, and messages to any screen — projectors, TVs, and walls that listen.",
    status: "Live",
    href: "https://musewall.stream",
  },
  {
    glyph: "📈",
    name: "OptionsDash",
    desc: "SPX iron-condor and covered-call wheel dashboard with live Greeks and trade logging.",
    status: "Live",
    href: "https://options.delianpetrov.com",
    note: "sign-in",
  },
  {
    glyph: "🍅",
    name: "Pomodoro Dashboard",
    desc: "Focus timer wired to a live Notion task queue — 25-minute rounds, breaks, and chimes.",
    status: "Live",
    href: "https://pomodoro.delianpetrov.com",
    note: "sign-in",
  },
  {
    glyph: "🐾",
    name: "Resilient Hearts Volunteer Dashboard",
    desc: "Volunteer coordination for the animal sanctuary, behind Cloudflare Access.",
    status: "Live",
    href: "https://volunteer.rhas.love",
    note: "sign-in",
  },
  {
    glyph: "🧭",
    name: "Compass",
    desc: "A live map experiment built on Mapbox.",
    status: "Live",
    href: "https://compass.delianpetrov.com",
  },
];

const SIDE_CONCEPTS: SideProject[] = [
  {
    glyph: "🌉",
    name: "Muse → Gemma (Jemma)",
    desc: "A small always-on cloud host bridging Muse to the home — webhook receiver, phone-shortcut relay, and gadget endpoint.",
    status: "Concept",
  },
  {
    glyph: "👆",
    name: "Muse Wall Touch",
    desc: "Turn any projected surface into a touchscreen — phone or glasses camera as the sensor, accuracy first.",
    status: "Concept",
  },
];

function SideProjectCard({ item }: { item: SideProject }) {
  const body = (
    <>
      <span className={styles.spGlyph} aria-hidden="true">{item.glyph}</span>
      <span className={styles.spMain}>
        <span className={styles.spName}>
          {item.name}
          {item.href && <span aria-hidden="true"> ↗</span>}
        </span>
        <span className={styles.spDesc}>{item.desc}</span>
      </span>
      <span
        className={`${styles.spTag} ${
          item.status === "Live"
            ? styles.spTagLive
            : item.status === "Concept"
              ? styles.spTagConcept
              : styles.spTagProgress
        }`}
      >
        {item.status}
        {item.note ? ` · ${item.note}` : ""}
      </span>
    </>
  );
  return item.href ? (
    <a
      className={styles.spCard}
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.name} (${item.status}) — opens in a new tab`}
    >
      {body}
    </a>
  ) : (
    <div className={`${styles.spCard} ${styles.spCardStatic}`}>{body}</div>
  );
}

function SideProjectsApp() {
  return (
    <div>
      <h2>Side Projects 📁</h2>
      <p style={{ marginBottom: 14 }}>
        Things built after hours — live tools first, then the concepts still in the lab.
      </p>
      <h3 className={styles.spHeading}>Live &amp; in progress</h3>
      <div className={styles.spGrid}>
        {SIDE_LIVE.map((item) => (
          <SideProjectCard key={item.name} item={item} />
        ))}
      </div>
      <h3 className={styles.spHeading}>Concepts</h3>
      <div className={styles.spGrid}>
        {SIDE_CONCEPTS.map((item) => (
          <SideProjectCard key={item.name} item={item} />
        ))}
      </div>
    </div>
  );
}

function ResumeApp() {
  return (
    <div>
      <h2>Resume</h2>
      <p>11+ years, two startups, one exit, now Meta. The PDF is the formal version:</p>
      <div className={styles.btnRow} style={{ marginBottom: 8 }}>
        <a className={styles.btn} href={RESUME_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">
          ⬇ Download PDF
        </a>
        <a className={`${styles.btn} ${styles.btnGhost}`} href={RESUME_VIEW_URL} target="_blank" rel="noopener noreferrer">
          Open in Drive ↗
        </a>
      </div>
      <div>
        {timeline.map((t, i) => (
          <div className={styles.timelineRow} key={`${t.year}-${i}`}>
            <span className={styles.year}>{t.year}</span>{" "}
            <span className={styles.roleLine}>{t.role}</span>
            <div className={styles.companyLine}>{t.company}</div>
            {t.description && <p style={{ marginTop: 4 }}>{t.description}</p>}
            {t.skills && (
              <div style={{ marginTop: 8 }}>
                {t.skills.map((s) => (
                  <span className={styles.pill} key={s}>{s}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const NOTE_COLORS = ["#ffe98a", "#ffc7d9", "#b8e6c9", "#bcd8ff", "#ffd9b3"];
const NOTE_TILT = [-1.6, 1.3, -0.8, 1.8, -1.2];

function TestimonialsApp() {
  return (
    <div>
      <h2>What people say 📌</h2>
      <p style={{ marginBottom: 16 }}>Sticky notes from managers, founders, and recruiters.</p>
      <div className={styles.notes}>
        {testimonials.map((t, i) => (
          <figure
            className={styles.note}
            key={t.name}
            style={{
              background: NOTE_COLORS[i % NOTE_COLORS.length],
              transform: `rotate(${NOTE_TILT[i % NOTE_TILT.length]}deg)`,
            }}
          >
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <div className={styles.noteName}>{t.name}</div>
              <div className={styles.noteRole}>
                {t.role} · {t.context}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function PipeyApp() {
  return (
    <div className={styles.pipeyApp}>
      <PipeyChat embedded />
    </div>
  );
}

function MailApp({ copyEmail }: { copyEmail: () => void }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  /* Same endpoint + payload as the classic contact form (/api/contact). */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`contact ${res.status}`);
      setStatus("sent");
      track("contact_submitted", {
        reason: typeof data.reason === "string" ? data.reason : null,
        source: "delianos",
      });
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <div>
      <h2>Contact ✉️</h2>
      <p style={{ marginBottom: 16 }}>
        Send a message right from here — or copy my email address and use your own mail app.
      </p>
      <form onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="firstName" className={styles.input} placeholder="Your name" required autoComplete="name" />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" className={styles.input} placeholder="you@email.com" required autoComplete="email" />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-reason">Type</label>
          <select id="contact-reason" name="reason" className={styles.input} defaultValue="">
            <option value="">Select inquiry type</option>
            <option value="recruitment">Recruitment / Hiring</option>
            <option value="freelance">Freelance Project</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" className={styles.input} placeholder="Tell me about your project or idea..." required />
        </div>
        <div className={styles.btnRow}>
          <button
            type="submit"
            className={styles.btn}
            disabled={status === "sending"}
            style={status === "sent" ? { background: "#22c55e" } : undefined}
          >
            {status === "sending" ? "Sending..." : status === "sent" ? "Sent ✓" : "Send"}
          </button>
          <button type="button" className={`${styles.btn} ${styles.btnGhost}`} onClick={copyEmail}>
            Copy Email Address
          </button>
        </div>
        {status === "sent" && (
          <p role="status" style={{ marginTop: 14 }}>Thanks — your message is on its way. 📬</p>
        )}
        {status === "error" && (
          <p role="alert" style={{ marginTop: 14 }}>
            That didn&apos;t go through — please try again, or copy my email address instead.
          </p>
        )}
      </form>
    </div>
  );
}

function TerminalApp({
  openApp,
  closeSelf,
}: {
  openApp: (id: AppId) => void;
  closeSelf: () => void;
}) {
  const [lines, setLines] = useState<string[]>([
    "DelianOS Terminal — type `help` to get started.",
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    const [head, ...rest] = cmd.split(/\s+/);
    const arg = rest.join(" ").toLowerCase();
    const out: string[] = [`delian@delianos ~ % ${cmd}`];
    switch (head.toLowerCase()) {
      case "":
        break;
      case "help":
        out.push(
          "commands: whoami · ls · open <app> · sudo hire delian · date · echo <text> · clear · exit",
          `apps: ${APP_IDS.join(", ")}`
        );
        break;
      case "whoami":
        out.push("delian — Senior Software Engineer @ Meta, Seattle. Builder of this OS, among other things.");
        break;
      case "ls":
        out.push(APP_IDS.map((id) => `${id}.app`).join("  "));
        break;
      case "open": {
        const id = APP_IDS.find((a) => a === arg.replace(/\.app$/, ""));
        if (id) {
          out.push(`Opening ${appMeta(id).title}…`);
          setTimeout(() => openApp(id), 250);
        } else {
          out.push(`open: no such app "${arg}". Try: ${APP_IDS.join(", ")}`);
        }
        break;
      }
      case "sudo":
        if (arg === "hire delian") {
          out.push(
            "[sudo] permission granted — excellent decision.",
            "Opening Contact so you can make it official…"
          );
          setTimeout(() => openApp("mail"), 600);
        } else {
          out.push("sudo: nice try. The only supported command is `sudo hire delian`.");
        }
        break;
      case "date":
        out.push(
          new Intl.DateTimeFormat("en-US", {
            timeZone: "America/Los_Angeles",
            dateStyle: "full",
            timeStyle: "medium",
          }).format(new Date()) + " (Seattle)"
        );
        break;
      case "echo":
        out.push(rest.join(" "));
        break;
      case "clear":
        setLines([]);
        return;
      case "exit":
        closeSelf();
        return;
      default:
        out.push(`zsh: command not found: ${head} — try \`help\``);
    }
    setLines((l) => [...l, ...out]);
  };

  return (
    <div
      className={styles.terminal}
      ref={scrollRef}
      onClick={() => inputRef.current?.focus()}
    >
      {lines.map((line, i) => (
        <div className={styles.termLine} key={i}>{line}</div>
      ))}
      <form
        className={styles.termInputRow}
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
          setInput("");
        }}
      >
        <span className={styles.termPrompt} aria-hidden="true">delian@delianos ~ %</span>
        <input
          ref={inputRef}
          className={styles.termInput}
          aria-label="Terminal command input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}

const TRASH_ITEMS = [
  { glyph: "🪢", name: "Knockout.js", meta: "Retired after Visage (2015). Served honorably.", size: "58 KB" },
  { glyph: "💺", name: "Basic Economy", meta: "Zero miles, zero MQDs, zero regrets. Never again.", size: "—" },
  { glyph: "🌐", name: "Internet Explorer", meta: "Finally. Took the whole industry with it.", size: "6.0" },
  { glyph: "🎨", name: "Comic Sans", meta: "For everything except birthday cards. Maybe.", size: "137 KB" },
  { glyph: "📟", name: "“Best viewed at 1024×768”", meta: "A badge from a darker timeline.", size: "1 KB" },
];

function TrashApp({ showToast }: { showToast: (msg: string) => void }) {
  const [emptied, setEmptied] = useState(false);
  return (
    <div>
      <h2>Trash 🗑️</h2>
      <p style={{ marginBottom: 10 }}>Things Delian has moved on from. Mostly.</p>
      {TRASH_ITEMS.map((item) => (
        <div className={styles.trashRow} key={item.name}>
          <span className={styles.trashGlyph} aria-hidden="true">{item.glyph}</span>
          <div>
            <div className={styles.trashName}>{item.name}</div>
            <div className={styles.trashMeta}>{item.meta}</div>
          </div>
          <span className={styles.trashSize}>{item.size}</span>
        </div>
      ))}
      <div className={styles.btnRow}>
        <button
          className={`${styles.btn} ${styles.btnGhost}`}
          onClick={() => {
            setEmptied(true);
            showToast("Nice try. Knockout.js is load-bearing in a legacy codebase somewhere.");
          }}
        >
          Empty Trash
        </button>
      </div>
      {emptied && (
        <p style={{ marginTop: 14, fontSize: 13.5 }}>
          Trash could not be emptied: 5 items are part of the lore now.
        </p>
      )}
    </div>
  );
}
