import type { Metadata } from "next";
import Link from "next/link";
import HomeShell from "../components/HomeShell";

export const metadata: Metadata = {
  title: "Delian Petrov | Senior Software Engineer",
  description:
    "Senior Software Engineer on Meta's Monetization team. Explore the portfolio as DelianOS — a tiny desktop OS in your browser — or switch to the classic page. Projects, resume, testimonials, and Pipey the assistant.",
  openGraph: {
    title: "Delian Petrov | Senior Software Engineer at Meta",
    description:
      "The portfolio of Delian Petrov, Senior Software Engineer at Meta — now with DelianOS, a desktop OS in the browser. Classic mode available for the boring-at-heart.",
    url: "https://delianpetrov.com",
    images: ["/avatar.jpg"],
  },
};

export default function HomePage() {
  return (
    <>
      <HomeShell />
      <noscript>
        <main style={{ padding: 40, fontFamily: "system-ui, sans-serif" }}>
          <h1>Delian Petrov — Senior Software Engineer</h1>
          <p>
            This site is a tiny desktop OS (DelianOS) and needs JavaScript. The same content
            is available as plain pages:
          </p>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/resume">Resume</Link></li>
            <li><Link href="/testimonials">Testimonials</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </main>
      </noscript>
    </>
  );
}
