import puppeteer from "puppeteer-core"; import os from "node:os"; import path from "node:path";
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, userDataDir: path.join(os.tmpdir(), "chr-lt-" + Date.now()) });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto(process.argv[2], { waitUntil: "networkidle0" });
await p.waitForFunction(() => document.body.classList.contains("is-entered"));
await new Promise((r) => setTimeout(r, 2500));
await p.tracing.start({ path: path.join(os.tmpdir(), "trace.json"), categories: ["devtools.timeline", "disabled-by-default-devtools.timeline"] });
const res = await p.evaluate(async () => {
  const out = []; let last = performance.now();
  const max = document.documentElement.scrollHeight - innerHeight;
  for (let y = 0; y <= max; y += 60) {
    window.scrollTo(0, y);
    await new Promise((r) => requestAnimationFrame(r));
    const now = performance.now();
    if (now - last > 60) out.push({ y, ms: Math.round(now - last), at: document.elementFromPoint(700, 450)?.closest("section")?.id });
    last = now;
  }
  return out;
});
await p.tracing.stop();
console.log(JSON.stringify(res));
const fs = await import("node:fs/promises");
const tr = JSON.parse(await fs.readFile(path.join(os.tmpdir(), "trace.json"), "utf8"));
const ev = (tr.traceEvents || tr).filter((e) => e.dur > 40000 && e.ph === "X" && e.name !== "RunTask" && e.name !== "ThreadControllerImpl::RunTask");
const agg = {};
for (const e of ev) agg[e.name] = Math.max(agg[e.name] ?? 0, Math.round(e.dur / 1000));
console.log(JSON.stringify(agg));
await b.close();
