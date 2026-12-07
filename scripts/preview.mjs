/**
 * Serves the production build (the "out" folder) on your own computer so you
 * can check it exactly as it will appear on GitHub Pages. No downloads needed.
 *
 *   npm run build
 *   npm run preview      then open http://localhost:4000
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("../out", import.meta.url)));
const port = Number(process.env.PORT) || 4000;

if (!existsSync(root)) {
  console.error('\nThe "out" folder does not exist yet. Run  npm run build  first.\n');
  process.exit(1);
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".map": "application/json; charset=utf-8",
};

async function exists(path) {
  try {
    return await stat(path);
  } catch {
    return null;
  }
}

/** Finds the file for a URL: exact file, folder/index.html, or name.html. */
async function resolveFile(pathname) {
  const file = join(root, decodeURIComponent(pathname));
  if (!file.startsWith(root)) return null; // never serve anything outside "out"

  const info = await exists(file);
  if (info?.isFile()) return file;
  if (info?.isDirectory()) {
    const index = join(file, "index.html");
    if (await exists(index)) return index;
  }
  if (await exists(`${file}.html`)) return `${file}.html`;
  return null;
}

const server = createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url ?? "/", "http://localhost");
    let file = await resolveFile(pathname);
    let status = 200;

    if (!file) {
      file = join(root, "404.html");
      status = 404;
    }

    const body = await readFile(file);
    response.writeHead(status, {
      "Content-Type": types[extname(file).toLowerCase()] ?? "application/octet-stream",
      "Cache-Control": "no-store",
    });
    response.end(body);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
});

server.listen(port, () => {
  console.log(`\nSenovra production preview running at  http://localhost:${port}\nPress Ctrl + C to stop.\n`);
});