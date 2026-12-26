/* Server-rendered shell for the static content routes (/about, /resume,
   /projects, /testimonials, /contact). Real HTML for crawlers and
   no-JS visitors, with a deep link into the matching DelianOS app. */

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import type { AppId } from "./delianos/DelianOS";

const LINKS: { href: string; label: string }[] = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export default function StaticShell({
  title,
  app,
  children,
}: {
  title: string;
  app: AppId;
  children: ReactNode;
}) {
  return (
    <main
      style={{
        maxWidth: 860,
        margin: "0 auto",
        padding: "48px 24px 80px",
        fontFamily: "var(--font-body, system-ui, sans-serif)",
        lineHeight: 1.65,
      }}
    >
      <header style={{ marginBottom: 36 }}>
        <Link
          href="/"
          style={{
            fontWeight: 800,
            fontSize: 19,
            letterSpacing: -0.4,
            color: "var(--text-primary)",
            textDecoration: "none",
          }}
        >
          D<span style={{ color: "var(--accent)" }}>.</span>Petrov
        </Link>
        <div role="navigation" aria-label="Site" style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 18 }}>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: 14, fontWeight: 600 }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={`/?open=${app}`}
            style={{ color: "var(--accent)", textDecoration: "none", fontSize: 14, fontWeight: 700 }}
          >
            🖥️ Open in DelianOS
          </Link>
        </div>
      </header>

      <h1 style={{ fontSize: "clamp(32px, 5vw, 46px)", letterSpacing: -1, lineHeight: 1.12, marginBottom: 24 }}>
        {title}
      </h1>

      {children}

      <div style={{ marginTop: 64, paddingTop: 24, borderTop: "1px solid var(--border)", color: "var(--text-secondary)", fontSize: 14 }}>
        Built by Delian Petrov · © 2026 ·{" "}
        <Link href="/" style={{ color: "var(--accent)" }}>Back to DelianOS</Link>
      </div>
    </main>
  );
}

export const pillStyle: CSSProperties = {
  display: "inline-block",
  padding: "2.5px 11px",
  margin: "0 6px 7px 0",
  borderRadius: 100,
  background: "rgba(105,68,255,0.14)",
  border: "1px solid rgba(105,68,255,0.35)",
  fontSize: 12.5,
};

export const mutedStyle: CSSProperties = { color: "var(--text-secondary)" };
