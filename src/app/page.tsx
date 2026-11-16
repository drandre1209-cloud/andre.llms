const projects = [
  {
    number: "01",
    type: "DIGITAL EXPERIENCE",
    name: "Automotive Atelier",
    description:
      "A refined digital showroom concept for premium automotive detailing businesses.",
    category: "Web / Experience",
  },
  {
    number: "02",
    type: "INTELLIGENT SYSTEMS",
    name: "Enquiry Intelligence",
    description:
      "An AI-assisted enquiry management concept designed to organise leads and follow-ups.",
    category: "AI / Automation",
  },
  {
    number: "03",
    type: "BUSINESS INFRASTRUCTURE",
    name: "Booking Architecture",
    description:
      "A connected booking and customer management experience for service businesses.",
    category: "Software / Systems",
  },
];

const disciplines = [
  {
    number: "I",
    name: "Digital experiences",
    detail: "Websites, interfaces and digital identities engineered with intention.",
  },
  {
    number: "II",
    name: "Intelligent systems",
    detail: "AI-assisted workflows, automation and connected business operations.",
  },
  {
    number: "III",
    name: "Software architecture",
    detail: "Purpose-built applications and systems designed around real problems.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#entrance" className="wordmark">
          Andre<span>.llms</span>
        </a>
        <span className="header-note">INDEPENDENT DIGITAL STUDIO</span>
        <a href="#contact" className="header-link">
          COMMISSIONS <span>↗</span>
        </a>
      </header>

      <section className="entrance" id="entrance">
        <div className="entrance-meta">
          <span>EST. 2026</span>
          <span>INDEPENDENT BY DESIGN</span>
        </div>

        <div className="entrance-content">
          <p className="eyebrow">A STUDIO FOR WHAT COMES NEXT</p>
          <h1>
            Intelligence,
            <br />
            given <em>form.</em>
          </h1>
          <p className="entrance-description">
            We design digital experiences and engineer intelligent systems
            for businesses moving forward.
          </p>
          <a href="#exhibition" className="discover-link">
            <span className="discover-icon">↓</span>
            DISCOVER THE STUDIO
          </a>
        </div>

        <div className="entrance-bottom">
          <span>DESIGN × TECHNOLOGY × INTELLIGENCE</span>
          <span>01 — 05</span>
        </div>
      </section>

      <section className="introduction section-pad">
        <p className="eyebrow">THE STUDIO / 00</p>
        <div className="intro-grid">
          <h2>
            Not simply digital.
            <br />
            <em>Deliberately engineered.</em>
          </h2>
          <div className="intro-copy">
            <p>
              Andre.llms is an independent digital studio exploring the
              intersection of design, software and artificial intelligence.
            </p>
            <p>
              We turn complex ideas into clear experiences and practical
              systems — built with precision, curiosity and purpose.
            </p>
          </div>
        </div>
      </section>

      <section className="exhibition section-pad" id="exhibition">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE EXHIBITION / 01</p>
            <h2>Selected <em>studies.</em></h2>
          </div>
          <span className="section-index">THREE CONCEPTUAL WORKS</span>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.number}>
              <div className="project-art">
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
                  <span>CONCEPT PROJECT ↗</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="concept-note">
          These are original conceptual studies, created to demonstrate
          our design and engineering direction.
        </p>
      </section>

      <section className="disciplines section-pad" id="disciplines">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE DISCIPLINES / 02</p>
            <h2>Three ways to <em>create.</em></h2>
          </div>
        </div>

        <div className="discipline-list">
          {disciplines.map((item) => (
            <article className="discipline" key={item.number}>
              <span className="discipline-number">{item.number}</span>
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
              <span className="discipline-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="atelier section-pad" id="atelier">
        <p className="eyebrow">THE ATELIER / 03</p>
        <div className="atelier-content">
          <h2>
            Thoughtful by nature.
            <br />
            <em>Technical by instinct.</em>
          </h2>
          <p>
            Good technology should feel intuitive. Good design should have
            a reason to exist. Our process brings both together: understand
            the problem, shape the experience, engineer the solution, and
            refine every detail.
          </p>
        </div>
        <div className="atelier-stamp">A.L / 26</div>
      </section>

      <section className="contact section-pad" id="contact">
        <p className="eyebrow">PRIVATE COMMISSIONS / 04</p>
        <h2>
          Have something
          <br />
          <em>in mind?</em>
        </h2>
        <p className="contact-copy">
          Every meaningful project begins with a conversation.
          Tell us what you are imagining.
        </p>
        <a href="mailto:" className="contact-link">
          DISCUSS A PROJECT <span>↗</span>
        </a>
        <span className="contact-note">
          ENQUIRY CHANNEL TO BE CONFIGURED
        </span>
      </section>

      <footer className="site-footer">
        <a href="#entrance" className="wordmark">
          Andre<span>.llms</span>
        </a>
        <span>INDEPENDENT DIGITAL STUDIO · 2026</span>
        <a href="#entrance">BACK TO ENTRANCE ↑</a>
      </footer>
    </main>
  );
}
