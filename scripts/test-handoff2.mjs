import puppeteer from "puppeteer-core"; import os from "node:os"; import path from "node:path";
const out = process.argv[2];
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, userDataDir: path.join(os.tmpdir(), "chr-ho2-" + Date.now()) });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
await p.evaluateOnNewDocument(() => { const s = document.createElement("style"); s.textContent = "::-webkit-scrollbar{width:15px}::-webkit-scrollbar-thumb{background:#555}"; document.documentElement.appendChild(s); });
await p.goto("http://localhost:5180/", { waitUntil: "domcontentloaded" });
await p.mouse.move(300, 500); // a mouse resting on the page makes the portrait lean
await p.waitForSelector(".ascii-intro", { timeout: 15000 });
const box = await p.evaluate(() => { const r = document.querySelector(".hero-portrait").getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
const clip = { x: box.x - 10, y: box.y + box.h * 0.55, width: box.w + 20, height: box.h * 0.5 };
let prevIntro = true, i = 0, shots = [];
while (i < 80) {
  const intro = await p.evaluate(() => !!document.querySelector(".ascii-intro"));
  if (prevIntro && !intro) {
    for (let j = 0; j < 8; j++) { const f = path.join(out, `h2-${j}.png`); await p.screenshot({ path: f, clip }); shots.push(f); await new Promise((r) => setTimeout(r, 120)); }
    break;
  }
  if (intro) await p.screenshot({ path: path.join(out, `h2-last-intro.png`), clip });
  prevIntro = intro; i++;
}
console.log("shots", shots.length);
await b.close();
