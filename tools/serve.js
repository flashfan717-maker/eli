// A tiny static server for development: npm start
import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("..", import.meta.url)), port = process.env.PORT || 8080;
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
http.createServer(async (q, s) => {
  try {
    const p = normalize(decodeURIComponent(new URL(q.url, "http://x").pathname));
    const f = join(root, p.endsWith(sep) ? p + "index.html" : p);
    if (!f.startsWith(root) || p.includes(`${sep}.`)) throw 0;
    const b = await readFile(f);
    s.writeHead(200, { "content-type": T[extname(f)] || "application/octet-stream", "cache-control": "no-cache" }).end(b);
  } catch { s.writeHead(404).end("Not found"); }
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`));
