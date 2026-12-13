# PeluangHub

Portal informasi **magang, lomba, dan beasiswa** untuk mahasiswa di Semarang dan sekitarnya. Full-stack dengan **database Postgres (Neon)** dan **panel admin**, siap deploy ke **Vercel**.

## Stack

- **Backend:** Node.js — API functions (`api/`), tanpa framework
- **Database:** PostgreSQL (Neon), driver `pg`
- **Frontend:** HTML + CSS + JavaScript vanilla
- **Deploy:** Vercel (serverless functions + static hosting)

## Struktur

```
peluanghub/
├── api/[...path].js     # Entry serverless Vercel (catch-all /api/*)
├── lib/
│   ├── db.js            # Koneksi Postgres, skema, seed data awal
│   ├── handler.js       # Semua route API (auth, CRUD, usulan)
│   └── security.js      # Hash password & token sesi
├── scripts/init-db.js   # Inisialisasi tabel + data awal
├── server.js            # Server lokal (dev) — pakai handler yang sama
├── index.html · styles.css · script.js   # Halaman publik
├── admin.html · admin.css · admin.js     # Panel admin
├── vercel.json
└── .env.example
```

## Setup database (Neon)

Cara cepat dengan Neon CLI (menautkan project + menulis kredensial):

```bash
neon login
neon init -y --agent opencode --org-id <org-id> --project-id <project-id>
```

`neon init` menulis kredensial ke **`.env.local`**, membuat **`neon.ts`**, serta memasang skill & MCP. File `.env.local` dan `.neon` sudah di-`.gitignore`.

Alternatif manual:

1. Buat project di [neon.tech](https://neon.tech).
2. Buka **Connect** → pilih **Pooled connection** → salin.
3. Salin `.env.example` jadi `.env`, isi `DATABASE_URL` (plus `ADMIN_USER`/`ADMIN_PASSWORD`).

> Script npm otomatis memuat `.env` lalu `.env.local` (lewat `--env-file-if-exists`), jadi variabel tidak perlu di-export manual.

## Menjalankan lokal

```bash
npm install
npm run db:init   # buat tabel + data awal (8 sumber, 10 peluang)
npm start
```

Buka:

- Publik: `http://localhost:3000`
- Admin: `http://localhost:3000/admin`
- Health: `http://localhost:3000/api/health`

Login admin default: `admin` / `semarang2026` (bisa diganti lewat `ADMIN_USER` & `ADMIN_PASSWORD` sebelum `npm run db:init`).

> Tanpa `DATABASE_URL`, halaman publik tetap tampil memakai data cadangan di browser, tetapi login admin dan penyimpanan data tidak berfungsi.

## Deploy ke Vercel

1. Push project ini ke GitHub (sudah ada di repo `kecerdasan-buatan-kel-6`, folder `peluanghub/`).
2. Di [vercel.com](https://vercel.com) → **Add New Project** → import repo tersebut.
3. **Penting:** set **Root Directory** = `peluanghub`.
4. Tambahkan **Environment Variables** (file `.env.local` **tidak** ikut ter-deploy, jadi isi manual atau pakai integrasi Neon ↔ Vercel):
   - `DATABASE_URL` → connection string Neon (pooled)
   - `ADMIN_USER` → username admin
   - `ADMIN_PASSWORD` → password admin
5. **Deploy**. Setelah selesai, jalankan sekali `npm run db:init` dari komputer (dengan `DATABASE_URL` yang sama) **atau** biarkan skema dibuat otomatis saat request API pertama.
6. Buka URL `*.vercel.app`, panel admin di `/admin`.

Skema & data awal juga dibuat otomatis (idempotent) pada request API pertama, jadi deploy tetap jalan meski lupa `db:init`.

## Deploy ke Render (alternatif tanpa serverless)

1. Login [render.com](https://render.com) memakai GitHub.
2. **New +** → **Blueprint** → pilih repo `kecerdasan-buatan-kel-6` (root repo berisi `render.yaml`).
3. Isi env yang diminta: `DATABASE_URL` (Neon pooled), `ADMIN_PASSWORD`.
4. **Apply** — Render menjalankan `npm install` lalu `npm start` (Node 22, free plan, Singapore).
5. Buka `https://peluanghub.onrender.com` (sesuai nama service) dan `/admin`.

Tanpa Blueprint, buat **Web Service** manual dengan Root Directory `peluanghub`, Build `npm install`, Start `npm start`.

## API

| Method | Endpoint | Akses | Keterangan |
| --- | --- | --- | --- |
| GET | `/api/health` | publik | Status server & konfigurasi DB |
| GET | `/api/opportunities` | publik | Daftar peluang |
| GET | `/api/sources` | publik | Daftar sumber resmi |
| POST | `/api/suggestions` | publik | Kirim usulan pembaca |
| POST | `/api/auth/login` | publik | Login admin |
| POST | `/api/auth/logout` | publik | Logout |
| GET | `/api/auth/me` | publik | Cek sesi |
| GET | `/api/suggestions` | admin | Daftar usulan |
| PATCH | `/api/suggestions/:id` | admin | Setujui / tolak usulan |
| POST | `/api/opportunities` | admin | Tambah peluang |
| PUT | `/api/opportunities/:id` | admin | Edit peluang |
| DELETE | `/api/opportunities/:id` | admin | Hapus peluang |

## Sumber resmi terverifikasi (dicek 30 Nov 2026)

MagangHub Kemnaker · Disnaker Kota Semarang · Portal Karir Undip · UNNES · Kemdiktisaintek RI · Beasiswa Kemdiktisaintek · KNB Kemdiktisaintek · Bank Indonesia.

Entri berlabel **Arsip** (mis. KNB 2026, ICCONSIST 2025) ditampilkan sebagai referensi karena periodenya sudah lewat.

## Catatan keamanan

Autentikasi memakai cookie `HttpOnly` + `SameSite=Lax` (otomatis `Secure` di Vercel), password di-hash `scrypt`, sesi disimpan di database. Untuk produksi publik, tambahkan rate limiting, CSRF token, dan audit log.
