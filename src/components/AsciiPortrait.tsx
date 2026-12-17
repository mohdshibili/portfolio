import { useEffect, useRef, useState, type CSSProperties } from "react";
import { profile } from "../data";

/*
  ASCII portrait drawn on a canvas from a background-removed photo
  (profile.portrait, a transparent PNG made by scripts/make-portrait.mjs).

  1. Close crop: the outline is scanned row by row to find the top of the head
     and the neck (where the width narrows before the shoulders jump out),
     then the frame is cropped to head and shoulders.
  2. Each grid cell takes the brightness under it, plus a little edge strength
     so eyes, brows and jaw read clearly, and draws a glyph from RAMP.
     Cells outside the cut-out stay empty: no background.
  3. Hover: a soft lens follows the pointer. Glyphs near it are pushed out on
     springs, brighten and grow, then settle back. Pointer, hover strength and
     every offset are eased per frame, so it stays smooth.
  Glyphs come from a prerendered atlas (drawImage), which is far cheaper than
  fillText for thousands of cells a frame.
*/

const RAMP = " .,:;i1tfLCG08@";
const CELL_H = 1.9; // cell height / width
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Crop = { x: number; y: number; w: number; h: number };

function findCrop(alpha: (x: number, y: number) => boolean, W: number, H: number): Crop {
  const minX = new Int32Array(H).fill(-1), maxX = new Int32Array(H).fill(-1), width = new Int32Array(H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) if (alpha(x, y)) { if (minX[y] < 0) minX[y] = x; maxX[y] = x; }
    if (minX[y] >= 0) width[y] = maxX[y] - minX[y] + 1;
  }
  let y0 = 0;
  while (y0 < H && width[y0] < W * 0.03) y0++;
  if (y0 >= H) return { x: 0, y: 0, w: W, h: H };

  let headMax = 0, headMaxY = y0, neck = -1;
  for (let y = y0; y < H; y++) {
    if (y - y0 > 8 && headMax > 0 && width[y] > headMax * 1.6) {
      let best = headMaxY;
      for (let k = headMaxY; k < y; k++) if (width[k] < width[best]) best = k;
      neck = best;
      break;
    }
    if (width[y] > headMax) { headMax = width[y]; headMaxY = y; }
  }
  const subjectH = H - y0;
  let headH = neck > y0 ? neck - y0 : subjectH * 0.22;
  if (headH < subjectH * 0.08 || headH > subjectH * 0.6) headH = subjectH * 0.22;

  let sx = 0, n = 0;
  for (let y = y0; y < y0 + headH; y++) if (minX[y] >= 0) { sx += (minX[y] + maxX[y]) / 2; n++; }
  const cx = n ? sx / n : W / 2;
  // Close portrait: head plus the top of the shoulders
  const h = headH * 2.05;
  const top = y0 - headH * 0.1;
  // Widen to take in both shoulders in full, centred on the head, with a margin
  // so the lean and the hover parting never push glyphs past the edge
  let left = cx, right = cx;
  for (let y = Math.max(0, Math.floor(top)); y < Math.min(H, top + h); y++) {
    if (minX[y] < 0) continue;
    left = Math.min(left, minX[y]);
    right = Math.max(right, maxX[y]);
  }
  // Centre on the whole figure (head and both shoulders), not just the head,
  // so an asymmetric pose still sits in the middle of the frame
  const mid = (left + right) / 2;
  const half = Math.max((right - left) / 2, h * 0.45) * 1.08;
  return { x: mid - half, y: top, w: half * 2, h };
}

export default function AsciiPortrait() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [aspect, setAspect] = useState(0.86);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let disposed = false, raf = 0, visible = true;

    // Cropped source (RGBA at a working resolution)
    let src: HTMLCanvasElement | null = null;

    let n = 0, cw = 0, ch = 0, dpr = 1, W = 0, H = 0, gw = 0, gh = 0;
    let bx = new Float32Array(0), by = new Float32Array(0), level = new Uint8Array(0), base = new Float32Array(0);
    let ox = new Float32Array(0), oy = new Float32Array(0), vx = new Float32Array(0), vy = new Float32Array(0);
    let glow = new Float32Array(0);
    let atlas: HTMLCanvasElement | null = null;
    const p = { tx: 0, ty: 0, x: 0, y: 0, h: 0, ht: 0 };
    // Page-wide lean toward the cursor (-1..1), eased
    const lean = { tx: 0, ty: 0, x: 0, y: 0 };
    // Click ripples: centre and start time
    const ripples: { x: number; y: number; t0: number }[] = [];
    let revealStart = -1;
    // Intro: glyphs scatter across the whole screen and fly into the portrait.
    // Drawn on a fixed full-screen canvas so they are not clipped by the portrait's box.
    const INTRO_MS = 2100;
    let intro: { c: HTMLCanvasElement; g: CanvasRenderingContext2D; sx: Float32Array; sy: Float32Array; d: Float32Array; spin: Float32Array; t0: number } | null = null;
    let introDone = reduced;

    function prepare(img: HTMLImageElement) {
      // Read alpha at a modest size to find the crop quickly
      const sw = Math.min(600, img.naturalWidth);
      const sh = Math.round((img.naturalHeight / img.naturalWidth) * sw);
      const probe = document.createElement("canvas");
      probe.width = sw;
      probe.height = sh;
      const pg = probe.getContext("2d", { willReadFrequently: true })!;
      pg.drawImage(img, 0, 0, sw, sh);
      const a = pg.getImageData(0, 0, sw, sh).data;
      const c = findCrop((x, y) => a[(y * sw + x) * 4 + 3] > 140, sw, sh);
      const k = img.naturalWidth / sw;

      src = document.createElement("canvas");
      src.width = 520;
      src.height = Math.round(520 / (c.w / c.h));
      // Draw the photo into the crop box; parts of the box past the photo stay transparent
      const sc = src.width / (c.w * k);
      src.getContext("2d")!.drawImage(img, -c.x * k * sc, -c.y * k * sc, img.naturalWidth * sc, img.naturalHeight * sc);
      setAspect(c.w / c.h);
    }

    function build() {
      if (!src) return;
      const r = wrap.getBoundingClientRect();
      W = r.width;
      H = r.height;
      if (W < 10 || H < 10) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);

      // Enough columns on small screens for the face to keep its detail
      const cols = Math.min(130, Math.max(104, Math.round(W / 4.4)));
      cw = W / cols;
      ch = cw * CELL_H;
      const rows = Math.floor(H / ch);

      // One sample per cell
      const s = document.createElement("canvas");
      s.width = cols;
      s.height = rows;
      const sg = s.getContext("2d", { willReadFrequently: true })!;
      sg.imageSmoothingQuality = "high";
      sg.drawImage(src, 0, 0, cols, rows);
      const px = sg.getImageData(0, 0, cols, rows).data;
      const N = cols * rows;
      const lum = new Float32Array(N), al = new Float32Array(N);
      const vals: number[] = [];
      for (let i = 0; i < N; i++) {
        al[i] = px[i * 4 + 3] / 255;
        lum[i] = (0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]) / 255;
      }
      // Contrast is set from the face and hair (upper 55%), so the white shirt can't wash it out
      for (let i = 0; i < N; i++) if (al[i] > 0.5 && i < N * 0.55) vals.push(lum[i]);
      // Contrast stretch over the subject only (2nd to 98th percentile)
      vals.sort((a, b) => a - b);
      const lo = vals[Math.floor(vals.length * 0.02)] ?? 0;
      const hi = vals[Math.floor(vals.length * 0.98)] ?? 1;
      const span = Math.max(0.05, hi - lo);

      const keepX: number[] = [], keepY: number[] = [], keepL: number[] = [], keepB: number[] = [];
      const last = RAMP.length - 1;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          if (al[k] < 0.5) continue; // background: nothing drawn
          // Edge strength (Sobel-lite) sharpens features
          const L = (x: number, y: number) => {
            const xx = Math.min(cols - 1, Math.max(0, x)), yy = Math.min(rows - 1, Math.max(0, y));
            const q = yy * cols + xx;
            return al[q] < 0.5 ? lum[k] : lum[q];
          };
          const gx = L(i + 1, j) - L(i - 1, j);
          const gy = L(i, j + 1) - L(i, j - 1);
          const edge = Math.min(1, Math.sqrt(gx * gx + gy * gy) * 1.6);
          // Local contrast: lift each cell against its 3x3 neighbourhood
          let blur = 0;
          for (let yy = -1; yy <= 1; yy++) for (let xx = -1; xx <= 1; xx++) blur += L(i + xx, j + yy);
          blur /= 9;
          const sharp = lum[k] + (lum[k] - blur) * 1.4;
          let b = Math.min(1, Math.max(0, (sharp - lo) / span));
          // Ease the shirt down so the face leads
          if (j > rows * 0.62) b *= 0.78;
          b = Math.pow(b, 0.85);
          // Dark areas (hair) still draw sparse glyphs so the outline holds
          const v = Math.min(1, 0.1 + b * 0.82 + edge * 0.25);
          keepX.push(i * cw);
          keepY.push(j * ch);
          keepL.push(Math.max(1, Math.min(last, Math.round(v * last))));
          keepB.push(v);
        }
      }
      n = keepX.length;
      bx = Float32Array.from(keepX);
      by = Float32Array.from(keepY);
      level = Uint8Array.from(keepL);
      base = Float32Array.from(keepB);
      ox = new Float32Array(n); oy = new Float32Array(n); vx = new Float32Array(n); vy = new Float32Array(n);
      glow = new Float32Array(n);

      // Glyph atlas with room for the hover growth
      gw = Math.ceil(cw * 1.6 * dpr);
      gh = Math.ceil(ch * 1.3 * dpr);
      atlas = document.createElement("canvas");
      atlas.width = gw * RAMP.length;
      atlas.height = gh;
      const ag = atlas.getContext("2d")!;
      ag.fillStyle = "#f2f2f2";
      ag.textAlign = "center";
      ag.textBaseline = "middle";
      ag.font = `500 ${ch * 0.95 * dpr}px "JetBrains Mono", ui-monospace, monospace`;
      for (let i = 0; i < RAMP.length; i++) ag.fillText(RAMP[i], i * gw + gw / 2, gh / 2);
    }

    // Settled frames are drawn from a cached bitmap: one drawImage instead of
    // one per glyph. The cache is rebuilt only after something moved.
    const cache = document.createElement("canvas");
    const cctx = cache.getContext("2d")!;
    let cacheValid = false;
    let lastMoving = true;

    // Page position of the portrait, so pointer handlers never force a layout
    let pageL = 0, pageT = 0;
    const measureRect = () => {
      const r = wrap.getBoundingClientRect();
      pageL = r.left + window.scrollX;
      pageT = r.top + window.scrollY;
    };

    /** Advances the springs and draws every glyph into `g`. Returns whether anything is still moving. */
    function drawGlyphs(g: CanvasRenderingContext2D, now: number, rev: number) {
      // Drop finished ripples (1.6 s each)
      while (ripples.length && now - ripples[0].t0 > 1600) ripples.shift();
      const rSpeed = W * 0.9; // px per second
      const rWidth = cw * 5;
      // Parting lens: radius and how far the closest glyphs travel
      const R = Math.max(48, W * 0.13), R2 = R * R, push = R * 0.62;
      const last = RAMP.length - 1;
      let moving = p.h > 0.002 || Math.abs(p.ht - p.h) > 0.002 || rev < 2 || ripples.length > 0;
      // Lean strength: the head turns more than the shoulders
      const leanX = lean.x * cw * 3;
      const leanY = lean.y * cw * 1.4;
      const hovering = p.h > 0.002;

      g.clearRect(0, 0, canvas.width, canvas.height);
      for (let k = 0; k < n; k++) {
        const cx = bx[k] + cw / 2, cy = by[k] + ch / 2;
        const ry = by[k] / H;
        const depth = Math.pow(1 - ry, 1.4);
        let tx = leanX * depth;
        let ty = leanY * depth;
        let f = 0;
        if (hovering) {
          const dx = cx - p.x, dy = cy - p.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2 * 9) {
            f = p.h * Math.exp(-d2 / R2);
            const d = Math.sqrt(d2) + 0.0001;
            // Glyphs part around the cursor: the closer, the further they move
            const part = f * push * (0.35 + 0.65 * Math.exp(-d / (R * 0.45)));
            tx += (dx / d) * part;
            ty += (dy / d) * part;
          }
        }
        // Ripples: a ring that travels outward and fades
        let rg = 0;
        for (let q = 0; q < ripples.length; q++) {
          const rp = ripples[q];
          const age = (now - rp.t0) / 1000;
          const rx = cx - rp.x, ryy = cy - rp.y;
          const rd = Math.sqrt(rx * rx + ryy * ryy) + 0.0001;
          const band = (rd - age * rSpeed) / rWidth;
          const amp = Math.exp(-band * band) * (1 - age / 1.6);
          if (amp > 0.01) {
            tx += (rx / rd) * amp * cw * 4;
            ty += (ryy / rd) * amp * cw * 4;
            rg = Math.max(rg, amp);
          }
        }
        // Soft spring with a touch of overshoot
        vx[k] = (vx[k] + (tx - ox[k]) * 0.085) * 0.84;
        vy[k] = (vy[k] + (ty - oy[k]) * 0.085) * 0.84;
        ox[k] += vx[k];
        oy[k] += vy[k];
        glow[k] += (Math.max(f, rg * 0.8) - glow[k]) * 0.18;
        if (!moving && (Math.abs(vx[k]) > 0.01 || Math.abs(vy[k]) > 0.01 || glow[k] > 0.002)) moving = true;

        // Top-to-bottom reveal, and a soft fade at the bottom edge (baked in, no CSS mask)
        const vis = Math.min(1, Math.max(0, (rev * 1.15 - ry) * 5)) * (ry > 0.84 ? Math.max(0, 1 - (ry - 0.84) / 0.16) : 1);
        if (vis <= 0) continue;
        const gl = glow[k];
        const v = Math.min(1, base[k] + gl * 0.4);
        const li = Math.min(last, level[k] + Math.round(gl * 3));
        const s = 1 + gl * 0.15;
        const dw = (gw / dpr) * s, dh = (gh / dpr) * s;
        g.globalAlpha = (0.28 + v * 0.72) * vis;
        g.drawImage(atlas!, li * gw, 0, gw, gh, (cx + ox[k] - dw / 2) * dpr, (cy + oy[k] - dh / 2) * dpr, dw * dpr, dh * dpr);
      }
      g.globalAlpha = 1;
      return moving;
    }

    /** A slow diagonal light band over the glyphs only (source-atop). */
    let sweepFrom = -1; // fades the light band in after the intro, so it never pops in
    function drawSweep(t: number) {
      if (reduced) return;
      if (sweepFrom < 0) sweepFrom = t;
      const fadeIn = Math.min(1, (t - sweepFrom) / 1.2);
      if (fadeIn <= 0) return;
      const span = W + H;
      const pos = ((t * 0.09) % 1.6) * span - span * 0.3;
      const grad = ctx.createLinearGradient((pos - 80) * dpr, 0, (pos + 80) * dpr, H * 0.6 * dpr);
      grad.addColorStop(0, "rgba(255,255,255,0)");
      grad.addColorStop(0.5, `rgba(255,255,255,${0.22 * fadeIn})`);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.globalCompositeOperation = "source-atop";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "source-over";
    }

    /** Starts the fly-in: random start points over the viewport, staggered delays. */
    function startIntro(now: number) {
      const c = document.createElement("canvas");
      c.setAttribute("aria-hidden", "true");
      c.className = "ascii-intro";
      const vw = document.documentElement.clientWidth, vh = window.innerHeight;
      c.style.width = vw + "px";
      c.style.height = vh + "px";
      c.width = Math.round(vw * dpr);
      c.height = Math.round(vh * dpr);
      // Inside the hero, so the hero's text can sit above it
      (wrap.closest(".hero") ?? document.body).appendChild(c);
      intro = { c, g: c.getContext("2d")!, ...seedIntro(), t0: now };
    }

    /** Random start points (viewport space, relative to the portrait) and delays, one per glyph. */
    function seedIntro() {
      const vw = window.innerWidth, vh = window.innerHeight;
      const r = wrap.getBoundingClientRect();
      const sx = new Float32Array(n), sy = new Float32Array(n), d = new Float32Array(n), spin = new Float32Array(n);
      for (let k = 0; k < n; k++) {
        // Start anywhere on the screen, a little past the edges too
        sx[k] = Math.random() * vw * 1.2 - vw * 0.1 - r.left;
        sy[k] = Math.random() * vh * 1.2 - vh * 0.1 - r.top;
        // Top rows settle first; a little randomness keeps it organic
        d[k] = (by[k] / H) * 0.32 + Math.random() * 0.28;
        spin[k] = (Math.random() - 0.5) * 2;
      }
      return { sx, sy, d, spin };
    }

    /** Draws one intro frame. Returns true when every glyph has landed. */
    function drawIntro(now: number) {
      if (!intro || !atlas) return true;
      const { c, g, sx, sy, d, t0 } = intro;
      const r = wrap.getBoundingClientRect();
      const T = (now - t0) / INTRO_MS;
      const last = RAMP.length - 1;
      g.clearRect(0, 0, c.width, c.height);
      for (let k = 0; k < n; k++) {
        // Each glyph flies over 40% of the timeline after its own delay, easing out
        const local = Math.min(1, Math.max(0, (T - d[k]) / 0.4));
        const e = 1 - Math.pow(1 - local, 4);
        const ry0 = by[k] / H;
        const depth = Math.pow(1 - ry0, 1.4);
        const tx = bx[k] + cw / 2 + lean.x * cw * 3 * depth, ty = by[k] + ch / 2 + lean.y * cw * 1.4 * depth;
        // Slight arc so paths curve instead of flying straight
        const arc = Math.sin(e * Math.PI) * intro.spin[k] * cw * 14;
        const x = sx[k] + (tx - sx[k]) * e + arc;
        const y = sy[k] + (ty - sy[k]) * e;
        const ry = by[k] / H;
        const fade = ry > 0.84 ? Math.max(0, 1 - (ry - 0.84) / 0.16) : 1;
        // While flying, glyphs cycle through the ramp; they land on their real character
        const li = local < 1 ? 1 + ((k + Math.floor(now / 70)) % last) : level[k];
        const s = 1 + (1 - e) * 0.6;
        const dw = (gw / dpr) * s, dh = (gh / dpr) * s;
        g.globalAlpha = (0.25 + 0.75 * Math.min(1, local * 3 + 0.15)) * (0.28 + base[k] * 0.72) * fade;
        g.drawImage(atlas, li * gw, 0, gw, gh, (r.left + x - dw / 2) * dpr, (r.top + y - dh / 2) * dpr, dw * dpr, dh * dpr);
      }
      g.globalAlpha = 1;
      return T >= 1 + 0.02;
    }

    function frame(now: number) {
      raf = 0;
      if (disposed || !atlas) return;
      const t = now / 1000;
      if (revealStart < 0 && document.body.classList.contains("is-entered")) revealStart = now;

      // Intro runs first, on its own canvas; the portrait canvas stays empty meanwhile
      if (!introDone && revealStart >= 0) {
        lean.x += (lean.tx - lean.x) * 0.05;
        lean.y += (lean.ty - lean.y) * 0.05;
        if (!intro) {
          // Wait until the box matches the grid it was built for (aspect ratio applied)
          const r = wrap.getBoundingClientRect();
          if (Math.abs(r.width - W) > 0.5 || Math.abs(r.height - H) > 0.5) {
            build();
            measureRect();
          }
          startIntro(now);
        }
        if (!drawIntro(now)) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          raf = requestAnimationFrame(frame);
          return;
        }
        intro!.c.remove();
        intro = null;
        introDone = true;
        // Start every spring at rest on the leaned position the intro landed on, so nothing moves
        for (let k = 0; k < n; k++) {
          const depth = Math.pow(1 - by[k] / H, 1.4);
          ox[k] = lean.x * cw * 3 * depth;
          oy[k] = lean.y * cw * 1.4 * depth;
          vx[k] = 0;
          vy[k] = 0;
          glow[k] = 0;
        }
        revealStart = now - 2000; // skip the old top-to-bottom reveal
        lastMoving = true;
      }
      if (!introDone) {
        if (visible) raf = requestAnimationFrame(frame);
        return;
      }
      const rev = revealStart < 0 ? 0 : reduced ? 2 : Math.min(2, (now - revealStart) / 1000);

      p.x += (p.tx - p.x) * 0.16;
      p.y += (p.ty - p.y) * 0.16;
      p.h += (p.ht - p.h) * 0.1;
      lean.x += (lean.tx - lean.x) * 0.05;
      lean.y += (lean.ty - lean.y) * 0.05;
      const leaning = Math.abs(lean.tx - lean.x) > 0.001 || Math.abs(lean.ty - lean.y) > 0.001;
      const active = lastMoving || leaning || p.h > 0.002 || Math.abs(p.ht - p.h) > 0.002 || rev < 2 || ripples.length > 0;

      if (active) {
        lastMoving = drawGlyphs(ctx, now, rev) || leaning;
        cacheValid = false;
      } else {
        if (!cacheValid) {
          cache.width = canvas.width;
          cache.height = canvas.height;
          drawGlyphs(cctx, now, rev);
          cacheValid = true;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(cache, 0, 0);
      }
      drawSweep(t);

      // Keep going while something moves; the sweep alone runs on the cheap cached path
      if (visible && (active || !reduced)) raf = requestAnimationFrame(frame);
    }

    const kick = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };
    const local = (e: PointerEvent) => ({ x: e.clientX - (pageL - window.scrollX), y: e.clientY - (pageT - window.scrollY) });
    const onEnter = (e: PointerEvent) => {
      measureRect();
      const l = local(e);
      if (p.h < 0.05) { p.x = l.x; p.y = l.y; }
      p.tx = l.x; p.ty = l.y; p.ht = 1;
      kick();
    };
    const onMove = (e: PointerEvent) => {
      const l = local(e);
      p.tx = l.x; p.ty = l.y; p.ht = 1;
      kick();
    };
    const onLeave = () => { p.ht = 0; kick(); };
    // Anywhere on the page: lean toward the cursor (only matters while the hero is on screen)
    const onWindowMove = (e: PointerEvent) => {
      if (!visible) return;
      const l = local(e);
      const nx = (l.x - W / 2) / (window.innerWidth / 2);
      const ny = (l.y - H / 2) / (window.innerHeight / 2);
      lean.tx = Math.max(-1, Math.min(1, nx));
      lean.ty = Math.max(-1, Math.min(1, ny));
      kick();
    };
    const onDocLeave = () => { lean.tx = 0; lean.ty = 0; kick(); };
    const onDown = (e: PointerEvent) => {
      const l = local(e);
      ripples.push({ x: l.x, y: l.y, t0: performance.now() });
      if (ripples.length > 4) ripples.shift();
      kick();
    };    // Pointer reactions are user-driven, so they stay on even with reduced motion
    {
      window.addEventListener("pointermove", onWindowMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onDocLeave);
      wrap.addEventListener("pointerdown", onDown);
      wrap.addEventListener("pointerenter", onEnter);
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerleave", onLeave);
      wrap.addEventListener("pointercancel", onLeave);
    }

    const ro = new ResizeObserver(() => {
      build();
      measureRect();
      cacheValid = false;
      lastMoving = true;
      // The grid changed: give the flying glyphs the new targets, keep the timing
      if (intro) Object.assign(intro, seedIntro());
      kick();
    });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) measureRect(); kick(); });
    const mo = new MutationObserver(kick);

    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      (document.fonts?.ready ?? Promise.resolve()).then(() => {
        if (disposed) return;
        prepare(img);
        build();
        ro.observe(wrap);
        io.observe(wrap);
        mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
        kick();
      });
    };
    img.onerror = () => setFailed(true);
    img.src = profile.portrait;

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      intro?.c.remove();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onWindowMove);
      document.documentElement.removeEventListener("pointerleave", onDocLeave);
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointerenter", onEnter);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  if (failed) return null;
  return (
    <div ref={wrapRef} className="hero-portrait" style={{ aspectRatio: String(aspect), ["--ar" as string]: aspect } as CSSProperties}>
      <canvas ref={canvasRef} role="img" aria-label="ASCII portrait of Mohammed Shibily M" />
    </div>
  );
}
