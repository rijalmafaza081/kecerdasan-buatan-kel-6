import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import handler from "./lib/handler.js";
import { isConfigured } from "./lib/db.js";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);

const STATIC_FILES = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/styles.css": ["styles.css", "text/css; charset=utf-8"],
  "/script.js": ["script.js", "text/javascript; charset=utf-8"],
  "/admin": ["admin.html", "text/html; charset=utf-8"],
  "/admin.html": ["admin.html", "text/html; charset=utf-8"],
  "/admin.js": ["admin.js", "text/javascript; charset=utf-8"],
  "/admin.css": ["admin.css", "text/css; charset=utf-8"],
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname;

    if (pathname === "/api" || pathname.startsWith("/api/")) {
      return handler(req, res);
    }

    const entry = STATIC_FILES[pathname];
    if (!entry) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Halaman tidak ditemukan.");
    }

    const [filename, contentType] = entry;
    const content = await readFile(path.join(ROOT, filename));
    res.writeHead(200, { "Content-Type": contentType, "Cache-Control": "no-cache" });
    res.end(content);
  } catch (error) {
    console.error(error);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ ok: false, error: "Terjadi kesalahan pada server." }));
    } else {
      res.end();
    }
  }
});

server.listen(PORT, () => {
  console.log(`PeluangHub berjalan di http://localhost:${PORT}`);
  console.log(`Panel admin: http://localhost:${PORT}/admin`);
  if (!isConfigured()) {
    console.log("PERINGATAN: DATABASE_URL belum diset. Endpoint API akan error sampai database Neon dikonfigurasi.");
  }
});
