import type { ReactNode } from "react";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/lib/site";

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
      <Link className="skip-link" href="#main-content">Skip to content</Link>
      <header className="site-header">
        <Link href="/" className="wordmark" aria-label="Andre.llms home">
          Andre<span>.llms</span>
        </Link>
        <span className="header-note">INDEPENDENT DIGITAL STUDIO</span>
        <nav className="header-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </nav>
      </header>
      {children}
      <footer className="site-footer">
        <Link href="/" className="wordmark">Andre<span>.llms</span></Link>
        <span>INDEPENDENT DIGITAL STUDIO · 2026</span>
        <nav aria-label="Footer navigation">
          <Link href="/services">SERVICES</Link>
          <Link href="/products">PRODUCTS</Link>
          <Link href="/work">WORK</Link>
          <Link href="/references">REFERENCES</Link>
          <Link href="/contact">ENQUIRIES</Link>
        </nav>
        <nav className="social-nav" aria-label="Andre LLMS social links">
          {SOCIAL_LINKS.map((social) => (
            <a href={social.href} key={social.label} target="_blank" rel="noreferrer">{social.label} ↗</a>
          ))}
        </nav>
        <Link href="/#top">BACK TO TOP ↑</Link>
      </footer>
    </>
  );
}
