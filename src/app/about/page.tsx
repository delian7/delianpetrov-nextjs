import type { Metadata } from "next";
import Link from "next/link";
import StaticShell, { mutedStyle } from "../../components/StaticShell";
import { stats, timeline } from "../../lib/content";

export const metadata: Metadata = {
  title: "About | Delian Petrov",
  description:
    "Delian Petrov is a Senior Software Engineer at Meta in Seattle, originally from Bulgaria. 11+ years building full-stack products, two startups, one exit.",
  openGraph: {
    title: "About Delian Petrov",
    description: "Senior Software Engineer at Meta. 11+ years, two startups, one exit.",
    url: "https://delianpetrov.com/about",
    images: ["/avatar.jpg"],
  },
};

export default function AboutPage() {
  return (
    <StaticShell title="About Delian Petrov" app="about">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/avatar.jpg"
        alt="Delian Petrov"
        width={128}
        height={128}
        style={{ borderRadius: "50%", objectFit: "cover", marginBottom: 20 }}
      />
      <p style={{ fontSize: 18 }}>
        Senior Software Engineer at <strong>Meta</strong> on the Monetization team, based in
        Seattle and originally from Bulgaria. I build AI-powered upsell experiences for
        Facebook and Messenger across iOS and Android, and paygated link-sharing features
        for creators and Pages — work covered by BBC News.
      </p>
      <p style={{ marginTop: 14, ...mutedStyle }}>
        Before Meta: co-founded FridgeGuide AI (showcased at the UN AI for Good Global
        Summit) and SeaStatus (acquired by Sofar Ocean Technologies), plus senior roles at
        SalonInteractive, Cryoport, and LegalShield. Full-stack with React, TypeScript, and
        Ruby on Rails.
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 28, margin: "32px 0" }}>
        {stats.map((s) => (
          <div key={s.l}>
            <div style={{ fontSize: 30, fontWeight: 800, color: "var(--accent)" }}>{s.n}</div>
            <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 0.8, ...mutedStyle }}>{s.l}</div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: 24, margin: "36px 0 14px" }}>Career at a glance</h2>
      <ul style={{ paddingLeft: 20 }}>
        {timeline.slice(0, 6).map((t, i) => (
          <li key={`${t.year}-${i}`} style={{ marginBottom: 8 }}>
            <strong>{t.year}</strong> — {t.role}, {t.company}
          </li>
        ))}
      </ul>
      <p style={{ marginTop: 20 }}>
        More detail on the <Link href="/resume" style={{ color: "var(--accent)" }}>resume page</Link>,
        or <Link href="/?open=about" style={{ color: "var(--accent)" }}>open this in DelianOS</Link>.
      </p>
    </StaticShell>
  );
}
