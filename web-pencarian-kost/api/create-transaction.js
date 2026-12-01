// Membuat transaksi Snap Midtrans dan mengembalikan snap token ke browser.
// Server key dibaca dari environment variable, bukan dari source code.
function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
}

const PAYMENT_MAP = {
  bca: ["bca_va"],
  bni: ["bni_va"],
  // Midtrans Snap memakai other_qris untuk QRIS mandiri; qris tidak tersedia di sandbox.
  qris: ["other_qris"],
  gopay: ["gopay"],
  ovo: ["ovo"],
  card: ["credit_card"]
};

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Metode tidak diizinkan" });

  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) return res.status(503).json({ error: "Midtrans belum dikonfigurasi di server" });

  const { item, customer, method } = req.body || {};
  if (!item?.name || !Number(item.price) || !customer?.name || !customer?.email || !customer?.phone) {
    return res.status(400).json({ error: "Data kos atau pelanggan tidak lengkap" });
  }

  const production = process.env.MIDTRANS_IS_PRODUCTION === "true";
  const base = production ? "https://app.midtrans.com" : "https://app.sandbox.midtrans.com";
  const adminFee = 25000;
  const orderId = `KK-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
  const price = Number(item.price);

  const payload = {
    transaction_details: { order_id: orderId, gross_amount: price + adminFee },
    customer_details: {
      first_name: String(customer.name),
      email: String(customer.email),
      phone: String(customer.phone)
    },
    item_details: [
      { id: String(item.id || "kos"), name: String(item.name), price, quantity: 1 },
      { id: "admin", name: "Biaya Layanan KostKampus", price: adminFee, quantity: 1 }
    ],
    credit_card: { secure: true }
  };
  if (PAYMENT_MAP[method]) payload.enabled_payments = PAYMENT_MAP[method];

  try {
    const response = await fetch(`${base}/snap/v1/transactions`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Basic " + Buffer.from(`${serverKey}:`).toString("base64")
      },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) {
      return res.status(400).json({
        error: (data.error_messages && data.error_messages.join(", ")) || data.status_message || "Gagal membuat transaksi Midtrans"
      });
    }
    return res.status(200).json({
      token: data.token,
      redirectUrl: data.redirect_url,
      orderId,
      amount: price + adminFee
    });
  } catch (error) {
    return res.status(502).json({ error: "Tidak dapat terhubung ke Midtrans: " + error.message });
  }
}
