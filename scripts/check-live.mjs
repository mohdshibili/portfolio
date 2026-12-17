import puppeteer from "puppeteer-core"; import os from "node:os"; import path from "node:path";
const url = process.argv[2], out = process.argv[3];
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, userDataDir: path.join(os.tmpdir(), "chr-live-" + Date.now()) });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
p.on("console", (m) => (m.type() === "error" || m.type() === "warning") && console.log("console:", m.text()));
p.on("pageerror", (e) => console.log("pageerror:", e.message));
p.on("requestfailed", (r) => console.log("failed:", r.url(), r.failure()?.errorText));
p.on("response", (r) => { if (r.status() >= 400) console.log("HTTP", r.status(), r.url()); });
const resp = await p.goto(url, { waitUntil: "networkidle2", timeout: 30000 }).catch((e) => console.log("goto error", e.message));
console.log("status", resp?.status(), "final", p.url());
await new Promise((r) => setTimeout(r, 4000));
const info = await p.evaluate(() => ({
  title: document.title,
  scripts: [...document.scripts].map((s) => s.src || "inline"),
  styles: [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.href),
  rootChildren: document.getElementById("root")?.children.length,
  entered: document.body.classList.contains("is-entered"),
  portraitCanvas: !!document.querySelector(".hero-portrait canvas"),
  bodyText: document.body.innerText.slice(0, 200),
}));
console.log(JSON.stringify(info, null, 1));
await p.screenshot({ path: out });
await b.close();
