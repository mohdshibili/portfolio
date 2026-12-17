import puppeteer from "puppeteer-core"; import os from "node:os"; import path from "node:path";
const b = await puppeteer.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, userDataDir: path.join(os.tmpdir(), "chr-peek-" + Date.now()) });
for (const url of process.argv.slice(2)) {
  const p = await b.newPage(); await p.setViewport({ width: 1280, height: 800 });
  try {
    await p.goto(url, { waitUntil: "networkidle2", timeout: 30000 }); await new Promise((r) => setTimeout(r, 1500));
    const info = await p.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content,
      heads: [...document.querySelectorAll("h1,h2,h3")].map((h) => h.innerText.trim()).filter(Boolean).slice(0, 8),
      text: document.body.innerText.replace(/\s+/g, " ").slice(0, 500),
    }));
    console.log("\n== " + url + "\n" + JSON.stringify(info, null, 1));
  } catch (e) { console.log("\n== " + url + " ERROR " + e.message); }
  await p.close();
}
await b.close();
