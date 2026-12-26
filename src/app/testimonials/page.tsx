import type { Metadata } from "next";
import StaticShell, { mutedStyle } from "../../components/StaticShell";
import { testimonials } from "../../lib/content";

export const metadata: Metadata = {
  title: "Testimonials | Delian Petrov",
  description:
    "What managers, founders, and recruiters say about working with Delian Petrov, Senior Software Engineer at Meta.",
  openGraph: {
    title: "Testimonials — Delian Petrov",
    description: "Nice things people have said about working with Delian.",
    url: "https://delianpetrov.com/testimonials",
    images: ["/avatar.jpg"],
  },
};

export default function TestimonialsPage() {
  return (
    <StaticShell title="What people say" app="testimonials">
      {testimonials.map((t) => (
        <figure
          key={t.name}
          style={{
            padding: "24px 26px", margin: "0 0 20px", borderRadius: 16,
            background: "var(--bg-elevated)", border: "1px solid var(--border)",
          }}
        >
          <blockquote style={{ fontSize: 17, lineHeight: 1.65 }}>“{t.quote}”</blockquote>
          <figcaption style={{ marginTop: 16 }}>
            <strong>{t.name}</strong>
            <div style={{ fontSize: 14, ...mutedStyle }}>
              {t.role} · {t.context}
            </div>
          </figcaption>
        </figure>
      ))}
    </StaticShell>
  );
}
