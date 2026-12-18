import puppeteer from "puppeteer-core"; import os from "node:os"; import path from "node:path";
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, userDataDir: path.join(os.tmpdir(), "chr-cl-" + Date.now()) });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto("http://localhost:5180/", { waitUntil: "networkidle0" });
await p.waitForFunction(() => document.body.classList.contains("is-entered")); await new Promise((r) => setTimeout(r, 1500));
const spots = [[700, 780, "empty hero"], [300, 300, "heading"]];
let i = 0;
for (const [x, y, name] of spots) {
  for (let k = 0; k <= 10; k++) { await p.mouse.move(x - 50 + k * 5, y); await new Promise((r) => setTimeout(r, 16)); }
  await new Promise((r) => setTimeout(r, 500));
  await p.mouse.down(); await new Promise((r) => setTimeout(r, 120));
  const during = await p.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => { const s = getComputedStyle(e); return s.position === "fixed" && s.borderRadius.includes("50%") && s.opacity !== "0"; }).map((e) => e.className + " " + Math.round(e.getBoundingClientRect().width)));
  await p.screenshot({ path: path.join(process.argv[2], `click-${i}.png`), clip: { x: x - 90, y: y - 90, width: 180, height: 180 } });
  await p.mouse.up(); await new Promise((r) => setTimeout(r, 400));
  await p.screenshot({ path: path.join(process.argv[2], `after-${i}.png`), clip: { x: x - 90, y: y - 90, width: 180, height: 180 } });
  const focus = await p.evaluate(() => document.activeElement?.tagName + "." + document.activeElement?.className);
  console.log(name, "| round fixed elements:", JSON.stringify(during), "| focus:", focus);
  i++;
}
await b.close();
