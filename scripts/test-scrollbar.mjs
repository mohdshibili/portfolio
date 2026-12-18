import puppeteer from "puppeteer-core"; import os from "node:os"; import path from "node:path";
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, args: ["--hide-scrollbars=false"], userDataDir: path.join(os.tmpdir(), "chr-sb-" + Date.now()) });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
// Force a classic 15px scrollbar like desktop Windows
await p.evaluateOnNewDocument(() => {
  const s = document.createElement("style");
  s.textContent = "::-webkit-scrollbar{width:15px;height:15px}::-webkit-scrollbar-thumb{background:#555}";
  document.documentElement.appendChild(s);
});
await p.goto("http://localhost:5180/", { waitUntil: "domcontentloaded" });
const log = [];
await p.exposeFunction("__log", (m) => log.push(m));
await p.evaluate(() => {
  const wrap = () => document.querySelector(".hero-portrait");
  let last = "";
  const tick = () => {
    const w = wrap(); if (w) {
      const r = w.getBoundingClientRect();
      const s = `${Math.round(r.left * 10) / 10},${Math.round(r.width * 10) / 10},${Math.round(r.height * 10) / 10}|cw=${document.documentElement.clientWidth}|intro=${!!document.querySelector(".ascii-intro")}`;
      if (s !== last) { window.__log(Math.round(performance.now()) + " " + s); last = s; }
    }
    if (performance.now() < 6000) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
await new Promise((r) => setTimeout(r, 5500));
console.log(log.join("\n"));
await b.close();
