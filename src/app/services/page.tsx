import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Website & Workflow Automation Services",
  description: "Explore clearly scoped website and landing-page improvements, workflow automation pilots and digital delivery support for businesses and agencies.",
};

const services = [
  {
    number: "01",
    title: "Website & landing-page improvement",
    description: "Improve the clarity, structure, usability and presentation of an existing website or focused landing page.",
    deliverables: ["Page structure and content recommendations", "Responsive interface improvements", "Agreed implementation and handover"],
    fit: "For a business whose website needs to explain its offer more clearly or guide visitors toward a useful next step.",
  },
  {
    number: "02",
    title: "Workflow automation pilot",
    description: "Map one repeatable business task, connect the relevant tools and test a small automation against agreed requirements.",
    deliverables: ["A documented current-state workflow", "One scoped automation pilot", "Test cases and handover notes"],
    fit: "For a team that repeats the same administrative task and wants to explore a practical, measurable improvement.",
  },
  {
    number: "03",
    title: "Agency delivery support",
    description: "Practical design and development support for agencies that need an additional delivery partner on a clearly scoped task.",
    deliverables: ["An agreed task and definition of done", "A clear review and communication rhythm", "Delivery notes and handover"],
    fit: "For agencies considering carefully scoped overflow support or a complementary delivery resource.",
  },
];

export default function ServicesPage() {
  return (
    <main id="main-content" className="page-main">
      <PageIntro eyebrow="WAYS TO WORK TOGETHER" index="01 / SERVICES" title={<>Practical work.<br /><em>Clearly defined.</em></>} description="Start with a real business need. Each engagement is shaped around a manageable scope, clear deliverables and a result that can be reviewed." />
      <section className="page-section service-cards">
        {services.map((service) => (
          <article className="detail-card" key={service.number}>
            <span className="eyebrow">{service.number} / SERVICE</span>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
            <h3>Potential deliverables</h3>
            <ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="fit-note"><span className="eyebrow">A GOOD FIT WHEN</span><p>{service.fit}</p></div>
          </article>
        ))}
      </section>
      <section className="dark-panel">
        <p className="eyebrow">BEFORE ANY WORK BEGINS</p>
        <h2>Clarity before commitment.</h2>
        <p>Scope, timing, client inputs, exclusions, acceptance criteria and support boundaries are agreed in writing. No guaranteed revenue or performance claims are made.</p>
        <Link className="primary-link" href="/contact">DISCUSS A PROJECT <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
