import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { SOCIAL_LINKS, WHOP_STORE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Contact Andre LLMS through its official social and professional channels.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="page-main">
      <PageIntro eyebrow="PROJECT ENQUIRIES" index="06 / CONTACT" title={<>Have something<br /><em>in mind?</em></>} description="Choose the channel that works best for you. For project enquiries, WhatsApp is the most direct route; professional updates and work are available through the other profiles." />
      <section className="page-section contact-layout">
        <div className="contact-panel">
          <p className="eyebrow">CONNECT WITH ANDRE LLMS</p>
          <h2>Start a conversation.</h2>
          <p>For a project enquiry, message through the official WhatsApp contact. Share a short description of the problem, the outcome you want and any relevant timing.</p>
          <a className="primary-link" href={SOCIAL_LINKS[1].href} target="_blank" rel="noopener noreferrer">MESSAGE ON WHATSAPP <span aria-hidden="true">↗</span></a>
          <p className="notice">Any project scope, commercial terms and external commitments are reviewed and agreed before work begins.</p>
        </div>
        <div className="contact-checklist">
          <p className="eyebrow">OFFICIAL CHANNELS</p>
          <h2>Find the studio elsewhere.</h2>
          <div className="contact-socials">
            {SOCIAL_LINKS.map((item) => (
              <a className="contact-social-link" href={item.href} key={item.label} target="_blank" rel="noopener noreferrer">
                <span><strong>{item.label}</strong><small>{item.description}</small></span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
            <a className="contact-social-link" href={WHOP_STORE_URL} target="_blank" rel="noopener noreferrer">
              <span><strong>Whop Store</strong><small>Official digital products and resources</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
