import puppeteer from "puppeteer-core"; import os from "node:os"; import path from "node:path";
const out = process.argv[2]; const w = +(process.argv[3] ?? 1440), h = +(process.argv[4] ?? 900); const mobile = process.argv[5] === "mobile";
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, userDataDir: path.join(os.tmpdir(), "chr-intro-" + Date.now()) });
const p = await b.newPage(); await p.setViewport({ width: w, height: h, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 });
await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: process.argv[6] ?? "no-preference" }]);
await p.goto(process.env.URL ?? "http://localhost:5173/", { waitUntil: "domcontentloaded" });
await p.waitForFunction(() => document.body.classList.contains("is-entered"), { timeout: 20000 });
const t0 = Date.now();
const marks = [150, 700, 1300, 3200];
for (const [i, ms] of marks.entries()) {
  await new Promise((r) => setTimeout(r, Math.max(0, ms - (Date.now() - t0))));
  const st = await p.evaluate(() => ({ intro: !!document.querySelector(".ascii-intro") }));
  await p.screenshot({ path: path.join(out, `intro-${mobile ? "m" : "d"}-${i}.png`) });
  console.log(ms + "ms", JSON.stringify(st));
}
await b.close();
