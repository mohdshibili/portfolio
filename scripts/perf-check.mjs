// Performance snapshot of a running build.
//   node scripts/perf-check.mjs [url] [width] [height]
// Reports: bytes by type, FCP/LCP, CLS, main-thread time while idle on the hero,
// and frame timing while scrolling the whole page.
import puppeteer from "puppeteer-core";
import os from "node:os";
import path from "node:path";

const url = process.argv[2] ?? "http://localhost:4173/";
const w = Number(process.argv[3] ?? 1440), h = Number(process.argv[4] ?? 900);
const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  userDataDir: path.join(os.tmpdir(), "chr-perf-" + Date.now()),
});
const page = await browser.newPage();
await page.setViewport({ width: w, height: h });
const bytes = {};
page.on("response", async (r) => {
  try {
    const len = Number(r.headers()["content-length"]) || (await r.buffer()).length;
    const t = r.request().resourceType();
    bytes[t] = (bytes[t] ?? 0) + len;
  } catch {}
});
await page.evaluateOnNewDocument(() => {
  window.__lcp = 0;
  window.__cls = 0;
  new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__lcp = e.startTime))).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((l) => l.getEntries().forEach((e) => !e.hadRecentInput && (window.__cls += e.value))).observe({ type: "layout-shift", buffered: true });
});
const t0 = Date.now();
await page.goto(url, { waitUntil: "networkidle0" });
const loadMs = Date.now() - t0;
await page.waitForFunction(() => document.body.classList.contains("is-entered"), { timeout: 15000 });
await new Promise((r) => setTimeout(r, 2500));

const m = async () => (await page.metrics()).TaskDuration;
// Idle on the hero with the mouse away
let a = await m();
await new Promise((r) => setTimeout(r, 3000));
const idleHero = ((await m()) - a) / 3;

// Idle further down (timeline visible)
await page.evaluate(() => document.querySelector("#experience")?.scrollIntoView());
await new Promise((r) => setTimeout(r, 800));
a = await m();
await new Promise((r) => setTimeout(r, 3000));
const idleTimeline = ((await m()) - a) / 3;

// Scroll the whole page and record frame gaps
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 500));
const frames = await page.evaluate(async () => {
  const gaps = [];
  let last = performance.now();
  let run = true;
  const tick = (t) => {
    gaps.push(t - last);
    last = t;
    if (run) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  const max = document.documentElement.scrollHeight - innerHeight;
  for (let y = 0; y <= max; y += 60) {
    window.scrollTo(0, y);
    await new Promise((r) => requestAnimationFrame(r));
  }
  run = false;
  gaps.sort((x, y) => x - y);
  const p = (q) => gaps[Math.floor(gaps.length * q)];
  return { count: gaps.length, p50: p(0.5), p95: p(0.95), max: gaps[gaps.length - 1], over33: gaps.filter((g) => g > 33).length };
});
const vitals = await page.evaluate(() => ({
  fcp: performance.getEntriesByName("first-contentful-paint")[0]?.startTime,
  lcp: window.__lcp,
  cls: window.__cls,
}));
const kb = Object.fromEntries(Object.entries(bytes).map(([k, v]) => [k, Math.round(v / 1024) + " KB"]));
console.log(JSON.stringify({ width: w, loadMs, ...vitals, bytes: kb, idleCpuHero: idleHero.toFixed(3) + " s/s", idleCpuTimeline: idleTimeline.toFixed(3) + " s/s", scrollFrames: frames }, null, 1));
await browser.close();
