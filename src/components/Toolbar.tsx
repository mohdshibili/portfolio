import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile } from "../data";
import "./toolbar.css";

/*
  Floating pill toolbar.
  - Desktop: links with a highlight that slides to the section in view,
    an Email button, and a thin scroll-progress line along the bottom.
  - Always visible (sticky at the top).
  - Phones: the current section's name plus a menu button that opens a
    full-screen sheet with numbered links and contact links.
*/

const links = [
  { id: "about", label: "About" },
  { id: "results", label: "ACCA" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
// Sections without their own link light up the nearest one
const alias: Record<string, string> = { credentials: "skills", top: "" };

export default function Toolbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [atTop, setAtTop] = useState(true);
  const listRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const progRef = useRef<HTMLSpanElement>(null);

  // Section in view
  useEffect(() => {
    const ids = ["top", ...links.map((l) => l.id), "credentials"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.id;
          setActive(id in alias ? alias[id] : id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Progress line and top state (one rAF per scroll burst)
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progRef.current) progRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      setAtTop(y < 24);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Slide the highlight under the active link
  useLayoutEffect(() => {
    const ul = listRef.current, pill = pillRef.current;
    if (!ul || !pill) return;
    const place = () => {
      const a = ul.querySelector<HTMLAnchorElement>(`a[data-id="${active}"]`);
      if (!a) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.width = `${a.offsetWidth}px`;
      pill.style.transform = `translateX(${a.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // Menu: lock page scroll, close on Escape
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = links.find((l) => l.id === active)?.label ?? "Home";

  return (
    <header className={`tb${atTop ? " is-top" : ""}${open ? " is-open" : ""}`}>
      <div className="tb-bar">
        <a className="tb-home" href="#top" aria-label="Back to top" onClick={() => setOpen(false)}>
          <span className="tb-dot" aria-hidden="true" />
          <span className="tb-current">{current}</span>
        </a>

        <nav aria-label="Main" className="tb-nav">
          <ul ref={listRef} className="tb-links">
            <span ref={pillRef} className="tb-pill" aria-hidden="true" />
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  data-id={l.id}
                  className={active === l.id ? "is-active" : ""}
                  aria-current={active === l.id ? "true" : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="tb-cta" href={`mailto:${profile.email}`}>
          Email me
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>

        <button
          type="button"
          className="tb-menu"
          aria-expanded={open}
          aria-controls="tb-sheet"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>

        <span className="tb-progress" aria-hidden="true">
          <span ref={progRef} />
        </span>
      </div>

      <div id="tb-sheet" className="tb-sheet" aria-hidden={!open} {...(!open ? { inert: "" } : {})}>
        <ol className="tb-sheet-links">
          {links.map((l, i) => (
            <li key={l.id} style={{ ["--i" as string]: i }}>
              <a href={`#${l.id}`} onClick={() => setOpen(false)} className={active === l.id ? "is-active" : ""}>
                <span className="mono">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ol>
        <div className="tb-sheet-foot">
          <a className="tb-sheet-mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </header>
  );
}
