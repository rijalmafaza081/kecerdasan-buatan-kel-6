import { createServer } from "node:http";
import { mkdir } from "node:fs/promises";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(ROOT, "data");
const DB_PATH = path.join(DATA_DIR, "peluang.db");
const PORT = Number(process.env.PORT || 3000);
const VERIFIED_ON = "2026-11-30";

await mkdir(DATA_DIR, { recursive: true });
const db = new DatabaseSync(DB_PATH);
db.exec("PRAGMA foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sources (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    url TEXT NOT NULL,
    description TEXT,
    verified_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS opportunities (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Magang', 'Lomba', 'Beasiswa')),
    organizer TEXT NOT NULL,
    location TEXT NOT NULL,
    mode TEXT,
    deadline TEXT,
    posted TEXT NOT NULL,
    description TEXT NOT NULL,
    tags TEXT NOT NULL DEFAULT '[]',
    source TEXT NOT NULL,
    source_url TEXT,
    verified INTEGER NOT NULL DEFAULT 0,
    verified_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS suggestions (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Magang', 'Lomba', 'Beasiswa')),
    organizer TEXT NOT NULL,
    location TEXT NOT NULL,
    deadline TEXT,
    source_url TEXT,
    description TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

function hashPassword(password, salt = randomBytes(16).toString("hex")) {
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, hash] = String(stored).split(":");
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

function seed() {
  const adminUsername = process.env.ADMIN_USER || "admin";
  const adminPassword = process.env.ADMIN_PASSWORD || "semarang2026";
  const existing = db.prepare("SELECT id FROM users WHERE username = ?").get(adminUsername);
  if (!existing) {
    db.prepare("INSERT INTO users (username, password_hash) VALUES (?, ?)").run(
      adminUsername,
      hashPassword(adminPassword),
    );
    console.log(`Admin dibuat: ${adminUsername} / ${adminPassword}`);
  }

  const sourceCount = db.prepare("SELECT COUNT(*) AS n FROM sources").get().n;
  if (sourceCount === 0) {
    const insert = db.prepare(
      "INSERT INTO sources (name, url, description, verified_at) VALUES (?, ?, ?, ?)",
    );
    [
      ["MagangHub Kemnaker", "https://maganghub.kemnaker.go.id/", "Portal resmi Program Pemagangan Nasional Kemnaker RI.", VERIFIED_ON],
      ["Disnaker Kota Semarang", "https://disnaker.semarangkota.go.id/", "Lowongan kerja, JOFEGA Semar, AYOkerjo, dan SIAPkerja.", VERIFIED_ON],
      ["Portal Karir Undip", "https://undip.ac.id/karir/", "Informasi karir dan magang mahasiswa/alumni Universitas Diponegoro.", VERIFIED_ON],
      ["Universitas Negeri Semarang", "https://unnes.ac.id/", "Pengumuman, beasiswa, dan call for papers resmi UNNES.", VERIFIED_ON],
      ["Kemdiktisaintek RI", "https://kemdiktisaintek.go.id/", "Program prioritas kementerian, termasuk Beasiswa Garuda.", VERIFIED_ON],
      ["Beasiswa Kemdiktisaintek", "https://beasiswa.kemdiktisaintek.go.id/", "Portal beasiswa dan pendaftaran program kementerian.", VERIFIED_ON],
      ["KNB Kemdiktisaintek", "https://knb.kemdiktisaintek.go.id/", "Portal resmi Kemitraan Negara Berkembang (KNB).", VERIFIED_ON],
      ["Bank Indonesia", "https://www.bi.go.id/", "Cek menu Pendidikan → Beasiswa untuk program Bank Indonesia.", VERIFIED_ON],
    ].forEach((row) => insert.run(...row));
  }

  const opportunityCount = db.prepare("SELECT COUNT(*) AS n FROM opportunities").get().n;
  if (opportunityCount === 0) {
    const insert = db.prepare(`
      INSERT INTO opportunities
        (id, title, category, organizer, location, mode, deadline, posted, description, tags, source, source_url, verified, verified_at)
      VALUES
        (@id, @title, @category, @organizer, @location, @mode, @deadline, @posted, @description, @tags, @source, @source_url, @verified, @verified_at)
    `);

    const seeds = [
      {
        id: "maganghub-3b-2026",
        title: "MagangHub Batch 3B 2026 — Pendaftaran Peserta",
        category: "Magang",
        organizer: "Kementerian Ketenagakerjaan RI",
        location: "Nasional",
        mode: "Hybrid",
        deadline: "2026-12-01",
        posted: "2026-11-30",
        description: "Portal resmi Kemnaker untuk Program Pemagangan Nasional. Batch 3B: pendaftaran peserta 23 Nov–1 Des 2026, rekrutmen 2–10 Des, seleksi 11 Des, dan 1st day magang 14 Des 2026. Uang saku setara UMK, BPJS Ketenagakerjaan, sertifikat Kemnaker, serta sertifikasi BNSP gratis.",
        tags: ["Batch 3B", "Fresh graduate", "UMK", "BNSP"],
        source: "MagangHub Kemnaker",
        source_url: "https://maganghub.kemnaker.go.id/",
        verified: 1,
        verified_at: VERIFIED_ON,
      },
      {
        id: "disnaker-semarang-loker",
        title: "Lowongan Kerja & Informasi Magang Disnaker Semarang",
        category: "Magang",
        organizer: "Dinas Tenaga Kerja Kota Semarang",
        location: "Semarang",
        mode: "Onsite",
        deadline: null,
        posted: "2026-11-30",
        description: "Kanal resmi Disnaker Kota Semarang memuat JOFEGA Semar, AYOkerjo, dan SIAPkerja. Cocok untuk memantau lowongan dan informasi magang dari instansi serta mitra lokal Semarang.",
        tags: ["JOFEGA", "AYOkerjo", "SIAPkerja", "Berkala"],
        source: "Disnaker Kota Semarang",
        source_url: "https://disnaker.semarangkota.go.id/",
        verified: 1,
        verified_at: VERIFIED_ON,
      },
      {
        id: "undip-karir",
        title: "Portal Karir Universitas Diponegoro",
        category: "Magang",
        organizer: "Universitas Diponegoro",
        location: "Semarang",
        mode: "Hybrid",
        deadline: null,
        posted: "2026-11-30",
        description: "Halaman Karir Undip mengarahkan mahasiswa dan alumni ke portal karir kampus untuk lowongan, magang, dan informasi pengembangan karier.",
        tags: ["Kampus", "Semarang", "Berkala"],
        source: "Universitas Diponegoro",
        source_url: "https://undip.ac.id/karir/",
        verified: 1,
        verified_at: VERIFIED_ON,
      },
      {
        id: "knb-2026-unnes",
        title: "KNB Scholarship 2026 di UNNES",
        category: "Beasiswa",
        organizer: "Universitas Negeri Semarang · KNB Kemdiktisaintek",
        location: "Semarang",
        mode: "Onsite",
        deadline: "2026-03-31",
        posted: "2026-01-28",
        description: "Beasiswa penuh dari Pemerintah Indonesia untuk mahasiswa internasional dari negara berkembang di UNNES. 57 program studi; pendaftaran 2 Feb–31 Mar 2026, seleksi 4–22 Mei, pengumuman 19 Jun, keberangkatan 24–31 Agu 2026. Status: arsip.",
        tags: ["KNB", "International", "Full funded", "Arsip"],
        source: "UNNES",
        source_url: "https://unnes.ac.id/knb-2026-unnes/",
        verified: 1,
        verified_at: VERIFIED_ON,
      },
      {
        id: "knb-portal",
        title: "Portal Pendaftaran KNB Scholarship",
        category: "Beasiswa",
        organizer: "Kemdiktisaintek RI",
        location: "Nasional",
        mode: "Online",
        deadline: null,
        posted: "2026-11-30",
        description: "Portal resmi pendaftaran Kemitraan Negara Berkembang (KNB). Pantau menu Application, Infographics, Requirements, dan Announcement untuk gelombang berikutnya.",
        tags: ["KNB", "Pendaftaran", "Berkala"],
        source: "KNB Kemdiktisaintek",
        source_url: "https://knb.kemdiktisaintek.go.id/",
        verified: 1,
        verified_at: VERIFIED_ON,
      },
      {
        id: "doktor-penyelesaian-studi-2026",
        title: "Beasiswa Program Doktor Penyelesaian Studi 2026",
        category: "Beasiswa",
        organizer: "Kemdiktisaintek · PPAPT",
        location: "Nasional",
        mode: "Online",
        deadline: "2026-11-11",
        posted: "2026-11-04",
        description: "Bantuan pembiayaan lumsum bagi dosen aktif PTN/PTS yang sedang menempuh S3 di dalam atau luar negeri. Pendaftaran 4–11 Nov 2026, seleksi 12–19 Nov, pengumuman 23 Nov 2026. Status: periode selesai; pantau portal untuk tahun berikutnya.",
        tags: ["Dosen", "S3", "Lumsum", "Arsip"],
        source: "Beasiswa Kemdiktisaintek",
        source_url: "https://beasiswa.kemdiktisaintek.go.id/",
        verified: 1,
        verified_at: VERIFIED_ON,
      },
      {
        id: "beasiswa-garuda",
        title: "Beasiswa Garuda",
        category: "Beasiswa",
        organizer: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
        location: "Nasional",
        mode: "Online",
        deadline: null,
        posted: "2026-11-30",
        description: "Program prioritas Kemdiktisaintek. Informasi dan pembaruan diumumkan melalui portal resmi kementerian pada menu Program Prioritas → Beasiswa Garuda.",
        tags: ["Program prioritas", "Nasional", "Berkala"],
        source: "Kemdiktisaintek RI",
        source_url: "https://kemdiktisaintek.go.id/",
        verified: 1,
        verified_at: VERIFIED_ON,
      },
      {
        id: "icconsist-2025-arsip",
        title: "Call for Papers ICCONSIST 2025 — Arsip",
        category: "Lomba",
        organizer: "Fakultas Hukum Universitas Negeri Semarang",
        location: "Semarang",
        mode: "Hybrid",
        deadline: "2025-06-14",
        posted: "2025-05-20",
        description: "The 3rd International Conference on Law, Conservation, and Sustainable Development dengan tema 'Legal Reform towards Golden Indonesia 2045 Vision'. Batas abstract 14 Jun 2025, konferensi 24–25 Jun 2025. Status: arsip.",
        tags: ["Call for papers", "Hukum", "Arsip"],
        source: "UNNES",
        source_url: "https://unnes.ac.id/call-for-papers-the-3rd-icconsist-2025-en/",
        verified: 1,
        verified_at: VERIFIED_ON,
      },
      {
        id: "unnes-pengumuman",
        title: "Pengumuman & Call for Papers UNNES",
        category: "Lomba",
        organizer: "Universitas Negeri Semarang",
        location: "Semarang",
        mode: "Online",
        deadline: null,
        posted: "2026-11-30",
        description: "Kanal pengumuman resmi UNNES memuat informasi call for papers, kompetisi, dan program mahasiswa. Pantau secara berkala untuk ajang terbaru.",
        tags: ["Call for papers", "Kampus", "Berkala"],
        source: "UNNES",
        source_url: "https://unnes.ac.id/",
        verified: 1,
        verified_at: VERIFIED_ON,
      },
      {
        id: "undip-pengumuman",
        title: "Pengumuman & Event Universitas Diponegoro",
        category: "Lomba",
        organizer: "Universitas Diponegoro",
        location: "Semarang",
        mode: "Hybrid",
        deadline: null,
        posted: "2026-11-30",
        description: "Halaman Berita dan Pengumuman Undip memuat event, summer course, dan aktivitas kompetisi tingkat kampus. Cek secara berkala untuk pendaftaran terbaru.",
        tags: ["Event kampus", "Semarang", "Berkala"],
        source: "Universitas Diponegoro",
        source_url: "https://undip.ac.id/",
        verified: 1,
        verified_at: VERIFIED_ON,
      },
    ];

    for (const item of seeds) {
      insert.run({ ...item, tags: JSON.stringify(item.tags) });
    }
  }
}

seed();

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

function sendJson(res, status, payload, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...headers,
  });
  res.end(JSON.stringify(payload));
}

async function readJson(req) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1_000_000) throw new Error("Payload terlalu besar");
  }
  if (!raw) return {};
  return JSON.parse(raw);
}

function parseCookies(req) {
  const header = req.headers.cookie || "";
  const result = {};
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key) result[key] = decodeURIComponent(rest.join("="));
  }
  return result;
}

function currentUser(req) {
  const token = parseCookies(req).ps_session;
  if (!token) return null;
  const row = db.prepare(`
    SELECT u.id, u.username FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token = ? AND s.expires_at > ?
  `).get(token, Date.now());
  return row || null;
}

function requireAdmin(req, res) {
  const user = currentUser(req);
  if (!user) {
    sendJson(res, 401, { ok: false, error: "Silakan masuk sebagai admin." });
    return null;
  }
  return user;
}

function normalizeDate(value) {
  if (!value || typeof value !== "string") return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : value;
}

function normalizeTags(value) {
  if (Array.isArray(value)) return value.map((tag) => String(tag).trim()).filter(Boolean).slice(0, 8);
  if (typeof value !== "string") return [];
  return value.split(",").map((tag) => tag.trim()).filter(Boolean).slice(0, 8);
}

function normalizeUrl(value) {
  if (!value || typeof value !== "string") return "";
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function opportunityToJson(row) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    organizer: row.organizer,
    location: row.location,
    mode: row.mode || "",
    deadline: row.deadline || null,
    posted: row.posted,
    description: row.description,
    tags: JSON.parse(row.tags || "[]"),
    source: row.source,
    sourceUrl: row.source_url || "",
    verified: Boolean(row.verified),
    verifiedAt: row.verified_at || null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function validateOpportunity(input, partial = false) {
  const result = {};
  const required = ["title", "category", "organizer", "location", "description", "source"];
  for (const field of required) {
    if (!partial || field in input) {
      if (typeof input[field] !== "string" || !input[field].trim()) {
        throw new Error(`Field ${field} wajib diisi.`);
      }
      result[field] = input[field].trim().slice(0, 500);
    }
  }
  if ("category" in result && !["Magang", "Lomba", "Beasiswa"].includes(result.category)) {
    throw new Error("Kategori harus Magang, Lomba, atau Beasiswa.");
  }
  if ("deadline" in input) {
    if (input.deadline && !normalizeDate(input.deadline)) throw new Error("Format deadline tidak valid.");
    result.deadline = normalizeDate(input.deadline);
  }
  if ("mode" in input) result.mode = String(input.mode || "").trim().slice(0, 60);
  if ("tags" in input) result.tags = normalizeTags(input.tags);
  if ("sourceUrl" in input) result.sourceUrl = normalizeUrl(input.sourceUrl);
  if ("verified" in input) result.verified = input.verified ? 1 : 0;
  if ("verifiedAt" in input) result.verifiedAt = normalizeDate(input.verifiedAt);
  if (result.verified && !result.verifiedAt) result.verifiedAt = new Date().toISOString().slice(0, 10);
  if (!partial && !("posted" in input)) result.posted = new Date().toISOString().slice(0, 10);
  return result;
}

async function handleApi(req, res, pathname) {
  if (pathname === "/api/health" && req.method === "GET") {
    return sendJson(res, 200, { ok: true, service: "peluanghub", time: new Date().toISOString() });
  }

  if (pathname === "/api/opportunities" && req.method === "GET") {
    const rows = db.prepare("SELECT * FROM opportunities ORDER BY updated_at DESC, title ASC").all();
    return sendJson(res, 200, { ok: true, data: rows.map(opportunityToJson) });
  }

  if (pathname === "/api/sources" && req.method === "GET") {
    const rows = db.prepare("SELECT name, url, description, verified_at FROM sources ORDER BY name ASC").all();
    return sendJson(res, 200, { ok: true, data: rows });
  }

  if (pathname === "/api/auth/me" && req.method === "GET") {
    const user = currentUser(req);
    return sendJson(res, 200, { ok: true, authenticated: Boolean(user), user });
  }

  if (pathname === "/api/auth/login" && req.method === "POST") {
    const body = await readJson(req);
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    const row = db.prepare("SELECT id, username, password_hash FROM users WHERE username = ?").get(username);
    if (!row || !verifyPassword(password, row.password_hash)) {
      return sendJson(res, 401, { ok: false, error: "Username atau password salah." });
    }
    const token = randomBytes(32).toString("hex");
    db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(Date.now());
    db.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)").run(
      token,
      row.id,
      Date.now() + 7 * 24 * 60 * 60 * 1000,
    );
    return sendJson(
      res,
      200,
      { ok: true, user: { id: row.id, username: row.username } },
      { "Set-Cookie": `ps_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800` },
    );
  }

  if (pathname === "/api/auth/logout" && req.method === "POST") {
    const token = parseCookies(req).ps_session;
    if (token) db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
    return sendJson(res, 200, { ok: true }, { "Set-Cookie": "ps_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0" });
  }

  if (pathname === "/api/suggestions" && req.method === "POST") {
    const body = await readJson(req);
    const fields = ["title", "category", "organizer", "location", "description"];
    for (const field of fields) {
      if (typeof body[field] !== "string" || !body[field].trim()) {
        return sendJson(res, 400, { ok: false, error: `Field ${field} wajib diisi.` });
      }
    }
    if (!["Magang", "Lomba", "Beasiswa"].includes(body.category)) {
      return sendJson(res, 400, { ok: false, error: "Kategori tidak valid." });
    }
    const id = `sugg-${Date.now()}-${randomBytes(3).toString("hex")}`;
    db.prepare(`
      INSERT INTO suggestions (id, title, category, organizer, location, deadline, source_url, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      body.title.trim().slice(0, 160),
      body.category,
      body.organizer.trim().slice(0, 160),
      body.location.trim().slice(0, 100),
      normalizeDate(body.deadline),
      normalizeUrl(body.sourceUrl),
      body.description.trim().slice(0, 1000),
    );
    return sendJson(res, 201, { ok: true, message: "Usulan terkirim dan menunggu tinjauan admin." });
  }

  if (!pathname.startsWith("/api/")) return false;

  const admin = requireAdmin(req, res);
  if (!admin) return true;

  if (pathname === "/api/suggestions" && req.method === "GET") {
    const rows = db.prepare("SELECT * FROM suggestions ORDER BY created_at DESC").all();
    return sendJson(res, 200, { ok: true, data: rows });
  }

  const suggestionMatch = pathname.match(/^\/api\/suggestions\/([^/]+)$/);
  if (suggestionMatch && req.method === "PATCH") {
    const body = await readJson(req);
    const id = suggestionMatch[1];
    const row = db.prepare("SELECT * FROM suggestions WHERE id = ?").get(id);
    if (!row) return sendJson(res, 404, { ok: false, error: "Usulan tidak ditemukan." });

    if (body.action === "reject") {
      db.prepare("UPDATE suggestions SET status = 'rejected' WHERE id = ?").run(id);
      return sendJson(res, 200, { ok: true, message: "Usulan ditolak." });
    }

    if (body.action === "approve") {
      const newId = `opp-${Date.now()}-${randomBytes(3).toString("hex")}`;
      db.prepare(`
        INSERT INTO opportunities
          (id, title, category, organizer, location, mode, deadline, posted, description, tags, source, source_url, verified, verified_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, NULL)
      `).run(
        newId,
        row.title,
        row.category,
        row.organizer,
        row.location,
        "",
        row.deadline,
        new Date().toISOString().slice(0, 10),
        row.description,
        JSON.stringify(["Usulan pembaca"]),
        row.organizer,
        row.source_url || "",
      );
      db.prepare("UPDATE suggestions SET status = 'approved' WHERE id = ?").run(id);
      return sendJson(res, 200, { ok: true, message: "Usulan disetujui dan ditambahkan ke peluang.", id: newId });
    }

    return sendJson(res, 400, { ok: false, error: "Aksi tidak dikenal." });
  }

  if (pathname === "/api/opportunities" && req.method === "POST") {
    const body = await readJson(req);
    let values;
    try {
      values = validateOpportunity(body);
    } catch (error) {
      return sendJson(res, 400, { ok: false, error: error.message });
    }
    const id = `opp-${Date.now()}-${randomBytes(3).toString("hex")}`;
    const tags = values.tags || [];
    delete values.tags;
    db.prepare(`
      INSERT INTO opportunities
        (id, title, category, organizer, location, mode, deadline, posted, description, tags, source, source_url, verified, verified_at)
      VALUES (@id, @title, @category, @organizer, @location, @mode, @deadline, @posted, @description, @tags, @source, @source_url, @verified, @verified_at)
    `).run({
      id,
      ...values,
      mode: values.mode || "",
      deadline: values.deadline || null,
      source_url: values.sourceUrl || "",
      verified: values.verified || 0,
      verified_at: values.verified ? values.verifiedAt || new Date().toISOString().slice(0, 10) : null,
      tags: JSON.stringify(tags),
    });
    return sendJson(res, 201, { ok: true, id, message: "Peluang ditambahkan." });
  }

  const opportunityMatch = pathname.match(/^\/api\/opportunities\/([^/]+)$/);
  if (opportunityMatch) {
    const id = opportunityMatch[1];

    if (req.method === "PUT") {
      const existing = db.prepare("SELECT * FROM opportunities WHERE id = ?").get(id);
      if (!existing) return sendJson(res, 404, { ok: false, error: "Peluang tidak ditemukan." });
      const body = await readJson(req);
      let values;
      try {
        values = validateOpportunity(body, true);
      } catch (error) {
        return sendJson(res, 400, { ok: false, error: error.message });
      }
      const merged = {
        ...opportunityToJson(existing),
        ...values,
      };
      const fields = [
        "title", "category", "organizer", "location", "mode", "deadline", "description",
        "source", "sourceUrl", "verified", "verifiedAt",
      ];
      const setSql = fields.map((field) => {
        const column = field === "sourceUrl" ? "source_url" : field === "verifiedAt" ? "verified_at" : field;
        return `${column} = @${column}`;
      }).join(", ");
      const params = {
        id,
        title: merged.title,
        category: merged.category,
        organizer: merged.organizer,
        location: merged.location,
        mode: merged.mode || "",
        deadline: merged.deadline || null,
        description: merged.description,
        source: merged.source,
        source_url: merged.sourceUrl || "",
        verified: merged.verified ? 1 : 0,
        verified_at: merged.verified ? merged.verifiedAt || new Date().toISOString().slice(0, 10) : null,
        tags: JSON.stringify(merged.tags || []),
      };
      db.prepare(`UPDATE opportunities SET ${setSql}, tags = @tags, updated_at = CURRENT_TIMESTAMP WHERE id = @id`).run(params);
      return sendJson(res, 200, { ok: true, message: "Peluang diperbarui." });
    }

    if (req.method === "DELETE") {
      const result = db.prepare("DELETE FROM opportunities WHERE id = ?").run(id);
      if (!result.changes) return sendJson(res, 404, { ok: false, error: "Peluang tidak ditemukan." });
      return sendJson(res, 200, { ok: true, message: "Peluang dihapus." });
    }
  }

  return sendJson(res, 404, { ok: false, error: "Endpoint tidak ditemukan." });
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname;

    const handled = await handleApi(req, res, pathname);
    if (handled !== false) return;

    const staticEntry = STATIC_FILES[pathname];
    if (!staticEntry) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Halaman tidak ditemukan.");
    }

    const [filename, contentType] = staticEntry;
    const content = await readFile(path.join(ROOT, filename));
    res.writeHead(200, { "Content-Type": contentType, "Cache-Control": "no-cache" });
    res.end(content);
  } catch (error) {
    console.error(error);
    if (!res.headersSent) {
      sendJson(res, error instanceof SyntaxError ? 400 : 500, {
        ok: false,
        error: error instanceof SyntaxError ? "JSON tidak valid." : "Terjadi kesalahan pada server.",
      });
    } else {
      res.end();
    }
  }
});

server.listen(PORT, () => {
  console.log(`PeluangHub berjalan di http://localhost:${PORT}`);
  console.log(`Panel admin: http://localhost:${PORT}/admin`);
});
