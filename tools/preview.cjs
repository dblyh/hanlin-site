const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { extname, resolve, sep } = require("node:path");

const root = resolve(__dirname, "..");
const port = Number(process.argv[2] || 4173);
const types = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".json": "application/json",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".pdf": "application/pdf",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    if (pathname.split(/[\\/]/).some((segment) => segment.startsWith("."))) throw new Error();
    const file = resolve(root, "." + (pathname.endsWith("/") ? pathname + "index.html" : pathname));
    const type = types[extname(file)];
    if (!file.startsWith(root + sep) || !type) throw new Error();
    const bytes = await readFile(file);
    response.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" });
    response.end(bytes);
  } catch {
    // like Vercel: unknown paths get the site's 404 page
    const page = await readFile(resolve(root, "404.html")).catch(() => null);
    if (page) response.writeHead(404, { "Content-Type": types[".html"] }).end(page);
    else response.writeHead(404).end("Not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}/`));
