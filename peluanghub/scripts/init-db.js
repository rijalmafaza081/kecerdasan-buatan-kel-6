import { ensureSchema, getPool, isConfigured } from "../lib/db.js";

if (!isConfigured()) {
  console.error(
    "DATABASE_URL belum diset. Contoh:\n  PowerShell: $env:DATABASE_URL = \"postgresql://user:pass@host/db?sslmode=require\"",
  );
  process.exit(1);
}

try {
  console.log("Membuat tabel & data awal...");
  await ensureSchema();
  console.log("Selesai. Database Neon siap dipakai.");
  await getPool().end();
  process.exit(0);
} catch (error) {
  console.error("Gagal init database:", error.message);
  process.exit(1);
}
