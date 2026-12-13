import { randomBytes } from "node:crypto";
import { ensureSchema, isConfigured, query } from "./db.js";
import { sessionToken, verifyPassword } from "./security.js";

const SESSION_MAX_AGE = 7 * 24 * 60 * 60; // detik
const CATEGORIES = ["Magang", "Lomba", "Beasiswa"];

function today() {
  return new Date().toISOString().slice(0, 10);
}

function sendJson(res, status, payload, headers = {}) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
  res.end(JSON.stringify(payload));
}

async function readJson(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "string") return req.body.trim() ? JSON.parse(req.body) : {};
    if (Buffer.isBuffer(req.body)) {
      const text = req.body.toString("utf8");
      return text.trim() ? JSON.parse(text) : {};
    }
    if (typeof req.body === "object") return req.body;
  }
  if (req.method === "GET" || req.method === "DELETE") return {};
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1_000_000) throw new Error("Payload terlalu besar");
  }
  if (!raw.trim()) return {};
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

function getPathname(req) {
  let pathname = "/";
  try {
    pathname = new URL(req.url || "/", "http://localhost").pathname;
  } catch {
    pathname = "/";
  }
  if (!pathname.startsWith("/api") && req.query && req.query.path) {
    const segments = req.query.path;
    pathname = `/api/${Array.isArray(segments) ? segments.join("/") : segments}`;
  }
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

async function currentUser(req) {
  const token = parseCookies(req).ps_session;
  if (!token) return null;
  const { rows } = await query(
    `SELECT u.id, u.username
       FROM sessions s
       JOIN users u ON u.id = s.user_id
      WHERE s.token = $1 AND s.expires_at > $2`,
    [token, Date.now()],
  );
  return rows[0] || null;
}

function cookieHeader(token, maxAge) {
  const secure = process.env.VERCEL || process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `ps_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${secure}`;
}

function normalizeDate(value) {
  if (!value || typeof value !== "string") return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : value;
}

function normalizeTags(value) {
  if (Array.isArray(value)) {
    return value.map((tag) => String(tag).trim()).filter(Boolean).slice(0, 8);
  }
  if (typeof value !== "string") return [];
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 8);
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
  let tags = [];
  if (Array.isArray(row.tags)) tags = row.tags;
  else if (typeof row.tags === "string") {
    try {
      tags = JSON.parse(row.tags);
    } catch {
      tags = [];
    }
  }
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
    tags,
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
  if ("category" in result && !CATEGORIES.includes(result.category)) {
    throw new Error("Kategori harus Magang, Lomba, atau Beasiswa.");
  }
  if ("deadline" in input) {
    if (input.deadline && !normalizeDate(input.deadline)) {
      throw new Error("Format deadline tidak valid.");
    }
    result.deadline = normalizeDate(input.deadline);
  }
  if ("mode" in input) result.mode = String(input.mode || "").trim().slice(0, 60);
  if ("tags" in input) result.tags = normalizeTags(input.tags);
  if ("sourceUrl" in input) result.sourceUrl = normalizeUrl(input.sourceUrl);
  if ("verified" in input) result.verified = Boolean(input.verified);
  if ("verifiedAt" in input) result.verifiedAt = normalizeDate(input.verifiedAt);
  if ("posted" in input) result.posted = normalizeDate(input.posted) || today();
  if (!partial && !("posted" in input)) result.posted = today();
  return result;
}

async function insertOpportunity(values, { verified = false } = {}) {
  const id = `opp-${Date.now()}-${randomBytes(3).toString("hex")}`;
  const tags = Array.isArray(values.tags) ? values.tags : [];
  const isVerified = Boolean(values.verified ?? verified);
  const verifiedAt = isVerified ? values.verifiedAt || today() : null;
  await query(
    `INSERT INTO opportunities
       (id, title, category, organizer, location, mode, deadline, posted, description, tags, source, source_url, verified, verified_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11,$12,$13,$14)`,
    [
      id,
      values.title,
      values.category,
      values.organizer,
      values.location,
      values.mode || "",
      values.deadline || null,
      values.posted || today(),
      values.description,
      JSON.stringify(tags),
      values.source,
      values.sourceUrl || "",
      isVerified,
      verifiedAt,
    ],
  );
  return id;
}

async function handleApi(req, res, pathname) {
  if (pathname === "/api/health" && req.method === "GET") {
    return sendJson(res, 200, {
      ok: true,
      service: "peluanghub",
      dbConfigured: isConfigured(),
      time: new Date().toISOString(),
    });
  }

  if (!isConfigured()) {
    return sendJson(res, 503, {
      ok: false,
      error:
        "Database belum dikonfigurasi. Set DATABASE_URL (Neon/Postgres) di environment, lalu jalankan ulang.",
    });
  }

  await ensureSchema();

  if (pathname === "/api/opportunities" && req.method === "GET") {
    const { rows } = await query(
      "SELECT * FROM opportunities ORDER BY updated_at DESC, title ASC",
    );
    return sendJson(res, 200, { ok: true, data: rows.map(opportunityToJson) });
  }

  if (pathname === "/api/sources" && req.method === "GET") {
    const { rows } = await query(
      "SELECT name, url, description, verified_at FROM sources ORDER BY name ASC",
    );
    return sendJson(res, 200, { ok: true, data: rows });
  }

  if (pathname === "/api/auth/me" && req.method === "GET") {
    const user = await currentUser(req);
    return sendJson(res, 200, { ok: true, authenticated: Boolean(user), user });
  }

  if (pathname === "/api/auth/login" && req.method === "POST") {
    const body = await readJson(req);
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    const { rows } = await query(
      "SELECT id, username, password_hash FROM users WHERE username = $1",
      [username],
    );
    const row = rows[0];
    if (!row || !verifyPassword(password, row.password_hash)) {
      return sendJson(res, 401, { ok: false, error: "Username atau password salah." });
    }
    const token = sessionToken();
    await query("DELETE FROM sessions WHERE expires_at <= $1", [Date.now()]);
    await query("INSERT INTO sessions (token, user_id, expires_at) VALUES ($1, $2, $3)", [
      token,
      row.id,
      Date.now() + SESSION_MAX_AGE * 1000,
    ]);
    return sendJson(
      res,
      200,
      { ok: true, user: { id: row.id, username: row.username } },
      { "Set-Cookie": cookieHeader(token, SESSION_MAX_AGE) },
    );
  }

  if (pathname === "/api/auth/logout" && req.method === "POST") {
    const token = parseCookies(req).ps_session;
    if (token) await query("DELETE FROM sessions WHERE token = $1", [token]);
    return sendJson(res, 200, { ok: true }, { "Set-Cookie": cookieHeader("", 0) });
  }

  if (pathname === "/api/suggestions" && req.method === "POST") {
    const body = await readJson(req);
    for (const field of ["title", "category", "organizer", "location", "description"]) {
      if (typeof body[field] !== "string" || !body[field].trim()) {
        return sendJson(res, 400, { ok: false, error: `Field ${field} wajib diisi.` });
      }
    }
    if (!CATEGORIES.includes(body.category)) {
      return sendJson(res, 400, { ok: false, error: "Kategori tidak valid." });
    }
    const id = `sugg-${Date.now()}-${randomBytes(3).toString("hex")}`;
    await query(
      `INSERT INTO suggestions (id, title, category, organizer, location, deadline, source_url, description)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [
        id,
        body.title.trim().slice(0, 160),
        body.category,
        body.organizer.trim().slice(0, 160),
        body.location.trim().slice(0, 100),
        normalizeDate(body.deadline),
        normalizeUrl(body.sourceUrl),
        body.description.trim().slice(0, 1000),
      ],
    );
    return sendJson(res, 201, {
      ok: true,
      message: "Usulan terkirim dan menunggu tinjauan admin.",
    });
  }

  const admin = await currentUser(req);
  if (!admin) {
    return sendJson(res, 401, { ok: false, error: "Silakan masuk sebagai admin." });
  }

  if (pathname === "/api/suggestions" && req.method === "GET") {
    const { rows } = await query("SELECT * FROM suggestions ORDER BY created_at DESC");
    return sendJson(res, 200, { ok: true, data: rows });
  }

  const suggestionMatch = pathname.match(/^\/api\/suggestions\/([^/]+)$/);
  if (suggestionMatch && req.method === "PATCH") {
    const id = decodeURIComponent(suggestionMatch[1]);
    const body = await readJson(req);
    const { rows } = await query("SELECT * FROM suggestions WHERE id = $1", [id]);
    const row = rows[0];
    if (!row) return sendJson(res, 404, { ok: false, error: "Usulan tidak ditemukan." });

    if (body.action === "reject") {
      await query("UPDATE suggestions SET status = 'rejected' WHERE id = $1", [id]);
      return sendJson(res, 200, { ok: true, message: "Usulan ditolak." });
    }

    if (body.action === "approve") {
      const newId = await insertOpportunity(
        {
          title: row.title,
          category: row.category,
          organizer: row.organizer,
          location: row.location,
          mode: "",
          deadline: row.deadline,
          posted: today(),
          description: row.description,
          tags: ["Usulan pembaca"],
          source: row.organizer,
          sourceUrl: row.source_url || "",
        },
        { verified: false },
      );
      await query("UPDATE suggestions SET status = 'approved' WHERE id = $1", [id]);
      return sendJson(res, 200, {
        ok: true,
        message: "Usulan disetujui dan ditambahkan ke peluang.",
        id: newId,
      });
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
    const id = await insertOpportunity(values);
    return sendJson(res, 201, { ok: true, id, message: "Peluang ditambahkan." });
  }

  const opportunityMatch = pathname.match(/^\/api\/opportunities\/([^/]+)$/);
  if (opportunityMatch) {
    const id = decodeURIComponent(opportunityMatch[1]);

    if (req.method === "PUT") {
      const { rows } = await query("SELECT * FROM opportunities WHERE id = $1", [id]);
      const existing = rows[0];
      if (!existing) {
        return sendJson(res, 404, { ok: false, error: "Peluang tidak ditemukan." });
      }
      const body = await readJson(req);
      let values;
      try {
        values = validateOpportunity(body, true);
      } catch (error) {
        return sendJson(res, 400, { ok: false, error: error.message });
      }
      const merged = { ...opportunityToJson(existing), ...values };
      const isVerified = Boolean(merged.verified);
      const verifiedAt = isVerified ? merged.verifiedAt || today() : null;
      await query(
        `UPDATE opportunities SET
           title = $2, category = $3, organizer = $4, location = $5, mode = $6,
           deadline = $7, posted = $8, description = $9, tags = $10::jsonb,
           source = $11, source_url = $12, verified = $13, verified_at = $14,
           updated_at = now()
         WHERE id = $1`,
        [
          id,
          merged.title,
          merged.category,
          merged.organizer,
          merged.location,
          merged.mode || "",
          merged.deadline || null,
          merged.posted || today(),
          merged.description,
          JSON.stringify(Array.isArray(merged.tags) ? merged.tags : []),
          merged.source,
          merged.sourceUrl || "",
          isVerified,
          verifiedAt,
        ],
      );
      return sendJson(res, 200, { ok: true, message: "Peluang diperbarui." });
    }

    if (req.method === "DELETE") {
      const result = await query("DELETE FROM opportunities WHERE id = $1", [id]);
      if (!result.rowCount) {
        return sendJson(res, 404, { ok: false, error: "Peluang tidak ditemukan." });
      }
      return sendJson(res, 200, { ok: true, message: "Peluang dihapus." });
    }
  }

  return sendJson(res, 404, { ok: false, error: "Endpoint tidak ditemukan." });
}

/** Handler universal untuk Node http (lokal) dan Vercel serverless. */
export default async function handler(req, res) {
  try {
    const pathname = getPathname(req);
    await handleApi(req, res, pathname);
  } catch (error) {
    console.error(error);
    if (!res.headersSent) {
      const isBadJson = error instanceof SyntaxError;
      sendJson(res, isBadJson ? 400 : 500, {
        ok: false,
        error: isBadJson
          ? "JSON tidak valid."
          : error.message || "Terjadi kesalahan pada server.",
      });
    } else {
      res.end();
    }
  }
}
