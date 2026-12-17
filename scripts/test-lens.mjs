// Moves the mouse onto the About heading and screenshots the cursor lens.
import puppeteer from "puppeteer-core";
import os from "node:os";
import path from "node:path";

const out = process.argv[2] ?? path.join(os.tmpdir(), "lens.png");
const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  userDataDir: path.join(os.tmpdir(), "chr-lens-" + Date.now()),
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:5173/", { waitUntil: "networkidle0" });
await page.waitForFunction(() => document.body.classList.contains("is-entered"), { timeout: 15000 });
await page.evaluate(() => document.querySelector("#about").scrollIntoView());
await new Promise((r) => setTimeout(r, 1200));
const box = await (await page.$("#about-title")).boundingBox();
const tx = box.x + box.width * 0.35, ty = box.y + box.height * 0.3;
for (let i = 0; i <= 15; i++) {
  await page.mouse.move(tx - 120 + (120 * i) / 15, ty);
  await new Promise((r) => setTimeout(r, 16));
}
await new Promise((r) => setTimeout(r, 900));
const cls = await page.evaluate(() => document.querySelector(".cursor").className + " " + getComputedStyle(document.querySelector(".cursor")).width);
console.log("cursor:", cls);
const sy = await page.evaluate(() => window.scrollY);
await page.screenshot({ path: out, clip: { x: tx - 260, y: ty - 140 + sy, width: 520, height: 280 } });
console.log("saved", out);
await browser.close();
