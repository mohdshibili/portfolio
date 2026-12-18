// Checks the portrait's hover parting: shoots the portrait at rest and with the mouse over it.
//   node scripts/test-hover.mjs [url] [outDir]
import puppeteer from "puppeteer-core";
import os from "node:os";
import path from "node:path";

const url = process.argv[2] ?? "http://localhost:5180/";
const out = process.argv[3] ?? os.tmpdir();
const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  userDataDir: path.join(os.tmpdir(), "chr-hover-" + Date.now()),
  args: ["--window-size=1440,900"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await page.goto(url, { waitUntil: "networkidle0" });
await page.waitForFunction(() => document.body.classList.contains("is-entered"), { timeout: 15000 });
await new Promise((r) => setTimeout(r, 2500));

const box = await (await page.$(".hero-portrait")).boundingBox();
console.log("portrait box", box);
const clip = { x: box.x, y: box.y, width: box.width, height: box.height };
await page.screenshot({ path: path.join(out, "hover-rest.png"), clip });

await page.mouse.move(box.x - 40, box.y + box.height * 0.3);
const steps = 20;
for (let i = 0; i <= steps; i++) {
  await page.mouse.move(box.x + box.width * (0.2 + 0.3 * (i / steps)), box.y + box.height * 0.32);
  await new Promise((r) => setTimeout(r, 16));
}
await new Promise((r) => setTimeout(r, 700));
await page.screenshot({ path: path.join(out, "hover-on.png"), clip });
await browser.close();
console.log("saved", path.join(out, "hover-rest.png"), path.join(out, "hover-on.png"));
