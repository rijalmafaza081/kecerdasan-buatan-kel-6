# Progres 6 — Integrasi Midtrans (Gateway Sungguhan)

**Tanggal:** 28 November 2026
**Status:** ✅ Selesai

## Tujuan
Mengganti simulasi dengan payment gateway sungguhan (Midtrans Snap).

## Yang dikerjakan
- Menambahkan backend serverless di folder `api/`:
  - `config.js` — mengirim status gateway dan client key ke browser
  - `create-transaction.js` — membuat transaksi Snap
  - `status.js` — mengecek status transaksi
  - `webhook.js` — menerima notifikasi dan memverifikasi signature SHA512
- Menyimpan **server key** di environment variable (tidak pernah masuk ke browser).
- Frontend menampilkan popup Snap dan mengecek status tiap 15 detik.
- Tetap ada fallback simulasi jika API belum tersedia.

## Hasil
Pembayaran diproses oleh Midtrans; website hanya menerima token dan status.

## File terkait
- [`web-pencarian-kost/api/`](../web-pencarian-kost/api)
- [`web-pencarian-kost/vercel.json`](../web-pencarian-kost/vercel.json)
- [`web-pencarian-kost/.env.example`](../web-pencarian-kost/.env.example)

## Commit
- `9d5b926` — Integrasi Midtrans Snap sungguhan
