import type { ReactNode } from "react";
import Link from "next/link";
import { SOCIAL_LINKS, WHOP_STORE_URL } from "@/lib/site";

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
        <nav className="footer-socials" aria-label="Social profiles and store">
          {SOCIAL_LINKS.map((item) => (
            <a href={item.href} key={item.label} target="_blank" rel="noopener noreferrer">{item.label.toUpperCase()}</a>
          ))}
          <a href={WHOP_STORE_URL} target="_blank" rel="noopener noreferrer">WHOP STORE</a>
        </nav>
        <Link href="/#top">BACK TO TOP ↑</Link>
      </footer>
    </>
  );
}
