// Screenshot one element: node scripts/shot-section.mjs <selector> <out.png> [width] [height] [mobile]
import puppeteer from "puppeteer-core";
import os from "node:os";
import path from "node:path";

const [sel = "#projects", out = path.join(os.tmpdir(), "section.png"), w = "1440", h = "900", mobile] = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  userDataDir: path.join(os.tmpdir(), "chr-sec-" + Date.now()),
});
const page = await browser.newPage();
const isMobile = mobile === "mobile";
await page.setViewport({ width: +w, height: +h, isMobile, hasTouch: isMobile, deviceScaleFactor: isMobile ? 2 : 1 });
await page.goto("http://localhost:5180/", { waitUntil: "networkidle0" });
await page.waitForFunction(() => document.body.classList.contains("is-entered"), { timeout: 15000 });
await page.evaluate((s) => document.querySelector(s).scrollIntoView(), sel);
await new Promise((r) => setTimeout(r, 1500));
const el = await page.$(sel);
await el.screenshot({ path: out });
const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
console.log("saved", out, "overflow", over);
await browser.close();
