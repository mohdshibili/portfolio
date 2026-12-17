import puppeteer from "puppeteer-core"; import os from "node:os"; import path from "node:path";
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, userDataDir: path.join(os.tmpdir(), "chr-f-" + Date.now()) });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
p.on("response", async (r) => { if (r.request().resourceType() === "font") { const buf = await r.buffer().catch(() => null); console.log(Math.round((buf?.length ?? 0) / 1024) + " KB", r.url().split("/s/")[1]?.slice(0, 60)); } });
await p.goto(process.argv[2], { waitUntil: "networkidle0" }); await new Promise((r) => setTimeout(r, 2000)); await b.close();
