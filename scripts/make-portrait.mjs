// Removes the background from a photo for the ASCII hero portrait.
//   node scripts/make-portrait.mjs [input] [output]
// Defaults: public/photo.jpg -> public/portrait.png
// Runs locally with @imgly/background-removal-node (no upload).
// The hero component crops the cut-out to head and shoulders by itself.
import { removeBackground } from "@imgly/background-removal-node";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const [inArg, outArg] = process.argv.slice(2);
const input = path.resolve(inArg ?? "public/photo.jpg");
const output = path.resolve(outArg ?? "public/portrait.png");

const buf = await readFile(input);
const type = /\.png$/i.test(input) ? "image/png" : /\.webp$/i.test(input) ? "image/webp" : "image/jpeg";
console.log("Removing background from", input);
const blob = await removeBackground(new Blob([buf], { type }), {
  model: "medium",
  output: { format: "image/png" },
});
await writeFile(output, Buffer.from(await blob.arrayBuffer()));
console.log("Saved", output);
