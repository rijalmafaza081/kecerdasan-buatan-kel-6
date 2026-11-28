// Webhook notifikasi Midtrans.
// Pasang URL ini di Midtrans Dashboard -> Settings -> Configuration -> Notification URL:
// https://<domain-anda>/api/webhook
import crypto from "node:crypto";

function statusFromMidtrans(transactionStatus, fraudStatus = "") {
  if (transactionStatus === "settlement" || (transactionStatus === "capture" && fraudStatus === "accept")) return "paid";
  if (["expire", "cancel", "deny"].includes(transactionStatus)) return "expired";
  return "pending";
}

export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Metode tidak diizinkan" });

  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) return res.status(503).json({ error: "Midtrans belum dikonfigurasi di server" });

  const body = req.body || {};
  const { order_id, status_code, gross_amount, signature_key } = body;
  if (!order_id || !status_code || !gross_amount || !signature_key) {
    return res.status(400).json({ error: "Body notifikasi tidak lengkap" });
  }

  const expected = crypto
    .createHash("sha512")
    .update(`${order_id}${status_code}${gross_amount}${serverKey}`)
    .digest("hex");

  const valid = signature_key.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(signature_key), Buffer.from(expected));
  if (!valid) return res.status(401).json({ error: "Signature tidak valid" });

  // TODO: di sini tempat menyimpan status ke database (Supabase/Firebase/MySQL).
  // Webhook hanya mencatat status; browser mengambil status terbaru lewat /api/status.
  console.log("[midtrans-webhook]", JSON.stringify({
    orderId: order_id,
    transactionStatus: body.transaction_status,
    paymentType: body.payment_type,
    status: statusFromMidtrans(body.transaction_status, body.fraud_status),
    amount: gross_amount
  }));

  return res.status(200).json({ received: true });
}
