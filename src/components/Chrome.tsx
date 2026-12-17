import { useEffect, useRef, useState } from "react";

/** Opening screen: a tally that counts to 100, then lifts away. */
export function Loader({ ready, onDone }: { ready: boolean; onDone: () => void }) {
  const [n, setN] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 800);
      const cap = ready ? 100 : 90;
      const next = Math.round(Math.min(cap, t * 100));
      setN((v) => Math.max(v, next));
      // Stop once it reaches its cap; a new `ready` restarts it
      if (next < cap) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready]);
  useEffect(() => {
    if (n >= 100 && !done.current) {
      done.current = true;
      const id = setTimeout(onDone, 150);
      return () => clearTimeout(id);
    }
  }, [n, onDone]);
  return (
    <div className={`loader ${n >= 100 ? "is-done" : ""}`} role="status" aria-label="Loading">
      <div className="loader-in">
        <span className="loader-label">Reconciling</span>
        <span className="loader-num mono">{String(n).padStart(3, "0")}</span>
        <span className="loader-line">
          <span style={{ transform: `scaleX(${n / 100})` }} />
        </span>
        <span className="loader-foot mono">Dr = Cr</span>
      </div>
    </div>
  );
}

/** A soft ring that trails the pointer on desktop. */
// Elements whose text gets the lens
const TEXT = "h1, h2, h3, h4, p, li, dt, dd, span, b, em, td, th, label, .eyebrow, .b-eyebrow, .b-label, .tile-kind, .contact-mail";

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current!;
    let x = 0,
      y = 0,
      cx = 0,
      cy = 0,
      raf = 0;
    const move = (e: PointerEvent) => {
      // Only a real mouse gets the ring; touch and pen hide it
      if (e.pointerType !== "mouse") {
        el.style.opacity = "0";
        return;
      }
      if (el.style.opacity !== "1") {
        cx = e.clientX;
        cy = e.clientY;
        el.style.opacity = "1";
      }
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement;
      const link = !!t.closest("a, button");
      el.classList.toggle("is-link", link);
      // Text lens: over readable text (not links, not the portrait), the ring
      // fills and inverts the letters under it. Fixed size.
      let text: Element | null = !link && !t.closest(".hero-portrait, .tl-viewport") ? t.closest(TEXT) : null;
      // Skip decorative empty elements (dots, bars, pins) and use the nearest one with real text
      while (text && !text.textContent?.trim()) text = text.parentElement?.closest(TEXT) ?? null;
      if (text !== lensFor) {
        lensFor = text;
        el.classList.toggle("is-text", !!text);
      }
    };
    let lensFor: Element | null = null;
    // Hide the ring when the mouse leaves the window, so it never sits stuck at an edge
    document.documentElement.addEventListener("mouseleave", () => (el.style.opacity = "0"));
    const down = () => el.classList.add("is-down");
    const up = () => el.classList.remove("is-down");
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    // Runs only while the ring is catching up; sleeps when settled
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const wake = (e: PointerEvent) => {
      move(e);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", wake, { passive: true });
    return () => {
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ref} className="cursor" aria-hidden="true" />;
}
