import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Intelligent Digital Solutions & Business Systems",
  description: "Andre LLMS helps businesses improve digital experiences, connect software systems and automate repeatable work through practical digital solutions.",
};

const destinations = [
  { number: "01", title: "Services", description: "Clearly scoped website improvements, workflow automation and delivery support.", href: "/services", label: "EXPLORE SERVICES" },
  { number: "02", title: "Products", description: "Digital resources and products, with the official catalogue hosted on Whop.", href: "/products", label: "VIEW PRODUCTS" },
  { number: "03", title: "Selected work", description: "Concept studies exploring digital experiences and connected systems.", href: "/work", label: "EXPLORE WORK" },
  { number: "04", title: "References", description: "A practical directory of official platform and technology documentation.", href: "/references", label: "OPEN REFERENCES" },
];

export default function Home() {
  const studioSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Andre.llms",
    url: "https://andre-llms.vercel.app",
    description: "Andre LLMS helps businesses improve digital experiences, connect software systems and automate repeatable work through practical digital solutions.",
  };

  return (
    <main id="main-content">
      <section className="entrance" id="top" aria-labelledby="hero-title">
        <div className="entrance-meta"><span>EST. 2026</span><span>INDEPENDENT BY DESIGN</span></div>
        <div className="entrance-content">
          <p className="eyebrow">INTELLIGENT DIGITAL SOLUTIONS & BUSINESS SYSTEMS</p>
          <h1 id="hero-title">Intelligence,<br />given <em>form.</em></h1>
          <p className="entrance-description">Andre LLMS helps businesses improve websites, connect software and automate repeatable work through practical digital solutions.</p>
          <div className="hero-actions">
            <Link href="/services" className="primary-link">EXPLORE SERVICES <span aria-hidden="true">↗</span></Link>
            <Link href="/work" className="discover-link"><span className="discover-icon" aria-hidden="true">↓</span> VIEW SELECTED WORK</Link>
          </div>
        </div>
        <div className="entrance-bottom"><span>DESIGN × TECHNOLOGY × INTELLIGENCE</span><span>01 — 07</span></div>
      </section>

      <section className="home-intro section-pad">
        <p className="eyebrow">THE STUDIO / 00</p>
        <div className="intro-grid">
          <h2>Not simply digital.<br /><em>Deliberately engineered.</em></h2>
          <div className="intro-copy">
            <p>Independent by design. Practical by intention.</p>
            <p>We start with a real business need, define a manageable scope and build with care—making the result understandable to the people who will use it.</p>
            <Link className="text-link" href="/about">MORE ABOUT THE STUDIO ↗</Link>
          </div>
        </div>
      </section>

      <section className="home-destinations section-pad">
        <div className="section-heading">
          <div><p className="eyebrow">EXPLORE ANDRE.LLMS / 01</p><h2>One studio.<br /><em>Several ways in.</em></h2></div>
          <span className="section-index">THE SITE DIRECTORY</span>
        </div>
        <div className="destination-grid">
          {destinations.map((item) => (
            <Link className="destination-card" href={item.href} key={item.number}>
              <span className="eyebrow">{item.number} / DISCOVER</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="destination-link">{item.label} ↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-method section-pad">
        <div className="section-heading">
          <div><p className="eyebrow">THE METHOD / 02</p><h2>From question<br />to <em>working result.</em></h2></div>
          <p className="process-intro">A straightforward engagement with clear expectations at each stage.</p>
        </div>
        <div className="process-list">
          <article className="process-step"><span className="process-number">01</span><h3>Understand</h3><p>Clarify the problem, intended users, existing tools and desired outcome.</p></article>
          <article className="process-step"><span className="process-number">02</span><h3>Define</h3><p>Agree deliverables, inputs, timeline, exclusions and acceptance criteria.</p></article>
          <article className="process-step"><span className="process-number">03</span><h3>Build & review</h3><p>Develop in stages, with review points and deliberate decisions.</p></article>
          <article className="process-step"><span className="process-number">04</span><h3>Handover</h3><p>Provide the agreed work, walkthrough and clear support boundary.</p></article>
        </div>
      </section>

      <section className="home-contact section-pad">
        <p className="eyebrow">PROJECT ENQUIRIES / 03</p>
        <h2>Make the next<br /><em>step useful.</em></h2>
        <p>Explore the studio, review the work and learn how a project is approached.</p>
        <Link className="primary-link" href="/contact">PROJECT ENQUIRIES <span aria-hidden="true">↗</span></Link>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(studioSchema) }} />
    </main>
  );
}
