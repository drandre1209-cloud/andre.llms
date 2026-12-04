const projects = [
  {
    number: "01",
    type: "DIGITAL EXPERIENCE",
    name: "Automotive Atelier",
    description:
      "A refined digital showroom concept for premium automotive detailing businesses, exploring presentation, service discovery and enquiry flow.",
    category: "Website / Experience",
  },
  {
    number: "02",
    type: "INTELLIGENT SYSTEMS",
    name: "Enquiry Intelligence",
    description:
      "An AI-assisted enquiry management concept designed to organise incoming leads, prioritise follow-ups and keep conversations moving.",
    category: "AI / Workflow",
  },
  {
    number: "03",
    type: "BUSINESS INFRASTRUCTURE",
    name: "Booking Architecture",
    description:
      "A connected booking and customer-management concept for service businesses, bringing scheduling and customer information into a clearer flow.",
    category: "Booking / Systems",
  },
];

const services = [
  {
    number: "01",
    name: "Website & landing-page improvement",
    detail:
      "Improve the clarity, structure, usability and presentation of an existing website or focused landing page.",
    outcome: "A clearer digital experience built around the next action you want visitors to take.",
  },
  {
    number: "02",
    name: "Workflow automation pilot",
    detail:
      "Map one repeatable business task, connect the relevant tools and test a small automation against agreed requirements.",
    outcome: "A documented workflow with a defined scope, test cases and handover.",
  },
  {
    number: "03",
    name: "Agency delivery support",
    detail:
      "Practical design and development support for agencies that need an additional delivery partner on a clearly scoped task.",
    outcome: "An agreed deliverable, communication rhythm and handover boundary.",
  },
];

const capabilities = [
  {
    number: "I",
    name: "Digital experiences",
    detail: "Websites, landing pages, interfaces and digital presentation.",
  },
  {
    number: "II",
    name: "AI & intelligent systems",
    detail: "Practical AI-assisted tools designed around defined business needs.",
  },
  {
    number: "III",
    name: "Business automation",
    detail: "Repeatable processes, integrations and workflow improvements.",
  },
  {
    number: "IV",
    name: "Software & digital products",
    detail: "Purpose-built applications and product concepts.",
  },
  {
    number: "V",
    name: "Digital performance",
    detail: "Usability, content structure and measurable experience improvements.",
  },
  {
    number: "VI",
    name: "Infrastructure & integration",
    detail: "Connected platforms, data flows and dependable foundations.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    detail:
      "We clarify the business problem, intended users, existing tools and the result that would make the work worthwhile.",
  },
  {
    number: "02",
    title: "Define",
    detail:
      "Before work begins, we agree the deliverables, required inputs, timeline, exclusions and acceptance criteria.",
  },
  {
    number: "03",
    title: "Build & review",
    detail:
      "The solution is developed in stages, with review points so questions and changes are addressed deliberately.",
  },
  {
    number: "04",
    title: "Handover",
    detail:
      "You receive the agreed deliverables, a practical walkthrough and a clear note of any support boundary.",
  },
];

export default function Home() {
  const studioSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Andre.llms",
    url: "https://andre-llms.vercel.app",
    description:
      "Andre LLMS helps businesses improve digital experiences, connect software systems and automate repeatable work through practical digital solutions.",
  };

  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a href="#entrance" className="wordmark" aria-label="Andre.llms home">
          Andre<span>.llms</span>
        </a>
        <span className="header-note">INDEPENDENT DIGITAL STUDIO</span>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#services">SERVICES</a>
          <a href="#process">PROCESS</a>
          <a href="#contact" className="header-link">
            ENQUIRIES <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="entrance" id="entrance" aria-labelledby="hero-title">
        <div className="entrance-meta">
          <span>EST. 2026</span>
          <span>INDEPENDENT BY DESIGN</span>
        </div>

        <div className="entrance-content" id="main-content">
          <p className="eyebrow">INTELLIGENT DIGITAL SOLUTIONS & BUSINESS SYSTEMS</p>
          <h1 id="hero-title">
            Intelligence,
            <br />
            given <em>form.</em>
          </h1>
          <p className="entrance-description">
            Andre LLMS helps businesses improve websites, connect software and
            automate repeatable work through practical digital solutions.
          </p>
          <div className="hero-actions">
            <a href="#services" className="primary-link">
              EXPLORE SERVICES <span aria-hidden="true">↗</span>
            </a>
            <a href="#exhibition" className="discover-link">
              <span className="discover-icon" aria-hidden="true">↓</span>
              VIEW SELECTED STUDIES
            </a>
          </div>
        </div>

        <div className="entrance-bottom">
          <span>DESIGN × TECHNOLOGY × INTELLIGENCE</span>
          <span>01 — 06</span>
        </div>
      </section>

      <section className="introduction section-pad" aria-labelledby="intro-title">
        <p className="eyebrow">THE STUDIO / 00</p>
        <div className="intro-grid">
          <h2 id="intro-title">
            Not simply digital.
            <br />
            <em>Deliberately engineered.</em>
          </h2>
          <div className="intro-copy">
            <p>
              Andre.llms is an independent digital studio focused on useful
              improvements at the intersection of design, software and AI.
            </p>
            <p>
              The work starts with a real business need. We define a manageable
              scope, build with care and make the result understandable to the
              people who will use it.
            </p>
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services" aria-labelledby="services-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WAYS TO WORK TOGETHER / 01</p>
            <h2 id="services-title">Practical work.<br /><em>Clearly defined.</em></h2>
          </div>
          <span className="section-index">INITIAL SERVICE OFFERS</span>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service" key={service.number}>
              <span className="service-number">{service.number}</span>
              <div className="service-main">
                <h3>{service.name}</h3>
                <p>{service.detail}</p>
              </div>
              <div className="service-outcome">
                <span className="eyebrow">INTENDED DELIVERABLE</span>
                <p>{service.outcome}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="scope-note">
          Every engagement is scoped before work begins. Deliverables, timing,
          client inputs, exclusions and review criteria are agreed in writing.
          No guaranteed revenue or performance claims.
        </p>
      </section>

      <section className="exhibition section-pad" id="exhibition" aria-labelledby="exhibition-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE EXHIBITION / 02</p>
            <h2 id="exhibition-title">Selected <em>studies.</em></h2>
          </div>
          <span className="section-index">THREE CONCEPTUAL WORKS</span>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.number}>
              <div className="project-art" aria-hidden="true">
                <span className="art-index">{project.number}</span>
                <span className="art-symbol">
                  {project.number === "01"
                    ? "A"
                    : project.number === "02"
                      ? "∿"
                      : "⌘"}
                </span>
                <span className="art-caption">ANDRE.LLMS / STUDY</span>
              </div>
              <div className="project-info">
                <p className="eyebrow">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-footer">
                  <span>{project.category}</span>
                  <span>CONCEPT PROJECT</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="concept-note">
          These are original conceptual studies, not commissioned client
          projects. They demonstrate a design direction and possible approach;
          they are not presented as shipped work or measured case studies.
        </p>
      </section>

      <section className="disciplines section-pad" id="disciplines" aria-labelledby="disciplines-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE DISCIPLINES / 03</p>
            <h2 id="disciplines-title">A connected <em>practice.</em></h2>
          </div>
          <span className="section-index">CAPABILITIES</span>
        </div>

        <div className="discipline-list">
          {capabilities.map((item) => (
            <article className="discipline" key={item.number}>
              <span className="discipline-number">{item.number}</span>
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
              <span className="discipline-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="process section-pad" id="process" aria-labelledby="process-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE METHOD / 04</p>
            <h2 id="process-title">From question<br />to <em>working result.</em></h2>
          </div>
          <p className="process-intro">
            A straightforward engagement with clear expectations at each stage.
          </p>
        </div>
        <div className="process-list">
          {process.map((step) => (
            <article className="process-step" key={step.number}>
              <span className="process-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="atelier section-pad" id="atelier">
        <p className="eyebrow">THE ATELIER / 05</p>
        <div className="atelier-content">
          <h2>
            Thoughtful by nature.
            <br />
            <em>Technical by instinct.</em>
          </h2>
          <p>
            Good technology should feel intuitive. Good design should have a
            reason to exist. The aim is not to add complexity, but to make a
            useful task clearer, easier to manage or more dependable.
          </p>
        </div>
        <div className="atelier-stamp" aria-hidden="true">A.L / 26</div>
      </section>

      <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
        <p className="eyebrow">PROJECT ENQUIRIES / 06</p>
        <h2 id="contact-title">
          Have something
          <br />
          <em>in mind?</em>
        </h2>
        <p className="contact-copy">
          A useful first conversation begins with the problem you want to solve,
          the people it affects and what a successful result would look like.
        </p>
        <div className="contact-status" role="status">
          <span className="status-mark" aria-hidden="true" />
          DIRECT ENQUIRY CHANNEL IS BEING CONFIGURED
        </div>
        <p className="contact-note">
          No enquiry form or message collection is active on this website yet.
        </p>
      </section>

      <footer className="site-footer">
        <a href="#entrance" className="wordmark">
          Andre<span>.llms</span>
        </a>
        <span>INDEPENDENT DIGITAL STUDIO · 2026</span>
        <a href="#entrance">BACK TO ENTRANCE ↑</a>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(studioSchema) }}
      />
    </main>
  );
}
