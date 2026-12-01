# KostKampus — Midtrans Snap (gateway sungguhan)

Website tugas Kelompok 6 ini punya dua mode pembayaran:

- **Simulasi** — dipakai jika server API belum tersedia (misalnya dibuka lewat `htmlpreview` atau `file://`). Tidak ada uang nyata.
- **Midtrans sungguhan** — aktif otomatis jika environment variable Midtrans sudah diisi di hosting. Mode awal = **sandbox**; ubah ke production setelah akun dan domain disetujui Midtrans.

> 🔐 Server key **tidak pernah** dikirim ke browser. Frontend hanya menerima client key dari `/api/config`.

## Link live

- Website: **https://kostkampus-kel6.vercel.app**
- Cek status gateway: **https://kostkampus-kel6.vercel.app/api/config**

Saat ini `enabled: false` (masih mode simulasi). Isi environment variable Midtrans di Vercel seperti pada langkah di bawah, lalu deploy ulang untuk mengaktifkan pembayaran sungguhan.

## Struktur API

| File | Fungsi |
|---|---|
| `api/config.js` | Mengirim status gateway + client key ke browser |
| `api/create-transaction.js` | Membuat transaksi Snap, mengembalikan `token` + `orderId` |
| `api/status.js` | Mengambil status transaksi terbaru dari Midtrans |
| `api/webhook.js` | Menerima notifikasi Midtrans, memverifikasi SHA512 signature |

## Deploy ke Vercel

1. Push folder `web-pencarian-kost` ke GitHub (sudah dilakukan).
2. Di Vercel → **Add New → Project** → pilih repo `kecerdasan-buatan-kel-6`.
3. Set **Root Directory** = `web-pencarian-kost`.
4. Framework preset: **Other**, Build Command kosong, Output Directory = `.`.
5. Di **Project Settings → Environment Variables**, isi:

```text
MIDTRANS_SERVER_KEY = SB-Mid-server-...
MIDTRANS_CLIENT_KEY = SB-Mid-client-...
MIDTRANS_IS_PRODUCTION = false
```

6. Deploy ulang agar env variable terbaca.
7. Buka `/api/config`. Jika `enabled: true`, gateway sungguhan sudah aktif.

## Setelan di Midtrans Dashboard (Sandbox)

1. Settings → **Configuration** → isi **Notification URL** dengan
   `https://kostkampus-kel6.vercel.app/api/webhook`
2. Settings → **Configuration** → tambahkan `kostkampus-kel6.vercel.app` di **Allowed Domains** (untuk Snap popup).
3. Settings → **Access Keys** → salin Server Key & Client Key sandbox ke environment variable.
4. Lakukan transaksi uji dari website. Status bisa dilihat di dashboard Midtrans.
5. Untuk production: ganti key production, daftarkan domain, lalu set `MIDTRANS_IS_PRODUCTION=true`.

## Catatan penting

- Riwayat pesanan disimpan di `localStorage` browser. Status terbaru ditarik ulang dari `/api/status` setiap 15 detik saat halaman checkout atau riwayat dibuka.
- Webhook saat ini hanya **verifikasi + log**. Untuk penyimpanan permanen, sambungkan `api/webhook.js` ke database (Supabase/Firebase/MySQL) dan simpan `order_id`, `status`, dan `gross_amount`.
- Jangan pernah menaruh Server Key di `index.html`, `script.js`, atau file lain yang dikirim ke browser.
- Data kos di website masih contoh untuk keperluan tugas.
