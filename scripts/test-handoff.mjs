import puppeteer from "puppeteer-core"; import os from "node:os"; import path from "node:path";
const out = process.argv[2];
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, userDataDir: path.join(os.tmpdir(), "chr-ho-" + Date.now()) });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
await p.goto("http://localhost:5173/", { waitUntil: "domcontentloaded" });
await p.waitForSelector(".ascii-intro", { timeout: 15000 });
const box = await p.evaluate(() => { const r = document.querySelector(".hero-portrait").getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
console.log("portrait box", JSON.stringify(box));
// Wait until just before the intro layer is removed, then grab frames across the hand-off
await p.waitForFunction(() => true);
let i = 0, sawGone = false, after = 0;
while (i < 40 && after < 6) {
  const intro = await p.evaluate(() => !!document.querySelector(".ascii-intro"));
  if (!intro) { sawGone = true; after++; }
  if (sawGone || i % 4 === 0) {
    await p.screenshot({ path: path.join(out, `ho-${String(i).padStart(2, "0")}-${intro ? "intro" : "port"}.png`), clip: { x: box.x, y: box.y + box.h * 0.6, width: box.w, height: box.h * 0.45 } });
  }
  i++;
  await new Promise((r) => setTimeout(r, 60));
}
// Also measure the bottom-most lit row of each layer at hand-off
console.log("done", i);
await b.close();
