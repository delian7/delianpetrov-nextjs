import type { Metadata } from "next";
import Link from "next/link";
import StaticShell, { mutedStyle } from "../../components/StaticShell";
import { CONTACT_EMAIL } from "../../lib/content";

export const metadata: Metadata = {
  title: "Contact | Delian Petrov",
  description:
    "Get in touch with Delian Petrov, Senior Software Engineer at Meta — recruitment, freelance projects, or just to say hello.",
  openGraph: {
    title: "Contact Delian Petrov",
    description: "Say hello — recruitment, projects, or otherwise.",
    url: "https://delianpetrov.com/contact",
    images: ["/avatar.jpg"],
  },
};

export default function ContactPage() {
  return (
    <StaticShell title="Let's connect" app="mail">
      <p style={{ fontSize: 18 }}>
        Have something in mind? Email is fastest:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--accent)", fontWeight: 700 }}>
          {CONTACT_EMAIL}
        </a>
      </p>
      <p style={{ marginTop: 14, ...mutedStyle }}>
        Recruitment, freelance projects, or a good conversation about building things —
        all welcome. There&apos;s also a contact form on the classic homepage and a Contact app
        inside DelianOS.
      </p>
      <h2 style={{ fontSize: 22, margin: "36px 0 12px" }}>Elsewhere</h2>
      <ul style={{ paddingLeft: 20, fontSize: 16 }}>
        <li style={{ marginBottom: 8 }}>
          <a href="https://github.com/delian7" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>GitHub</a>
        </li>
        <li style={{ marginBottom: 8 }}>
          <a href="https://www.linkedin.com/in/delianpetrov" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>LinkedIn</a>
        </li>
        <li>
          <a href="https://codepen.io/delian7" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>CodePen</a>
        </li>
      </ul>
      <p style={{ marginTop: 32 }}>
        <Link href="/?open=mail" style={{ color: "var(--accent)", fontWeight: 650 }}>
          🖥️ Compose in DelianOS Contact instead
        </Link>
      </p>
    </StaticShell>
  );
}
