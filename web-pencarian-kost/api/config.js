// Endpoint publik: hanya mengembalikan konfigurasi yang aman untuk browser.
// Server key TIDAK pernah dikirim ke sini.
function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
}

export default function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();

  const enabled = Boolean(process.env.MIDTRANS_SERVER_KEY && process.env.MIDTRANS_CLIENT_KEY);
  res.status(200).json({
    enabled,
    mode: enabled ? "midtrans" : "simulation",
    environment: process.env.MIDTRANS_IS_PRODUCTION === "true" ? "production" : "sandbox",
    clientKey: enabled ? process.env.MIDTRANS_CLIENT_KEY : ""
  });
}
