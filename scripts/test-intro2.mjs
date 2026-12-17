import puppeteer from "puppeteer-core"; import os from "node:os"; import path from "node:path";
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, userDataDir: path.join(os.tmpdir(), "chr-i2-" + Date.now()) });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
p.on("pageerror", (e) => console.log("pageerror:", e.message));
p.on("console", (m) => m.type() === "error" && console.log("console:", m.text()));
await p.goto("http://localhost:5173/", { waitUntil: "domcontentloaded" });
const src = await p.evaluate(async () => (await (await fetch("/src/components/AsciiPortrait.tsx")).text()).includes("startIntro"));
console.log("served code has intro:", src, "| reduced:", await p.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches));
for (let i = 0; i < 20; i++) {
  const s = await p.evaluate(() => ({ entered: document.body.classList.contains("is-entered"), intro: !!document.querySelector(".ascii-intro"), canvas: !!document.querySelector(".hero-portrait canvas") }));
  console.log(i * 150 + "ms", JSON.stringify(s));
  await new Promise((r) => setTimeout(r, 150));
}
await b.close();
