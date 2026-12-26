import type { Metadata } from "next";
import StaticShell, { pillStyle, mutedStyle } from "../../components/StaticShell";
import { timeline, RESUME_DOWNLOAD_URL, RESUME_VIEW_URL } from "../../lib/content";

export const metadata: Metadata = {
  title: "Resume | Delian Petrov",
  description:
    "Resume of Delian Petrov, Senior Software Engineer at Meta. Career timeline from UC Irvine through SeaStatus, LegalShield, Cryoport, SalonInteractive, and FridgeGuide AI — with a one-click PDF download.",
  openGraph: {
    title: "Delian Petrov — Resume",
    description: "Senior Software Engineer at Meta. 11+ years, two startups, one exit.",
    url: "https://delianpetrov.com/resume",
    images: ["/avatar.jpg"],
  },
};

export default function ResumePage() {
  return (
    <StaticShell title="Resume" app="resume">
      <p style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 36 }}>
        <a
          href={RESUME_DOWNLOAD_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: "11px 24px", borderRadius: 100, background: "var(--accent)",
            color: "#fff", fontWeight: 650, textDecoration: "none",
          }}
        >
          ⬇ Download PDF
        </a>
        <a
          href={RESUME_VIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: "11px 24px", borderRadius: 100, border: "1px solid var(--border-glass)",
            color: "var(--text-primary)", fontWeight: 650, textDecoration: "none",
          }}
        >
          Open in Drive ↗
        </a>
      </p>

      {timeline.map((t, i) => (
        <section
          key={`${t.year}-${i}`}
          style={{ padding: "20px 0", borderBottom: "1px solid var(--border)" }}
        >
          <div style={{ color: "var(--accent)", fontWeight: 750 }}>{t.year}</div>
          <h2 style={{ fontSize: 21, margin: "2px 0" }}>{t.role}</h2>
          <div style={mutedStyle}>{t.company}</div>
          {t.description && <p style={{ marginTop: 10 }}>{t.description}</p>}
          {t.highlights && t.highlights.length > 0 && (
            <ul style={{ paddingLeft: 20, marginTop: 10 }}>
              {t.highlights.map((h, hi) => (
                <li key={hi} style={{ marginBottom: 5 }}>{h}</li>
              ))}
            </ul>
          )}
          {t.skills && (
            <div style={{ marginTop: 12 }}>
              {t.skills.map((s) => (
                <span key={s} style={pillStyle}>{s}</span>
              ))}
            </div>
          )}
        </section>
      ))}
    </StaticShell>
  );
}
