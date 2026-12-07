import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Digital Experience & Automation Concept Studies",
  description: "Explore Andre LLMS concept studies covering website experiences, AI-assisted enquiry workflows and connected booking systems. Concepts are clearly distinguished from client projects.",
};

const studies = [
  { number: "01", category: "DIGITAL EXPERIENCE", title: "Automotive Atelier", type: "Website / Experience", description: "A refined digital showroom concept for premium automotive detailing businesses, exploring presentation, service discovery and enquiry flow.", symbol: "A" },
  { number: "02", category: "INTELLIGENT SYSTEMS", title: "Enquiry Intelligence", type: "AI / Workflow", description: "An AI-assisted enquiry management concept designed to organise incoming leads, prioritise follow-ups and keep conversations moving.", symbol: "∿" },
  { number: "03", category: "BUSINESS INFRASTRUCTURE", title: "Booking Architecture", type: "Booking / Systems", description: "A connected booking and customer-management concept for service businesses, bringing scheduling and customer information into a clearer flow.", symbol: "⌘" },
];

export default function WorkPage() {
  return (
    <main id="main-content" className="page-main">
      <PageIntro eyebrow="THE EXHIBITION" index="03 / WORK" title={<>Selected <em>studies.</em></>} description="A growing collection of design explorations and practical system concepts. Each item is labelled clearly so visitors can distinguish concepts from commissioned work." />
      <section className="page-section study-list">
        {studies.map((study) => (
          <article className="study-card" key={study.number}>
            <div className="study-art" aria-hidden="true"><span>{study.number}</span><strong>{study.symbol}</strong><small>ANDRE.LLMS / STUDY</small></div>
            <div className="study-copy">
              <p className="eyebrow">{study.category}</p>
              <h2>{study.title}</h2>
              <p>{study.description}</p>
              <div className="study-meta"><span>{study.type}</span><span>CONCEPT STUDY</span></div>
            </div>
          </article>
        ))}
      </section>
      <p className="concept-disclosure">These are original conceptual studies, not commissioned client projects. They are not presented as shipped work, customer results or measured case studies. Real client work will be added only with permission and accurate supporting details.</p>
    </main>
  );
}
