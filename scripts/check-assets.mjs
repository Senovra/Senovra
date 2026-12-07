/**
 * Lists every Cloudinary slot in src/config/cloudinary-assets.ts and whether
 * a link has been pasted. Run with:  npm run check:assets
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const file = join(root, "src", "config", "cloudinary-assets.ts");
const lines = readFileSync(file, "utf8").split(/\r?\n/);

const slots = [];
const notes = [];
let project = null;

for (const line of lines) {
  const header = line.match(/^ {4}(?:"([\w-]+)"|(\w+)):\s*\{\s*$/);
  if (header) {
    project = header[1] ?? header[2];
    continue;
  }
  if (/^ {2}\w+:\s*\{\s*$/.test(line)) project = null;

  if (/gallery:\s*emptyGallery\(/.test(line)) {
    notes.push(`${project}: gallery uses emptyGallery(...). Replace it with your own list to add gallery images.`);
    continue;
  }

  if (line.includes("`")) continue; // helper function lines, not real slots

  const match = line.match(/(?:(\w+):\s*)?\{\s*src:\s*"([^"]*)"/);
  if (match) {
    const key = match[1] ?? "gallery item";
    slots.push({ name: project ? `${project} > ${key}` : key, raw: match[2].trim() });
  }
}

function extractUrl(raw) {
  const fromSnippet = raw.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
  return (fromSnippet ? fromSnippet[1] : raw).trim();
}

let filled = 0;
const width = Math.max(...slots.map((slot) => slot.name.length), 10) + 2;

console.log("\nSENOVRA: Cloudinary asset check\n");
for (const slot of slots) {
  const url = extractUrl(slot.raw);
  let status = "EMPTY";
  if (url) {
    status = /^https:\/\/res\.cloudinary\.com\//i.test(url) ? "OK" : "CHECK (not a Cloudinary link)";
    if (status === "OK") filled += 1;
  }
  console.log(`  ${status.startsWith("OK") ? "[x]" : "[ ]"} ${slot.name.padEnd(width)} ${status}`);
}

console.log(`\n${filled} of ${slots.length} slots filled.`);
if (notes.length) {
  console.log("\nNotes:");
  for (const note of new Set(notes)) console.log(`  - ${note}`);
}
console.log("\nEmpty slots show a designed fallback on the site, so nothing breaks.\n");