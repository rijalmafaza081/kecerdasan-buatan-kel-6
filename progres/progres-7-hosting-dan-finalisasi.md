# Progres 7 — Hosting, Domain & Finalisasi

**Tanggal:** 1 Desember 2026
**Status:** ✅ Selesai

## Tujuan
Menerbitkan website ke internet dan merapikan tampilan agar siap dipakai.

## Yang dikerjakan
- Deploy ke **Vercel** beserta fungsi `api/` (serverless).
- Memakai domain bersih: **https://kostkampus.vercel.app** (tanpa nama kelompok).
- Mengisi environment variable Midtrans di Vercel:
  - `MIDTRANS_SERVER_KEY`
  - `MIDTRANS_CLIENT_KEY`
  - `MIDTRANS_IS_PRODUCTION=false` (sandbox)
- Merapikan teks halaman agar terasa seperti situs bisnis, bukan tugas kelas.
- Memperbaiki endpoint cek status (host `api.*`) dan penanganan transaksi yang belum tercatat.
- Menambahkan README deployment dan dokumentasi progres.

## Hasil
Website online dan gateway Midtrans sandbox aktif.
Cek status: **https://kostkampus.vercel.app/api/config** → `"enabled": true`.

## File terkait
- [`web-pencarian-kost/README.md`](../web-pencarian-kost/README.md)
- [`web-pencarian-kost/api/status.js`](../web-pencarian-kost/api/status.js)

## Commit
- `9656fb6` — Dokumentasi link live Vercel
- `b257b6a` — Tampilan situs bisnis (hapus branding kelas)
- `5790c74` — Perbaikan cek status transaksi
