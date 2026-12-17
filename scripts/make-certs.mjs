// Prepares certificate files for the site from source/.
//   node scripts/make-certs.mjs
// For each certificate in the list below:
//   - copies PDFs to public/certificates/<slug>.pdf (opened as-is)
//   - converts PNGs to public/certificates/<slug>.webp (smaller full-size view)
//   - renders a small preview to public/certificates/<slug>-thumb.webp
// PDFs are rendered with pdf.js inside headless Chrome, served from a local http server.
import http from "node:http";
import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const src = path.join(root, "source");
const out = path.join(root, "public", "certificates");

const certs = [
  { slug: "goldman-sachs-internal-audit", file: "Goldman Sachs's Internal Audit Job Simulation_certificate.pdf" },
  { slug: "ey-audit", file: "EY Audit Job Simulation_completion_certificate.pdf" },
  { slug: "deloitte-data-analytics", file: "Deloitte Data Analytics Job Simulation_completion_certificate.pdf" },
  { slug: "kaggle-pandas", file: "Pandas - Data Manipulation with Python_completion_certificate.png" },
  { slug: "ai-literacy-mission", file: "certificate-AILM-2026-000665.pdf" },
  { slug: "intel-ai-appreciate", file: "Mohammed Shibily_AI_APPRECIATE_CERTIFICATE.png" },
  { slug: "intel-ai-aware", file: "Mohammed Shibily_AI_AWARE_CERTIFICATE.png" },
];

await mkdir(out, { recursive: true });

// Tiny static server: pdf.js build + the source files
const pdfjs = path.join(here, "node_modules", "pdfjs-dist", "build");
const types = { ".mjs": "text/javascript", ".js": "text/javascript", ".pdf": "application/pdf", ".png": "image/png", ".html": "text/html" };
const server = http.createServer(async (req, res) => {
  try {
    const url = decodeURIComponent(req.url.split("?")[0]);
    let file;
    if (url === "/") {
      res.writeHead(200, { "content-type": "text/html" });
      return res.end("<!doctype html><body></body>");
    }
    if (url.startsWith("/pdfjs/")) file = path.join(pdfjs, url.slice(7));
    else if (url.startsWith("/src/")) file = path.join(src, url.slice(5));
    else throw new Error("404");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  userDataDir: path.join(os.tmpdir(), "chr-certs-" + Date.now()),
});
const page = await browser.newPage();
await page.goto(base + "/");

const results = [];
for (const c of certs) {
  const isPdf = c.file.toLowerCase().endsWith(".pdf");
  const srcUrl = `${base}/src/${encodeURIComponent(c.file)}`;
  // Returns { thumb, full?, w, h } as base64 WebP
  const r = await page.evaluate(
    async (srcUrl, isPdf, base) => {
      const toWebp = (canvas, maxW, q) => {
        const s = Math.min(1, maxW / canvas.width);
        const c = document.createElement("canvas");
        c.width = Math.round(canvas.width * s);
        c.height = Math.round(canvas.height * s);
        const g = c.getContext("2d");
        g.imageSmoothingQuality = "high";
        g.drawImage(canvas, 0, 0, c.width, c.height);
        return c.toDataURL("image/webp", q).split(",")[1];
      };
      let canvas;
      if (isPdf) {
        const pdfjsLib = await import(base + "/pdfjs/pdf.min.mjs");
        pdfjsLib.GlobalWorkerOptions.workerSrc = base + "/pdfjs/pdf.worker.min.mjs";
        const doc = await pdfjsLib.getDocument(srcUrl).promise;
        const pg = await doc.getPage(1);
        const vp = pg.getViewport({ scale: 2 });
        canvas = document.createElement("canvas");
        canvas.width = vp.width;
        canvas.height = vp.height;
        const g = canvas.getContext("2d");
        g.fillStyle = "#fff";
        g.fillRect(0, 0, canvas.width, canvas.height);
        await pg.render({ canvasContext: g, viewport: vp }).promise;
      } else {
        const img = new Image();
        img.src = srcUrl;
        await img.decode();
        canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        canvas.getContext("2d").drawImage(img, 0, 0);
      }
      return {
        thumb: toWebp(canvas, 560, 0.82),
        full: isPdf ? null : toWebp(canvas, 1800, 0.86),
        w: canvas.width,
        h: canvas.height,
      };
    },
    srcUrl,
    isPdf,
    base
  );
  const thumb = path.join(out, `${c.slug}-thumb.webp`);
  await writeFile(thumb, Buffer.from(r.thumb, "base64"));
  let href;
  if (isPdf) {
    await copyFile(path.join(src, c.file), path.join(out, `${c.slug}.pdf`));
    href = `/certificates/${c.slug}.pdf`;
  } else {
    await writeFile(path.join(out, `${c.slug}.webp`), Buffer.from(r.full, "base64"));
    href = `/certificates/${c.slug}.webp`;
  }
  results.push({ slug: c.slug, href, thumb: `/certificates/${c.slug}-thumb.webp`, ratio: +(r.w / r.h).toFixed(3) });
  console.log("ok", c.slug, `${r.w}x${r.h}`);
}

await browser.close();
server.close();
console.log(JSON.stringify(results, null, 1));
