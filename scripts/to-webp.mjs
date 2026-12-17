// Re-encodes the portrait cut-out as a smaller WebP with alpha, using Chrome's encoder.
//   node scripts/to-webp.mjs [in.png] [out.webp] [maxWidth]
import puppeteer from "puppeteer-core";
import { readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const [inp = "public/portrait.png", out = "public/portrait.webp", maxW = "900"] = process.argv.slice(2);
const data = (await readFile(inp)).toString("base64");
const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  userDataDir: path.join(os.tmpdir(), "chr-webp-" + Date.now()),
});
const page = await browser.newPage();
const b64 = await page.evaluate(async (src, maxW) => {
  const img = new Image();
  img.src = "data:image/png;base64," + src;
  await img.decode();
  const s = Math.min(1, maxW / img.naturalWidth);
  const c = document.createElement("canvas");
  c.width = Math.round(img.naturalWidth * s);
  c.height = Math.round(img.naturalHeight * s);
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/webp", 0.86).split(",")[1];
}, data, Number(maxW));
await writeFile(out, Buffer.from(b64, "base64"));
console.log("saved", out, Math.round(Buffer.from(b64, "base64").length / 1024), "KB");
await browser.close();
