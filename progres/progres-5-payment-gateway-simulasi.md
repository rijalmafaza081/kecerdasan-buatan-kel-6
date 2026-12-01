# Progres 5 — Payment Gateway (Simulasi)

**Tanggal:** 28 November 2026
**Status:** ✅ Selesai

## Tujuan
Menambahkan alur booking dan pembayaran sebelum memakai gateway sungguhan.

## Yang dikerjakan
- Membuat dialog booking: data penyewa, pilihan metode, ringkasan tagihan.
- Menambahkan metode pembayaran: Virtual Account (BCA/BNI), QRIS, e-wallet (GoPay/OVO), dan kartu.
- Membuat halaman pembayaran tiruan beserta instruksi.
- Menyimpan riwayat pesanan di `localStorage`.

## Hasil
Alur checkout bisa dicoba ujung ke ujung tanpa uang nyata.

## File terkait
- [`web-pencarian-kost/script.js`](../web-pencarian-kost/script.js) — checkout dan riwayat pesanan.
- [`web-pencarian-kost/index.html`](../web-pencarian-kost/index.html) — dialog booking.

## Commit
- `ac759fc` — Tambah payment gateway simulasi
