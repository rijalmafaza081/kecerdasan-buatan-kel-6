// Ambil status transaksi terbaru langsung dari Midtrans (menggunakan server key).
function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
}

function normalize(transactionStatus, fraudStatus = "") {
  if (transactionStatus === "settlement" || (transactionStatus === "capture" && fraudStatus === "accept")) return "paid";
  if (["expire", "cancel", "deny"].includes(transactionStatus)) return "expired";
  return "pending";
}

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Metode tidak diizinkan" });

  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) return res.status(503).json({ error: "Midtrans belum dikonfigurasi di server" });

  const orderId = String(req.query?.orderId || "");
  if (!/^[A-Za-z0-9_-]{6,80}$/.test(orderId)) return res.status(400).json({ error: "ID pesanan tidak valid" });

  const production = process.env.MIDTRANS_IS_PRODUCTION === "true";
  // Endpoint status memakai host api.*, bukan app.* (app.* hanya untuk Snap).
  const base = production ? "https://api.midtrans.com" : "https://api.sandbox.midtrans.com";

  try {
    const response = await fetch(`${base}/v2/${encodeURIComponent(orderId)}/status`, {
      headers: { Accept: "application/json", Authorization: "Basic " + Buffer.from(`${serverKey}:`).toString("base64") }
    });
    const data = await response.json().catch(() => ({}));

    // Transaksi Snap baru tercatat di Core API setelah pembeli memilih metode bayar.
    // Selama belum tercatat, anggap masih menunggu pembayaran (bukan error).
    if (data.status_code === "404") {
      return res.status(200).json({
        orderId,
        status: "pending",
        transactionStatus: "pending",
        paymentType: null,
        transactionId: null,
        grossAmount: null,
        transactionTime: null,
        note: "Menunggu pembayaran"
      });
    }

    if (!response.ok) {
      return res.status(400).json({ error: data.status_message || "Status transaksi tidak ditemukan" });
    }
    return res.status(200).json({
      orderId: data.order_id,
      status: normalize(data.transaction_status, data.fraud_status),
      transactionStatus: data.transaction_status,
      paymentType: data.payment_type,
      transactionId: data.transaction_id,
      grossAmount: Number(data.gross_amount),
      transactionTime: data.transaction_time
    });
  } catch (error) {
    return res.status(502).json({ error: "Tidak dapat terhubung ke Midtrans: " + error.message });
  }
}
