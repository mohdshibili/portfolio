import puppeteer from "puppeteer-core"; import os from "node:os"; import path from "node:path";
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, userDataDir: path.join(os.tmpdir(), "chr-z-" + Date.now()) });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
await p.goto("http://localhost:5180/", { waitUntil: "domcontentloaded" });
await p.waitForSelector(".ascii-intro", { timeout: 15000 });
const info = await p.evaluate(() => {
  const c = document.querySelector(".ascii-intro"); const copy = document.querySelector(".hero-copy");
  const r = copy.getBoundingClientRect(); const x = r.left + 40, y = r.top + r.height / 2;
  const top = document.elementFromPoint(x, y);
  return { parent: c.parentElement.className, introZ: getComputedStyle(c).zIndex, copyZ: getComputedStyle(copy).zIndex, copyPos: getComputedStyle(copy).position,
    gridZ: getComputedStyle(document.querySelector(".hero-grid")).zIndex, gridPos: getComputedStyle(document.querySelector(".hero-grid")).position,
    topAtText: top.tagName + "." + top.className };
});
console.log(JSON.stringify(info, null, 1));
await b.close();
