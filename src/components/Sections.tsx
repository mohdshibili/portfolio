import Timeline from "./Timeline";
import AsciiPortrait from "./AsciiPortrait";
import { profile } from "../data";

const arrowUpRight = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const arrowDown = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 5v14M6 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const heroFacts = [
  { k: "ACCA", v: "9 papers passed" },
  { k: "Top marks", v: "AFM 74 · SBR 68" },
  { k: "Based in", v: "Malappuram, Kerala" },
];

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-status" data-enter>
            <span className="hero-status-dot" aria-hidden="true" />
            <span>
              Accounting and Audit Intern at <b>Odify</b>
            </span>
          </p>
          <h1 id="hero-title" className="hero-title" data-enter>
            <span className="line">Mohammed</span>
            <span className="line">
              Shibily <em>M</em>
            </span>
          </h1>
          <p className="hero-lede" data-enter>
            ACCA Strategic Professional. I build AI tools that take the repetitive work out of audit and
            bookkeeping, and I check every number by hand.
          </p>
          <div className="hero-actions" data-enter>
            <a className="hbtn hbtn-solid" href={`mailto:${profile.email}`}>
              Email me
              <span className="hbtn-ico">{arrowUpRight}</span>
            </a>
            <a className="hbtn hbtn-line" href="#projects">
              See the projects
              <span className="hbtn-ico">{arrowDown}</span>
            </a>
          </div>
          <dl className="hero-facts" data-enter>
            {heroFacts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <AsciiPortrait />
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="experience" id="experience" aria-labelledby="exp-title">
      <div className="wrap exp-head">
        <div>
          <p className="eyebrow">Experience</p>
          <h2 id="exp-title">
            Books, audits <em>and people</em>
          </h2>
        </div>
        <p className="exp-sub">From leading a Scouts team to keeping the books for GCC clients, in order.</p>
      </div>
      <Timeline />
    </section>
  );
}
export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-main">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="contact-title">
            Let's talk audit, <em>reporting or automation</em>
          </h2>
          <a className="contact-mail" href={`mailto:${profile.email}`}>
            <span>{profile.email}</span>
            <span className="contact-go" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
        <ul className="contact-list">
          <li>
            <span className="muted small">Phone</span>
            <a href={profile.phoneHref}>{profile.phone}</a>
          </li>
          <li>
            <span className="muted small">LinkedIn</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              in/mohdshibilym
            </a>
          </li>
          <li>
            <span className="muted small">Study platform</span>
            <a href={profile.accamate} target="_blank" rel="noreferrer">
              accamate.pages.dev
            </a>
          </li>
          <li>
            <span className="muted small">Based in</span>
            <span>Malappuram, Kerala</span>
          </li>
        </ul>
      </div>
      <footer className="wrap footer">
        <span className="footer-copy">© {new Date().getFullYear()} Mohammed Shibily M</span>
        <a className="footer-top" href="#top">
          <span className="footer-top-label">Back to top</span>
          <span className="footer-top-go" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </footer>
    </section>
  );
}