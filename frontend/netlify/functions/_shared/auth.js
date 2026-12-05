
import crypto from "node:crypto";
import { promisify } from "node:util";
import { getDb } from "./db.js";
import { getCookie } from "./http.js";

const scrypt = promisify(crypto.scrypt);

export const SESSION_COOKIE = "college_admin_session";

export function hashToken(token) {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
}

export async function verifyPassword(password, storedHash) {
  try {
    const parts = storedHash.split("$");

    if (parts.length !== 3 || parts[0] !== "scrypt") {
      return false;
    }

    const salt = Buffer.from(parts[1], "base64");
    const expected = Buffer.from(parts[2], "base64");

    const actual = await scrypt(password, salt, 64);

    return (
      expected.length === actual.length &&
      crypto.timingSafeEqual(expected, actual)
    );
  } catch {
    return false;
  }
}

export async function requireAdmin(event) {
  const token = getCookie(event, SESSION_COOKIE);

  if (!token || token.length > 200) {
    return null;
  }

  const db = getDb();
  const tokenHash = hashToken(token);

  const [rows] = await db.execute(
    `SELECT
       a.id,
       a.email
     FROM admin_sessions s
     INNER JOIN admin_users a
       ON a.id = s.admin_id
     WHERE s.token_hash = ?
       AND s.expires_at > UTC_TIMESTAMP()
       AND a.is_active = 1
     LIMIT 1`,
    [tokenHash]
  );

  return rows[0] || null;
}
