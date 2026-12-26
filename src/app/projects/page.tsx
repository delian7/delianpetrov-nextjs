import type { Metadata } from "next";
import StaticShell, { pillStyle, mutedStyle } from "../../components/StaticShell";
import { projects } from "../../lib/content";

export const metadata: Metadata = {
  title: "Projects | Delian Petrov",
  description:
    "Selected projects by Delian Petrov: SPX Iron Condor Dashboard, Resilient Hearts Volunteer Dashboard, WanderfulTanzania, FridgeGuide AI, MetroGroup Realty Finance, SeaStatus, and Visage.",
  openGraph: {
    title: "Projects by Delian Petrov",
    description: "Seven shipped products — AI, fintech, marine weather, nonprofit tech, and more.",
    url: "https://delianpetrov.com/projects",
    images: ["/avatar.jpg"],
  },
};

export default function ProjectsPage() {
  return (
    <StaticShell title="Projects" app="projects">
      <p style={{ ...mutedStyle, marginBottom: 12 }}>
        From AI-powered apps to cross-platform tools, each one pushed the boundaries of what
        I knew.
      </p>
      {projects.map((p) => (
        <article key={p.key} style={{ padding: "28px 0", borderBottom: "1px solid var(--border)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.heroImage.src}
            alt={p.title}
            loading="lazy"
            style={{ width: "100%", height: 240, objectFit: "cover", borderRadius: 14, marginBottom: 18 }}
          />
          <div style={{ fontSize: 11.5, textTransform: "uppercase", letterSpacing: 1.2, color: "var(--accent)", fontWeight: 700 }}>
            {p.tag}
          </div>
          <h2 style={{ fontSize: 26, margin: "4px 0 2px" }}>{p.title}</h2>
          <div style={mutedStyle}>
            <strong>{p.role}</strong> — {p.subtitle}
          </div>
          <p style={{ marginTop: 12 }}>{p.overview}</p>
          <ul style={{ paddingLeft: 20, marginTop: 12 }}>
            {p.highlights.map((h) => (
              <li key={h} style={{ marginBottom: 5 }}>{h}</li>
            ))}
          </ul>
          <div style={{ marginTop: 14 }}>
            {p.fullTech.map((t) => (
              <span key={t} style={pillStyle}>{t}</span>
            ))}
          </div>
          {p.link && (
            <p style={{ marginTop: 12 }}>
              <a href={p.link} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontWeight: 650 }}>
                Visit project ↗
              </a>
            </p>
          )}
        </article>
      ))}
    </StaticShell>
  );
}
