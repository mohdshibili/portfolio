// First-screen phone screenshot: node scripts/shot-mobile.mjs [url] [out.png] [width] [height]
import puppeteer from "puppeteer-core";
import os from "node:os";
import path from "node:path";

const url = process.argv[2] ?? "http://localhost:5180/";
const out = process.argv[3] ?? path.join(os.tmpdir(), "mobile.png");
const w = Number(process.argv[4] ?? 390), h = Number(process.argv[5] ?? 844);
const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  userDataDir: path.join(os.tmpdir(), "chr-mobile-" + Date.now()),
});
const page = await browser.newPage();
await page.setViewport({ width: w, height: h, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: "networkidle0" });
await page.waitForFunction(() => document.body.classList.contains("is-entered"), { timeout: 15000 });
await new Promise((r) => setTimeout(r, 2500));
await page.screenshot({ path: out });
const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
console.log("saved", out, "horizontal overflow px:", over);
await browser.close();
