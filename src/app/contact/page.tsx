import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { SOCIAL_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Information about project enquiries and the Andre LLMS engagement process.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="page-main">
      <PageIntro eyebrow="PROJECT ENQUIRIES" index="06 / CONTACT" title={<>Have something<br /><em>in mind?</em></>} description="A useful first conversation begins with the problem you want to solve, the people it affects and what a successful result would look like." />
      <section className="page-section contact-layout">
        <div className="contact-panel">
          <p className="eyebrow">ENQUIRY CHANNEL</p>
          <h2>Being configured.</h2>
          <p>The public contact route is not active yet. This page will be updated when an approved business contact method is ready.</p>
          <p className="notice" role="status">No enquiry form is collecting or storing messages on this website.</p>
        </div>
        <div className="contact-checklist">
          <p className="eyebrow">HELP US UNDERSTAND THE PROJECT</p>
          <h2>A good brief starts with:</h2>
          <ul>
            <li>The business or project context</li>
            <li>The problem or opportunity you have noticed</li>
            <li>The people who will use the solution</li>
            <li>Your preferred timing and existing tools</li>
            <li>What a successful outcome would look like</li>
          </ul>
          <p>Any project scope, commercial terms and external commitments are reviewed and agreed before work begins.</p>
          <div className="contact-socials">
            <p className="eyebrow">FIND ANDRE LLMS ONLINE</p>
            <div className="contact-social-links">
              {SOCIAL_LINKS.map((social) => (
                <a href={social.href} key={social.label} target="_blank" rel="noreferrer">{social.label} <span aria-hidden="true">↗</span></a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
