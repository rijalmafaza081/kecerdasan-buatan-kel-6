import pg from "pg";
import { hashPassword } from "./security.js";

const VERIFIED_ON = "2026-11-30";
const connectionString =
  process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL || "";

let pool = null;

export function isConfigured() {
  return Boolean(connectionString);
}

export function getPool() {
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL belum diset. Buat database Neon lalu isi DATABASE_URL di environment.",
    );
  }
  if (!pool) {
    const isLocal = /localhost|127\.0\.0\.1/.test(connectionString);
    pool = new pg.Pool({
      connectionString,
      max: 1,
      ssl: isLocal ? undefined : { rejectUnauthorized: false },
      idleTimeoutMillis: 10_000,
    });
  }
  return pool;
}

export async function query(text, params = []) {
  return getPool().query(text, params);
}

const SOURCES = [
  ["MagangHub Kemnaker", "https://maganghub.kemnaker.go.id/", "Portal resmi Program Pemagangan Nasional Kemnaker RI.", VERIFIED_ON],
  ["Disnaker Kota Semarang", "https://disnaker.semarangkota.go.id/", "Lowongan kerja, JOFEGA Semar, AYOkerjo, dan SIAPkerja.", VERIFIED_ON],
  ["Portal Karir Undip", "https://undip.ac.id/karir/", "Informasi karir dan magang mahasiswa/alumni Universitas Diponegoro.", VERIFIED_ON],
  ["Universitas Negeri Semarang", "https://unnes.ac.id/", "Pengumuman, beasiswa, dan call for papers resmi UNNES.", VERIFIED_ON],
  ["Kemdiktisaintek RI", "https://kemdiktisaintek.go.id/", "Program prioritas kementerian, termasuk Beasiswa Garuda.", VERIFIED_ON],
  ["Beasiswa Kemdiktisaintek", "https://beasiswa.kemdiktisaintek.go.id/", "Portal beasiswa dan pendaftaran program kementerian.", VERIFIED_ON],
  ["KNB Kemdiktisaintek", "https://knb.kemdiktisaintek.go.id/", "Portal resmi Kemitraan Negara Berkembang (KNB).", VERIFIED_ON],
  ["Bank Indonesia", "https://www.bi.go.id/", "Cek menu Pendidikan \u2192 Beasiswa untuk program Bank Indonesia.", VERIFIED_ON],
];

const OPPORTUNITIES = [
  {
    id: "maganghub-3b-2026",
    title: "MagangHub Batch 3B 2026 \u2014 Pendaftaran Peserta",
    category: "Magang",
    organizer: "Kementerian Ketenagakerjaan RI",
    location: "Nasional",
    mode: "Hybrid",
    deadline: "2026-12-01",
    posted: "2026-11-30",
    description:
      "Portal resmi Kemnaker untuk Program Pemagangan Nasional. Batch 3B: pendaftaran peserta 23 Nov\u20131 Des 2026, rekrutmen 2\u201310 Des, seleksi 11 Des, dan 1st day magang 14 Des 2026. Uang saku setara UMK, BPJS Ketenagakerjaan, sertifikat Kemnaker, serta sertifikasi BNSP gratis.",
    tags: ["Batch 3B", "Fresh graduate", "UMK", "BNSP"],
    source: "MagangHub Kemnaker",
    sourceUrl: "https://maganghub.kemnaker.go.id/",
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
    description:
      "Kanal resmi Disnaker Kota Semarang memuat JOFEGA Semar, AYOkerjo, dan SIAPkerja. Cocok untuk memantau lowongan dan informasi magang dari instansi serta mitra lokal Semarang.",
    tags: ["JOFEGA", "AYOkerjo", "SIAPkerja", "Berkala"],
    source: "Disnaker Kota Semarang",
    sourceUrl: "https://disnaker.semarangkota.go.id/",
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
    description:
      "Halaman Karir Undip mengarahkan mahasiswa dan alumni ke portal karir kampus untuk lowongan, magang, dan informasi pengembangan karier.",
    tags: ["Kampus", "Semarang", "Berkala"],
    source: "Universitas Diponegoro",
    sourceUrl: "https://undip.ac.id/karir/",
  },
  {
    id: "knb-2026-unnes",
    title: "KNB Scholarship 2026 di UNNES",
    category: "Beasiswa",
    organizer: "Universitas Negeri Semarang \u00b7 KNB Kemdiktisaintek",
    location: "Semarang",
    mode: "Onsite",
    deadline: "2026-03-31",
    posted: "2026-01-28",
    description:
      "Beasiswa penuh dari Pemerintah Indonesia untuk mahasiswa internasional dari negara berkembang di UNNES. 57 program studi; pendaftaran 2 Feb\u201331 Mar 2026, seleksi 4\u201322 Mei, pengumuman 19 Jun, keberangkatan 24\u201331 Agu 2026. Status: arsip.",
    tags: ["KNB", "International", "Full funded", "Arsip"],
    source: "UNNES",
    sourceUrl: "https://unnes.ac.id/knb-2026-unnes/",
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
    description:
      "Portal resmi pendaftaran Kemitraan Negara Berkembang (KNB). Pantau menu Application, Infographics, Requirements, dan Announcement untuk gelombang berikutnya.",
    tags: ["KNB", "Pendaftaran", "Berkala"],
    source: "KNB Kemdiktisaintek",
    sourceUrl: "https://knb.kemdiktisaintek.go.id/",
  },
  {
    id: "doktor-penyelesaian-studi-2026",
    title: "Beasiswa Program Doktor Penyelesaian Studi 2026",
    category: "Beasiswa",
    organizer: "Kemdiktisaintek \u00b7 PPAPT",
    location: "Nasional",
    mode: "Online",
    deadline: "2026-11-11",
    posted: "2026-11-04",
    description:
      "Bantuan pembiayaan lumsum bagi dosen aktif PTN/PTS yang sedang menempuh S3 di dalam atau luar negeri. Pendaftaran 4\u201311 Nov 2026, seleksi 12\u201319 Nov, pengumuman 23 Nov 2026. Status: periode selesai; pantau portal untuk tahun berikutnya.",
    tags: ["Dosen", "S3", "Lumsum", "Arsip"],
    source: "Beasiswa Kemdiktisaintek",
    sourceUrl: "https://beasiswa.kemdiktisaintek.go.id/",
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
    description:
      "Program prioritas Kemdiktisaintek. Informasi dan pembaruan diumumkan melalui portal resmi kementerian pada menu Program Prioritas \u2192 Beasiswa Garuda.",
    tags: ["Program prioritas", "Nasional", "Berkala"],
    source: "Kemdiktisaintek RI",
    sourceUrl: "https://kemdiktisaintek.go.id/",
  },
  {
    id: "icconsist-2025-arsip",
    title: "Call for Papers ICCONSIST 2025 \u2014 Arsip",
    category: "Lomba",
    organizer: "Fakultas Hukum Universitas Negeri Semarang",
    location: "Semarang",
    mode: "Hybrid",
    deadline: "2025-06-14",
    posted: "2025-05-20",
    description:
      "The 3rd International Conference on Law, Conservation, and Sustainable Development dengan tema 'Legal Reform towards Golden Indonesia 2045 Vision'. Batas abstract 14 Jun 2025, konferensi 24\u201325 Jun 2025. Status: arsip.",
    tags: ["Call for papers", "Hukum", "Arsip"],
    source: "UNNES",
    sourceUrl: "https://unnes.ac.id/call-for-papers-the-3rd-icconsist-2025-en/",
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
    description:
      "Kanal pengumuman resmi UNNES memuat informasi call for papers, kompetisi, dan program mahasiswa. Pantau secara berkala untuk ajang terbaru.",
    tags: ["Call for papers", "Kampus", "Berkala"],
    source: "UNNES",
    sourceUrl: "https://unnes.ac.id/",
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
    description:
      "Halaman Berita dan Pengumuman Undip memuat event, summer course, dan aktivitas kompetisi tingkat kampus. Cek secara berkala untuk pendaftaran terbaru.",
    tags: ["Event kampus", "Semarang", "Berkala"],
    source: "Universitas Diponegoro",
    sourceUrl: "https://undip.ac.id/",
  },
];

async function createTables() {
  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
  await query(`
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at BIGINT NOT NULL
    )
  `);
  await query(`
    CREATE TABLE IF NOT EXISTS sources (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      url TEXT NOT NULL,
      description TEXT,
      verified_at TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
  await query(`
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
      tags JSONB NOT NULL DEFAULT '[]'::jsonb,
      source TEXT NOT NULL,
      source_url TEXT,
      verified BOOLEAN NOT NULL DEFAULT false,
      verified_at TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
  await query(`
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
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
}

async function seed() {
  const adminUsername = process.env.ADMIN_USER || "admin";
  const adminPassword = process.env.ADMIN_PASSWORD || "semarang2026";
  await query(
    "INSERT INTO users (username, password_hash) VALUES ($1, $2) ON CONFLICT (username) DO NOTHING",
    [adminUsername, hashPassword(adminPassword)],
  );

  // Bila ADMIN_PASSWORD diset eksplisit (mis. di dashboard hosting), jadikan
  // sumber kebenaran: sinkronkan hash-nya agar password di env selalu berlaku.
  if (process.env.ADMIN_PASSWORD) {
    await query("UPDATE users SET password_hash = $1 WHERE username = $2", [
      hashPassword(adminPassword),
      adminUsername,
    ]);
  }

  for (const [name, url, description, verifiedAt] of SOURCES) {
    await query(
      `INSERT INTO sources (name, url, description, verified_at)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (name) DO NOTHING`,
      [name, url, description, verifiedAt],
    );
  }

  for (const item of OPPORTUNITIES) {
    await query(
      `INSERT INTO opportunities
         (id, title, category, organizer, location, mode, deadline, posted, description, tags, source, source_url, verified, verified_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11, $12, $13, $14)
       ON CONFLICT (id) DO NOTHING`,
      [
        item.id,
        item.title,
        item.category,
        item.organizer,
        item.location,
        item.mode,
        item.deadline,
        item.posted,
        item.description,
        JSON.stringify(item.tags),
        item.source,
        item.sourceUrl,
        true,
        VERIFIED_ON,
      ],
    );
  }
}

let initPromise = null;

/**
 * Pastikan skema & data awal ada. Aman dipanggil berkali-kali
 * (idempotent lewat CREATE TABLE IF NOT EXISTS + ON CONFLICT).
 */
export function ensureSchema() {
  if (!isConfigured()) {
    return Promise.reject(new Error("DATABASE_URL belum diset."));
  }
  if (!initPromise) {
    initPromise = (async () => {
      await createTables();
      await seed();
    })().catch((error) => {
      initPromise = null;
      throw error;
    });
  }
  return initPromise;
}
