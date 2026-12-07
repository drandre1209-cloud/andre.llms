import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About the Andre LLMS Studio",
  description: "Learn about Andre LLMS, an independent digital studio focused on thoughtful website improvements, practical software connections and workflow automation.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="page-main">
      <PageIntro eyebrow="THE STUDIO" index="05 / ABOUT" title={<>Thoughtful by nature.<br /><em>Technical by instinct.</em></>} description="Andre LLMS is an independent digital studio exploring the intersection of design, software and practical AI." />
      <section className="page-section about-grid">
        <div><p className="eyebrow">THE POINT OF VIEW</p><h2>Technology should make useful things easier.</h2></div>
        <div className="about-copy">
          <p>Good technology should feel intuitive. Good design should have a reason to exist. The aim is not to add complexity, but to make a useful task clearer, easier to manage or more dependable.</p>
          <p>Work begins by understanding the problem, the people affected and the tools already in place. From there, the scope is kept deliberate and the result is reviewed against agreed expectations.</p>
        </div>
      </section>
      <section className="page-section principles">
        <p className="eyebrow">WORKING PRINCIPLES</p>
        <div className="principle-grid">
          <article><span>01</span><h3>Clarity</h3><p>Explain what is being built, why it matters and what is included.</p></article>
          <article><span>02</span><h3>Honesty</h3><p>Represent experience, project status, capabilities and results accurately.</p></article>
          <article><span>03</span><h3>Usefulness</h3><p>Choose technology to serve the task rather than adding tools without a reason.</p></article>
          <article><span>04</span><h3>Ownership</h3><p>Document decisions and provide a clear handover for the people using the work.</p></article>
        </div>
      </section>
    </main>
  );
}
