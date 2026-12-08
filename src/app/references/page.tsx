import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  alternates: { canonical: "/references" },
  title: "Technology & Platform References",
  description: "A curated reference library of official documentation for web development, software platforms, deployment and digital operations.",
};

const references = [
  { category: "WEB DEVELOPMENT", name: "Next.js documentation", description: "Framework documentation for routing, rendering, metadata and web application development.", href: "https://nextjs.org/docs" },
  { category: "INTERFACE DEVELOPMENT", name: "React documentation", description: "Official guides to components, state, rendering and building user interfaces.", href: "https://react.dev/learn" },
  { category: "DEPLOYMENT", name: "Vercel documentation", description: "Guides for deployments, previews, domains and production hosting.", href: "https://vercel.com/docs" },
  { category: "VERSION CONTROL", name: "GitHub documentation", description: "References for repositories, pull requests, code review and collaborative development.", href: "https://docs.github.com/" },
  { category: "DIGITAL COMMERCE", name: "Whop help centre", description: "Official platform guidance for digital storefronts, products and account requirements.", href: "https://help.whop.com/" },
  { category: "KNOWLEDGE & OPERATIONS", name: "Notion help centre", description: "Guidance for organising knowledge, documentation and team workflows.", href: "https://www.notion.com/help" },
];

export default function ReferencesPage() {
  return (
    <main id="main-content" className="page-main">
      <PageIntro eyebrow="THE REFERENCE DESK" index="04 / REFERENCES" title={<>Grounded in<br /><em>good sources.</em></>} description="A curated starting point for the public documentation behind common tools and platforms relevant to digital projects." />
      <section className="page-section reference-list">
        {references.map((reference, index) => (
          <article className="reference-row" key={reference.name}>
            <span className="reference-number">{String(index + 1).padStart(2, "0")}</span>
            <div><p className="eyebrow">{reference.category}</p><h2>{reference.name}</h2><p>{reference.description}</p></div>
            <a href={reference.href} target="_blank" rel="noreferrer">OPEN SOURCE ↗</a>
          </article>
        ))}
      </section>
      <p className="concept-disclosure">These links are provided as documentation references, not endorsements, certifications, partnerships or claims of affiliation. Platform terms and features can change; check the source directly before relying on them.</p>
    </main>
  );
}
