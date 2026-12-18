// Lists elements that stick out past the right edge on a phone viewport.
//   node scripts/find-overflow.mjs [width]
import puppeteer from "puppeteer-core";
import os from "node:os";
import path from "node:path";

const widths = process.argv.slice(2).map(Number).filter(Boolean);
const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  userDataDir: path.join(os.tmpdir(), "chr-ovf-" + Date.now()),
});
for (const w of widths.length ? widths : [320, 355, 390]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: 800, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await page.goto("http://localhost:5180/", { waitUntil: "networkidle0" });
  await page.waitForFunction(() => document.body.classList.contains("is-entered"), { timeout: 15000 });
  await new Promise((r) => setTimeout(r, 1500));
  const res = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.width && (r.right > vw + 0.5 || r.left < -0.5)) {
        const cs = getComputedStyle(el);
        if (cs.position === "fixed") continue;
        out.push(`${el.tagName.toLowerCase()}.${[...el.classList].join(".")} left=${r.left.toFixed(1)} right=${r.right.toFixed(1)}`);
      }
    }
    return {
      vw,
      inner: innerWidth,
      scrollW: document.documentElement.scrollWidth,
      bodyScrollW: document.body.scrollWidth,
      list: out.slice(0, 25),
    };
  });
  console.log(`\n== ${w}px  clientWidth=${res.vw} innerWidth=${res.inner} html.scrollWidth=${res.scrollW} body.scrollWidth=${res.bodyScrollW}`);
  res.list.forEach((l) => console.log("  " + l));
  await page.close();
}
await browser.close();
