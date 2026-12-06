import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  description,
  index,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  index: string;
}) {
  return (
    <section className="page-intro" aria-labelledby="page-title">
      <div className="page-intro-top">
        <p className="eyebrow">{eyebrow}</p>
        <span className="section-index">{index}</span>
      </div>
      <h1 id="page-title">{title}</h1>
      <p className="page-lede">{description}</p>
    </section>
  );
}
