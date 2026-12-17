import { useEffect, useRef, useState } from "react";
import { timeline } from "../data";
import "./timeline.css";

/*
  Horizontal timeline that drifts right to left on its own.
  - The track is rendered twice side by side; when the first copy has moved
    fully out, the position wraps, so the loop never shows a seam.
  - Speed is eased: hovering slows it to a stop, leaving lets it pick up again.
  - Drag (mouse or touch) to scrub; letting go keeps a little momentum.
  - Pause button for anyone who wants it still.
*/

const SPEED = 34; // px per second

const lastEvent = timeline.map((t) => t.type).lastIndexOf("event");

function Track({ copy }: { copy: number }) {
  let n = 0;
  return (
    <ol className="tl-track" aria-hidden={copy > 0 || undefined}>
      {timeline.map((item, i) => {
        if (item.type === "year") {
          return (
            <li key={`${copy}-y-${i}`} className="tl-year">
              <span className="mono">{item.label}</span>
            </li>
          );
        }
        const k = n++;
        return (
          <li
            key={`${copy}-e-${i}`}
            className={`tl-item ${k % 2 ? "is-low" : "is-high"} kind-${item.kind}${i === lastEvent ? " is-now" : ""}`}
          >
            <span className="tl-pin" />
            <article className="tl-card">
              <p className="tl-when">{item.when}</p>
              <h3>{item.title}</h3>
              <p className="tl-text">{item.text}</p>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
export default function Timeline() {
  const viewport = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  useEffect(() => {
    const vp = viewport.current!;
    const el = rail.current!;
    let x = 0;
    let v = SPEED; // current speed, eased toward the target
    let hover = false;
    let drag: { id: number; startX: number; startPos: number; lastX: number; lastT: number; vel: number } | null = null;
    let fling = 0;
    let half = 0;
    let raf = 0;
    let last = performance.now();
    let lastX = NaN;
    let visible = true;

    const measure = () => {
      const first = el.firstElementChild as HTMLElement | null;
      half = first ? first.getBoundingClientRect().width : 0;
    };
    const wrap = () => {
      if (half <= 0) return;
      while (x <= -half) x += half;
      while (x > 0) x -= half;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;
      if (!drag) {
        const target = hover || pausedRef.current ? 0 : SPEED;
        v += (target - v) * (1 - Math.exp(-dt * 2.6)); // frame-rate independent ease
        x -= v * dt;
        if (Math.abs(fling) > 1) {
          x += fling * dt;
          fling *= Math.pow(0.04, dt); // momentum fades in about a second
        } else fling = 0;
      }
      wrap();
      // Skip the style write when nothing moved (paused or held)
      if (!(Math.abs(x - lastX) <= 0.01)) {
        el.style.transform = `translate3d(${x}px,0,0)`;
        lastX = x;
      }
    };

    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("button")) return;
      drag = { id: e.pointerId, startX: e.clientX, startPos: x, lastX: e.clientX, lastT: performance.now(), vel: 0 };
      fling = 0;
      vp.setPointerCapture(e.pointerId);
      vp.classList.add("is-dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const now = performance.now();
      const dx = e.clientX - drag.lastX;
      const dtm = Math.max(1, now - drag.lastT);
      drag.vel = drag.vel * 0.7 + (dx / dtm) * 1000 * 0.3;
      drag.lastX = e.clientX;
      drag.lastT = now;
      x = drag.startPos + (e.clientX - drag.startX);
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      fling = Math.max(-2400, Math.min(2400, drag.vel));
      drag = null;
      vp.classList.remove("is-dragging");
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hover = true;
    };
    const onLeave = () => {
      hover = false;
    };

    vp.addEventListener("pointerdown", onDown);
    vp.addEventListener("pointermove", onMove);
    vp.addEventListener("pointerup", onUp);
    vp.addEventListener("pointercancel", onUp);
    vp.addEventListener("pointerenter", onEnter);
    vp.addEventListener("pointerleave", onLeave);

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      last = performance.now();
    });
    io.observe(vp);
    measure();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      vp.removeEventListener("pointerdown", onDown);
      vp.removeEventListener("pointermove", onMove);
      vp.removeEventListener("pointerup", onUp);
      vp.removeEventListener("pointercancel", onUp);
      vp.removeEventListener("pointerenter", onEnter);
      vp.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="tl">
      <div className="tl-viewport" ref={viewport}>
        <div className="tl-line" aria-hidden="true" />
        <div className="tl-rail" ref={rail}>
          <Track copy={0} />
          <Track copy={1} />
        </div>
      </div>
      <div className="wrap tl-controls">
        <span className="tl-hint">
          Drag to look back<span className="tl-hint-hover">. Hover to hold</span>.
        </span>
        <button
          type="button"
          className="tl-pause"
          aria-pressed={paused}
          aria-label={paused ? "Play timeline" : "Pause timeline"}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5.5v13l10-6.5-10-6.5Z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor" />
            </svg>
          )}
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
