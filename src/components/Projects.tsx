import { profile, projects } from "../data";
import Mock from "./Mocks";
import "./projects.css";

/*
  Bento layout.
  Top: two light tiles on the left (title, then intro + actions), one tall dark
  tile on the right with the featured project, its mock and its numbers. A round
  badge with spinning text sits where the three tiles meet.
  Below: the other six projects as quiet tiles: number, label, title, one line
  and up to three tags. Then a full-width call-to-action band.
*/

const featured = projects[0];
// Live apps get their own row; the rest sit below in a tighter grid
const live = projects.slice(1).filter((p) => p.link);
const rest = projects.slice(1).filter((p) => !p.link);

const featuredStats = [
  { value: "700–900", label: "Records" },
  { value: "95%", label: "Read correctly" },
  { value: "1 day", label: "Instead of 3 weeks" },
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Badge() {
  const text = "Bookkeeping · Audit · Automation · IFRS · ";
  return (
    <div className="bento-badge" aria-hidden="true">
      <svg className="badge-ring" viewBox="0 0 200 200">
        <defs>
          <path id="badge-circle" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
        </defs>
        <text>
          <textPath href="#badge-circle" textLength="452">
            {text}
          </textPath>
        </text>
      </svg>
      <svg className="badge-star" viewBox="0 0 48 48">
        <path d="M24 2C25.6 16 32 22.4 46 24 32 25.6 25.6 32 24 46 22.4 32 16 25.6 2 24 16 22.4 22.4 16 24 2Z" fill="currentColor" />
      </svg>
    </div>
  );
}

function Tile({ p, tone }: { p: (typeof projects)[number]; tone: "light" | "dark" }) {
  const Tag = p.link ? "a" : "article";
  const linkProps = p.link
    ? { href: p.link.href, target: "_blank", rel: "noreferrer", "aria-label": `${p.link.label} (opens in a new tab)` }
    : {};
  return (
    <Tag className={`tile tile-${tone} grid-tile${p.link ? " is-link" : ""}`} {...linkProps}>
      <div className="feature-head">
        <span className="mono tile-no">{p.no}</span>
        <span className="tile-kind">
          {p.link && <span className="live-dot" aria-hidden="true" />}
          {p.label}
        </span>
      </div>
      <h3>{p.title}</h3>
      <p className="grid-sum">{p.short}</p>
      {p.link ? (
        <span className="tile-url mono">{p.link.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
      ) : (
        <div className="tags">
          {p.tags.slice(0, 3).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      )}
      {p.link && (
        <span className="tile-go" aria-hidden="true">
          <Arrow />
        </span>
      )}
    </Tag>
  );
}

export default function Projects() {
  return (
    <section className="projects" id="projects" aria-labelledby="proj-title">
      <div className="wrap">
        <div className="bento">
          <div className="tile tile-light bento-title">
            <p className="eyebrow">Projects</p>
            <h2 id="proj-title">Tools I built for finance work</h2>
          </div>

          <div className="tile tile-light bento-intro">
            <p>Each one started with a real task. I build the tool, then check its output by hand.</p>
            <div className="bento-actions">
              <a className="pill pill-dark" href={`mailto:${profile.email}?subject=A%20project%20idea`}>
                Email me an idea
                <span className="pill-arrow">
                  <Arrow />
                </span>
              </a>
              <a className="pill pill-line" href={profile.accamate} target="_blank" rel="noreferrer">
                <span className="pill-dot" />
                Open AccaMate
              </a>
            </div>
          </div>

          <article className="tile tile-dark bento-feature">
            <div className="feature-head">
              <span className="mono tile-no">{featured.no}</span>
              <span className="tile-kind">{featured.label}</span>
            </div>
            <h3>{featured.title}</h3>
            <p className="feature-sum">{featured.short}</p>
            <div className="feature-mock">
              <Mock kind={featured.mock} />
            </div>
            <dl className="feature-stats">
              {featuredStats.map((s) => (
                <div key={s.label}>
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </article>

          <Badge />
        </div>

        <div className="bento-grid grid-live">
          {live.map((p, i) => (
            <Tile key={p.no} p={p} tone={i % 2 === 0 ? "dark" : "light"} />
          ))}
        </div>
        <div className="bento-grid grid-more">
          {rest.map((p, i) => (
            <Tile key={p.no} p={p} tone={i % 2 === 0 ? "light" : "dark"} />
          ))}
        </div>
        <a className="tile grid-cta is-link" href={`mailto:${profile.email}`}>
          <span className="cta-k mono">Next</span>
          <h3>Got a finance task that eats your week?</h3>
          <p>Tell me what it is. I'll work out whether a tool can do most of it.</p>
          <span className="tile-go" aria-hidden="true">
            <Arrow />
          </span>
        </a>
      </div>
    </section>
  );
}
