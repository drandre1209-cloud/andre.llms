import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { SOCIAL_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Andre LLMS",
  description: "Find the official Andre LLMS contact channels and WhatsApp route for project enquiries.",
};

export default function ContactPage() {
  const whatsapp = SOCIAL_LINKS.find((social) => social.label === "WHATSAPP");

  return (
    <main id="main-content" className="page-main">
      <PageIntro
        eyebrow="PROJECT ENQUIRIES"
        index="06 / CONTACT"
        title={<>Have something<br /><em>in mind?</em></>}
        description="Choose the channel that works best for you. WhatsApp is the most direct route for project enquiries; the other official profiles share studio updates and work."
      />
      <section className="page-section contact-layout">
        <div className="contact-panel">
          <p className="eyebrow">CONNECT WITH ANDRE LLMS</p>
          <h2>Start a conversation.</h2>
          <p>For a project enquiry, message through the official WhatsApp contact. A useful first message can include the business or project, the problem you want to solve and the outcome you have in mind.</p>
          {whatsapp ? (
            <a className="primary-link" href={whatsapp.href} target="_blank" rel="noopener noreferrer">
              MESSAGE ON WHATSAPP <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          <p className="notice">Project scope, commercial terms and external commitments are reviewed and agreed before work begins. No enquiry form on this website collects or stores messages.</p>
        </div>
        <div className="contact-checklist">
          <p className="eyebrow">OFFICIAL CHANNELS</p>
          <h2>Find the studio elsewhere.</h2>
          <div className="contact-socials">
            <div className="contact-social-links">
              {SOCIAL_LINKS.map((social) => (
                <a href={social.href} key={social.label} target="_blank" rel="noopener noreferrer">
                  {social.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
          <p>Any project scope, commercial terms and external commitments are reviewed and agreed before work begins.</p>
        </div>
      </section>
    </main>
  );
}
