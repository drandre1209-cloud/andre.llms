import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { WHOP_STORE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/products" },
  title: "Products",
  description: "Explore digital products and resources from Andre LLMS.",
};

export default function ProductsPage() {
  return (
    <main id="main-content" className="page-main">
      <PageIntro eyebrow="THE DIGITAL CATALOGUE" index="02 / PRODUCTS" title={<>Ideas made<br /><em>useful.</em></>} description="A home for practical digital resources, tools and products created under the Andre LLMS name." />
      <section className="page-section product-feature">
        <div className="product-mark" aria-hidden="true">A<span>.L</span></div>
        <div className="product-copy">
          <p className="eyebrow">OFFICIAL STORE</p>
          <h2>Products, in one place.</h2>
          <p>The product catalogue is being prepared. When a product is published, this page will point visitors to its official listing, with clear information about what is included and who it is for.</p>
          {WHOP_STORE_URL ? (
            <a className="primary-link" href={WHOP_STORE_URL} target="_blank" rel="noreferrer">VISIT THE WHOP STORE <span aria-hidden="true">↗</span></a>
          ) : (
            <p className="notice" role="status">The Whop storefront link is awaiting the exact public store URL. No unrelated or generic checkout link is shown.</p>
          )}
        </div>
      </section>
      <section className="page-section product-principles">
        <p className="eyebrow">PRODUCT STANDARD</p>
        <h2>Useful before impressive.</h2>
        <div className="principle-grid">
          <article><h3>Clear purpose</h3><p>Every product should explain the problem it addresses and the audience it is designed to help.</p></article>
          <article><h3>Honest preview</h3><p>Descriptions, screenshots and previews should represent the actual product and its current state.</p></article>
          <article><h3>Defined support</h3><p>Access, delivery, updates, support and refund terms should be visible before a purchase is made.</p></article>
        </div>
      </section>
    </main>
  );
}
