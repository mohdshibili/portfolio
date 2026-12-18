// Reports why the hero portrait might be blank: console errors, image load, canvas size and drawn pixels.
//   node scripts/check-portrait.mjs [width] [height]
import puppeteer from "puppeteer-core";
import os from "node:os";
import path from "node:path";

const w = Number(process.argv[2] ?? 1440), h = Number(process.argv[3] ?? 900);
const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  userDataDir: path.join(os.tmpdir(), "chr-pc-" + Date.now()),
});
const page = await browser.newPage();
await page.setViewport({ width: w, height: h });
page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && console.log("console:", m.text()));
page.on("pageerror", (e) => console.log("pageerror:", e.message));
page.on("response", (r) => r.url().includes("portrait") && console.log("portrait response:", r.status(), r.url()));
await page.goto("http://localhost:5180/", { waitUntil: "networkidle0" });
await page.waitForFunction(() => document.body.classList.contains("is-entered"), { timeout: 15000 }).catch(() => console.log("loader never finished"));
await new Promise((r) => setTimeout(r, 2500));
const info = await page.evaluate(() => {
  const wrap = document.querySelector(".hero-portrait");
  const c = wrap?.querySelector("canvas");
  if (!wrap) return { wrap: "missing" };
  const r = wrap.getBoundingClientRect();
  let lit = 0;
  if (c && c.width && c.height) {
    const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
    for (let i = 3; i < d.length; i += 16) if (d[i] > 20) lit++;
  }
  const cs = getComputedStyle(wrap);
  return {
    box: [r.x, r.y, r.width, r.height].map(Math.round),
    canvas: c ? [c.width, c.height] : null,
    litSamples: lit,
    display: cs.display,
    opacity: cs.opacity,
    visibility: cs.visibility,
    position: cs.position,
    aspect: wrap.style.aspectRatio,
  };
});
console.log(JSON.stringify(info));
await browser.close();
