import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/** Hash password dengan scrypt: "salt:hash" (hex). */
export function hashPassword(password, salt = randomBytes(16).toString("hex")) {
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

/** Verifikasi password terhadap hash tersimpan. */
export function verifyPassword(password, stored) {
  const [salt, hash] = String(stored).split(":");
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

/** Token sesi acak. */
export function sessionToken() {
  return randomBytes(32).toString("hex");
}
