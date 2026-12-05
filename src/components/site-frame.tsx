import type { ReactNode } from "react";

const navigation = [
  { href: "/", label: "HOME" },
  { href: "/services", label: "SERVICES" },
  { href: "/products", label: "PRODUCTS" },
  { href: "/work", label: "WORK" },
  { href: "/references", label: "REFERENCES" },
  { href: "/about", label: "ABOUT" },
  { href: "/contact", label: "CONTACT" },
];

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a href="/" className="wordmark" aria-label="Andre.llms home">
          Andre<span>.llms</span>
        </a>
        <span className="header-note">INDEPENDENT DIGITAL STUDIO</span>
        <nav className="header-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a href={item.href} key={item.href}>{item.label}</a>
          ))}
        </nav>
      </header>
      {children}
      <footer className="site-footer">
        <a href="/" className="wordmark">Andre<span>.llms</span></a>
        <span>INDEPENDENT DIGITAL STUDIO · 2026</span>
        <nav aria-label="Footer navigation">
          <a href="/services">SERVICES</a>
          <a href="/products">PRODUCTS</a>
          <a href="/work">WORK</a>
          <a href="/contact">ENQUIRIES</a>
        </nav>
        <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>BACK TO TOP ↑</a>
      </footer>
    </>
  );
}
