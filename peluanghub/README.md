# PeluangHub (Full-stack)

Portal informasi **magang, lomba, dan beasiswa** untuk mahasiswa di Semarang dan sekitarnya. Data tersimpan di **SQLite**, dengan panel admin untuk mengelola peluang dan meninjau usulan pembaca.

## Menjalankan

Butuh Node.js 22.5+ (direkomendasikan Node 26+) karena memakai modul bawaan `node:sqlite`. Tidak ada dependency npm yang perlu dipasang.

```bash
node server.js
```

Lalu buka:

- Situs publik: `http://localhost:3000`
- Panel admin: `http://localhost:3000/admin`
- Health check: `http://localhost:3000/api/health`

Login admin default:

```
username: admin
password: semarang2026
```

Ganti kredensial lewat variabel lingkungan:

```powershell
$env:ADMIN_USER = "adminbaru"
$env:ADMIN_PASSWORD = "passwordkuat"
node server.js
```

Port bisa diubah dengan `$env:PORT = 4000`.

## Fitur

### Publik
- Pencarian, filter kategori/lokasi/status, dan pengurutan deadline.
- Detail peluang, tautan ke sumber resmi, dan penanda "Sumber resmi" untuk data terverifikasi.
- Simpan peluang di browser (`localStorage`).
- Kirim usulan informasi; masuk ke antrean admin (bukan langsung tampil).
- Tema terang/gelap dan tampilan responsif.

### Admin
- Tambah, edit, dan hapus peluang.
- Tandai peluang sebagai terverifikasi.
- Tinjau usulan pembaca: setujui (langsung jadi peluang) atau tolak.
- Lihat daftar sumber resmi beserta tanggal pengecekan.
- Statistik ringkas di dashboard.

## API

| Method | Endpoint | Keterangan |
| --- | --- | --- |
| GET | `/api/opportunities` | Daftar peluang (publik) |
| GET | `/api/sources` | Daftar sumber resmi (publik) |
| GET | `/api/health` | Status server |
| POST | `/api/suggestions` | Kirim usulan (publik) |
| POST | `/api/auth/login` | Login admin |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Cek sesi |
| GET | `/api/suggestions` | Daftar usulan (admin) |
| PATCH | `/api/suggestions/:id` | Setujui/tolak usulan (admin) |
| POST | `/api/opportunities` | Tambah peluang (admin) |
| PUT | `/api/opportunities/:id` | Edit peluang (admin) |
| DELETE | `/api/opportunities/:id` | Hapus peluang (admin) |

## Database

File database dibuat otomatis di `data/peluang.db` saat server pertama kali berjalan. Tabel: `users`, `sessions`, `sources`, `opportunities`, `suggestions`.

Untuk mengembalikan data awal, matikan server lalu hapus `data/peluang.db`, kemudian jalankan ulang `node server.js`.

## Sumber resmi yang sudah diverifikasi

Dicek pada **30 November 2026** dan ditanam di tabel `sources`:

1. [MagangHub Kemnaker](https://maganghub.kemnaker.go.id/) — Program Pemagangan Nasional Batch 3B 2026.
2. [Disnaker Kota Semarang](https://disnaker.semarangkota.go.id/) — JOFEGA Semar, AYOkerjo, SIAPkerja.
3. [Portal Karir Undip](https://undip.ac.id/karir/) — lowongan dan magang mahasiswa/alumni.
4. [Universitas Negeri Semarang](https://unnes.ac.id/) — pengumuman, beasiswa, dan call for papers.
5. [Kemdiktisaintek RI](https://kemdiktisaintek.go.id/) — program prioritas, termasuk Beasiswa Garuda.
6. [Beasiswa Kemdiktisaintek](https://beasiswa.kemdiktisaintek.go.id/) — portal beasiswa kementerian.
7. [KNB Kemdiktisaintek](https://knb.kemdiktisaintek.go.id/) — portal Kemitraan Negara Berkembang.
8. [Bank Indonesia](https://www.bi.go.id/) — cek menu Pendidikan → Beasiswa.

Data awal juga memuat entri berstatus **Arsip** (misalnya KNB 2026 dan ICCONSIST 2025) agar pengunjung bisa melihat contoh informasi lama yang sudah ditutup.

## Catatan keamanan

Autentikasi memakai cookie `HttpOnly` + `SameSite=Lax`, kata sandi di-hash dengan `scrypt`, dan sesi disimpan di database. Ini cocok untuk demo/intranet. Untuk produksi publik, tambahkan HTTPS, rate limiting, CSRF token, dan panel audit sebelum dipakai luas.
