// Checks the timeline: it drifts left on its own, holds on hover, and screenshots it.
//   node scripts/test-timeline.mjs <out.png> [width] [height] [mobile]
import puppeteer from "puppeteer-core";
import os from "node:os";
import path from "node:path";

const [out = path.join(os.tmpdir(), "tl.png"), w = "1440", h = "900", mobile] = process.argv.slice(2);
const isMobile = mobile === "mobile";
const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  userDataDir: path.join(os.tmpdir(), "chr-tl-" + Date.now()),
});
const page = await browser.newPage();
await page.setViewport({ width: +w, height: +h, isMobile, hasTouch: isMobile, deviceScaleFactor: isMobile ? 2 : 1 });
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await page.goto("http://localhost:5173/", { waitUntil: "networkidle0" });
await page.waitForFunction(() => document.body.classList.contains("is-entered"), { timeout: 15000 });
await page.evaluate(() => document.querySelector("#experience").scrollIntoView());
await new Promise((r) => setTimeout(r, 1200));
const pos = () => page.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector(".tl-rail")).transform).m41);
const a = await pos();
await new Promise((r) => setTimeout(r, 1000));
const b = await pos();
console.log(`moved ${(b - a).toFixed(1)}px in 1s (negative = right to left)`);
if (!isMobile) {
  const box = await (await page.$(".tl-viewport")).boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await new Promise((r) => setTimeout(r, 1500));
  const c = await pos();
  await new Promise((r) => setTimeout(r, 500));
  const d = await pos();
  console.log(`on hover moved ${(d - c).toFixed(1)}px in 0.5s`);
  await page.mouse.move(5, 5);
}
await (await page.$("#experience")).screenshot({ path: out });
console.log("saved", out);
await browser.close();
