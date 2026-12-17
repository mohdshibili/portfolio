import puppeteer from "puppeteer-core"; import os from "node:os"; import path from "node:path";
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, userDataDir: path.join(os.tmpdir(), "chr-hf-" + Date.now()) });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto("http://localhost:5173/", { waitUntil: "networkidle0" });
await p.waitForFunction(() => document.body.classList.contains("is-entered")); await new Promise((r) => setTimeout(r, 1500));
for (const sel of [".hero-foot span:first-child", ".hero-foot span.mono", ".chart li .bar-fill"]) {
  const bx = await (await p.$(sel)).boundingBox();
  await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2); await new Promise((r) => setTimeout(r, 300));
  console.log(sel, "->", await p.evaluate(() => document.querySelector(".cursor").className));
}
await b.close();
