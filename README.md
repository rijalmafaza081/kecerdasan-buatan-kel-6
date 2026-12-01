# Kecerdasan Buatan — Kelompok 6

## KostKampus — Pencarian Kos & Booking Online di Jawa Tengah

Website untuk membantu mahasiswa menemukan kos di Jawa Tengah: bisa mencari, memfilter,
membandingkan, menyimpan favorit, dan melakukan booking dengan pembayaran online.

🔗 **Demo live:** https://kostkampus.vercel.app
💳 **Pembayaran:** Midtrans **Sandbox** (mode pengujian, tidak ada uang nyata)
📦 **Status:** selesai dan sudah online

---

## Daftar Progres

| Progres | Judul | Fokus | Commit |
|---|---|---|---|
| 1 | [Analisis Masalah](progres/progres-1-analisis-masalah.md) | Riset masalah mahasiswa | `e536f8b` |
| 2 | [Prototipe Website](progres/progres-2-prototipe-website.md) | Versi pertama HTML/CSS/JS | `4af4497` |
| 3 | [Cakupan Jawa Tengah](progres/progres-3-cakupan-jawa-tengah.md) | Data dan filter kota | `7b778a0` |
| 4 | [Desain Ulang & Fitur](progres/progres-4-desain-ulang-dan-fitur.md) | Pencarian, filter, favorit | `d0a0bbc` |
| 5 | [Payment Gateway (Simulasi)](progres/progres-5-payment-gateway-simulasi.md) | Checkout dan riwayat pesanan | `ac759fc` |
| 6 | [Integrasi Midtrans](progres/progres-6-integrasi-midtrans.md) | Snap, API serverless, webhook | `9d5b926` |
| 7 | [Hosting & Finalisasi](progres/progres-7-hosting-dan-finalisasi.md) | Vercel, domain, perbaikan | `5790c74` |

Penjelasan lengkap tiap tahap ada di folder [`progres/`](progres).

---

## Struktur Repository

```text
.
├── README.md                  Halaman utama (file ini)
├── progres/                   Dokumentasi progres 1–7
├── docs/
│   └── analisis-masalah/      Tulisan masalah tiap anggota (progres 1)
├── web-pencarian-kost/        Aplikasi utama
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── api/                   Backend serverless Midtrans
│   └── README.md              Panduan deploy & Midtrans
└── peluanghub/                Proyek latihan tambahan (arsip, bukan bagian KostKampus)
```

---

## Fitur Utama

- Pencarian kos berdasarkan nama atau kota
- Filter kota, tipe (putra/putri/campur), budget, dan fasilitas
- Urutan berdasarkan rekomendasi, harga, jarak, atau rating
- Simpan kos favorit tanpa perlu akun
- Tambah data kos sendiri (tersimpan di browser)
- Booking dengan data penyewa dan ringkasan tagihan
- Pembayaran online via Midtrans Snap (VA, QRIS, e-wallet, kartu)
- Riwayat pesanan dan pengecekan status transaksi

---

## Teknologi

| Bagian | Teknologi |
|---|---|
| Frontend | HTML, CSS, JavaScript (tanpa framework) |
| Backend | Vercel Serverless Functions (Node.js) |
| Pembayaran | Midtrans Snap API |
| Hosting | Vercel |
| Penyimpanan | `localStorage` (favorit & riwayat pesanan) |

---

## Menjalankan Secara Lokal

Paling mudah, buka `web-pencarian-kost/index.html` di browser.
Website otomatis memakai **mode simulasi** karena API tidak tersedia.

Untuk menjalankan beserta backend Midtrans:

```bash
cd web-pencarian-kost
npx vercel dev
```

Lalu isi environment variable sesuai [`.env.example`](web-pencarian-kost/.env.example).

> 🔐 Server key Midtrans hanya disimpan di environment variable hosting.
> Tidak ada key yang ditulis di kode atau dikirim ke browser.

---

## Anggota Kelompok 6

1. Rijal
2. Rizqi
3. Fikrul
4. Hafidh
5. Egy

---

## Catatan

- Data kos di website masih **data contoh** untuk keperluan tugas.
- Pembayaran memakai **Midtrans Sandbox**, sehingga tidak ada transaksi uang nyata.
- Untuk mode production, ganti key Midtrans dan set `MIDTRANS_IS_PRODUCTION=true`.
