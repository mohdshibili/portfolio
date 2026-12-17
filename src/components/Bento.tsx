import { useEffect, useRef, useState } from "react";
import {
  acca,
  awards,
  certifications,
  education,
  languages,
  openTo,
  papers,
  professionalSkills,
  profile,
  simulations,
  skillGroups,
} from "../data";
import "./bento.css";

/** Adds `is-in` once the element scrolls into view, so bars and fills grow once. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ About */

const aboutStats = [
  { value: "9", label: "ACCA papers passed", tone: "dark" },
  { value: "74", label: "Top mark, AFM", tone: "light" },
  { value: "8+", label: "GCC clients on the books", tone: "light" },
  { value: "3", label: "Big-firm job simulations", tone: "dark" },
];

export function About() {
  return (
    <section className="bsec about-b" id="about" aria-labelledby="about-title">
      <div className="wrap b-grid about-grid">
        <div className="btile btile-light about-main">
          <p className="b-eyebrow">About</p>
          <h2 id="about-title" className="b-title">
            An ACCA student who builds tools for accountants.
          </h2>
          <div className="about-copy">
            <p>
              Nine ACCA papers passed, including SBR and AFM at Strategic Professional level. All 24 B.Com
              courses at IGNOU complete.
            </p>
            <p>
              My background in web development and GPU computing goes into automating the dull parts of
              audit and bookkeeping. I keep the human review.
            </p>
          </div>
          <div className="about-open">
            <span className="b-label">Open to</span>
            <ul className="chips chips-dark">
              {openTo.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="btile btile-dark about-now">
          <div className="now-head">
            <span className="now-dot" aria-hidden="true" />
            <span className="b-label">Right now</span>
          </div>
          <h3>Accounting and Audit Intern</h3>
          <p className="now-org">Odify Corporate Advisory · since Oct 2026</p>
          <p className="now-text">Bookkeeping in Tally and Excel, and audit support, for GCC-based clients.</p>
        </div>

        <dl className="about-stats">
          {aboutStats.map((s) => (
            <div key={s.label} className={`btile btile-${s.tone} stat`}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Results */

const levels = ["Strategic Professional", "Applied Skills", "Applied Knowledge"] as const;
const average = Math.round(papers.reduce((s, p) => s + p.mark, 0) / papers.length);

export function Results() {
  const [chartRef, inView] = useInView<HTMLDivElement>();
  let row = 0;
  return (
    <section className="bsec results-b" id="results" aria-labelledby="results-title">
      <div className="wrap b-grid results-grid-b">
        <div className="btile btile-light results-main">
          <p className="b-eyebrow">ACCA · 2018 syllabus</p>
          <h2 id="results-title" className="b-title">
            Nine papers, every mark.
          </h2>
          <dl className="facts">
            <div>
              <dt>Registered</dt>
              <dd>{acca.registered}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>Active, in good standing</dd>
            </div>
            <div>
              <dt>UK ENIC</dt>
              <dd>Comparable to a UK taught master's</dd>
            </div>
            <div>
              <dt>Average mark</dt>
              <dd>{average}</dd>
            </div>
          </dl>
        </div>

        <div className="btile btile-dark results-chart" ref={chartRef}>
          <div className="chart-head">
            <span className="b-label">Marks out of 100</span>
          </div>
          <div className={`chart${inView ? " is-in" : ""}`}>
            <span className="pass-line" aria-hidden="true" />
            {levels.map((lv) => (
              <div key={lv} className="chart-group">
                <p className="chart-level" data-level={lv}>
                  {lv}
                </p>
                <ul>
                  {papers
                    .filter((p) => p.level === lv)
                    .sort((a, b) => b.mark - a.mark)
                    .map((p) => {
                      const i = row++;
                      return (
                        <li key={p.code} data-level={lv} style={{ ["--m" as string]: p.mark / 100, ["--i" as string]: i }}>
                          <span className="bar-code mono">{p.code}</span>
                          <span className="bar-name">{p.name}</span>
                          <span className="bar-track">
                            <span className="bar-fill" />
                          </span>
                          <span className="bar-mark mono">{p.mark}</span>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="btile btile-dark results-edu">
          <span className="b-label">Degree</span>
          <h3>{education.degree}</h3>
          <p className="edu-school">{education.school}</p>
          <div className="edu-meter" aria-label="24 of 24 courses completed">
            {Array.from({ length: 24 }, (_, i) => (
              <span key={i} style={{ ["--i" as string]: i }} />
            ))}
          </div>
          <p className="edu-note">24 of 24 courses complete.</p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Skills */

const skillTiles = [
  { title: skillGroups[0].title, items: skillGroups[0].items, tone: "light", cls: "sk-a" },
  { title: skillGroups[2].title, items: skillGroups[2].items, tone: "dark", cls: "sk-b" },
  { title: skillGroups[1].title, items: skillGroups[1].items, tone: "dark", cls: "sk-c" },
  { title: "Working with people", items: professionalSkills, tone: "light", cls: "sk-d" },
];

export function Skills() {
  return (
    <section className="bsec skills-b" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="b-head">
          <p className="b-eyebrow on-dark">Skills</p>
          <h2 id="skills-title" className="b-title on-dark">
            The working toolkit.
          </h2>
        </div>
        <div className="b-grid skills-grid-b">
          {skillTiles.map((g, i) => (
            <div key={g.title} className={`btile btile-${g.tone} skill-tile ${g.cls}`}>
              <div className="skill-head">
                <span className="mono skill-no">0{i + 1}</span>
                <h3>{g.title}</h3>
                <span className="skill-count mono">{g.items.length}</span>
              </div>
              <ul className={`chips ${g.tone === "light" ? "chips-dark" : "chips-light"}`}>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Credentials */

/** A certificate preview that opens the original file in a new tab. */
function CertCard({ href, thumb, org, title, date }: { href: string; thumb: string; org: string; title: string; date: string }) {
  const kind = href.endsWith(".pdf") ? "PDF" : "Image";
  return (
    <a className="cert-card" href={href} target="_blank" rel="noreferrer" aria-label={`${org}, ${title} certificate (${kind}, opens in a new tab)`}>
      <span className="cert-thumb">
        <img src={thumb} alt="" loading="lazy" decoding="async" width="560" height="396" />
        <span className="cert-open" aria-hidden="true">
          <Arrow />
        </span>
      </span>
      <span className="cert-meta">
        <span className="cert-org">{org}</span>
        <span className="cert-title">{title}</span>
        <span className="cert-date mono">{date}</span>
      </span>
    </a>
  );
}

export function Credentials() {
  const [langRef, inView] = useInView<HTMLDivElement>();
  return (
    <section className="bsec cred-b" id="credentials" aria-labelledby="cred-title">
      <div className="wrap">
        <div className="b-head">
          <p className="b-eyebrow on-dark">Credentials</p>
          <h2 id="cred-title" className="b-title on-dark">
            Simulations, certificates and awards.
          </h2>
        </div>
        <div className="b-grid cred-grid-b">
          <div className="btile btile-dark cred-sims">
            <div className="tile-top">
              <span className="b-label">Job simulations</span>
              <span className="b-note">Forage virtual experience programmes</span>
            </div>
            <ul className="cert-cards cols-3">
              {simulations.map((s) => (
                <li key={s.org}>
                  <CertCard href={s.cert.href} thumb={s.cert.thumb} org={s.org} title={s.title} date={s.date} />
                </li>
              ))}
            </ul>
          </div>

          <div className="btile btile-light cred-certs">
            <div className="tile-top">
              <span className="b-label">Certifications</span>
            </div>
            <ul className="cert-cards cols-4">
              {certifications.map((c) => (
                <li key={c.title}>
                  <CertCard href={c.cert.href} thumb={c.cert.thumb} org={c.org} title={c.title} date={c.date} />
                </li>
              ))}
            </ul>
          </div>
          <div className="btile btile-light cred-awards">
            <span className="b-label">Awards</span>
            <ul className="award-list">
              {awards.map((a) => (
                <li key={a.title}>
                  <span className="award-mark" aria-hidden="true">
                    <svg viewBox="0 0 48 48">
                      <path d="M24 2C25.6 16 32 22.4 46 24 32 25.6 25.6 32 24 46 22.4 32 16 25.6 2 24 16 22.4 22.4 16 24 2Z" fill="currentColor" />
                    </svg>
                  </span>
                  <div>
                    <h3>{a.title}</h3>
                    <p>{a.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={`btile btile-dark cred-langs${inView ? " is-in" : ""}`} ref={langRef}>
            <span className="b-label">Languages</span>
            <ul className="lang-list">
              {languages.map((l, i) => (
                <li key={l.name} style={{ ["--p" as string]: l.pct / 100, ["--i" as string]: i }}>
                  <div className="lang-row">
                    <h3>{l.name}</h3>
                    <span>{l.level}</span>
                  </div>
                  <span className="lang-track">
                    <span className="lang-fill" />
                  </span>
                </li>
              ))}
            </ul>
            <a className="pill pill-light" href={profile.linkedin} target="_blank" rel="noreferrer">
              See LinkedIn
              <span className="pill-arrow-dark">
                <Arrow />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
