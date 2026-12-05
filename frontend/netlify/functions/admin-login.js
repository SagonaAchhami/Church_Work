
import crypto from "node:crypto";
import { getDb } from "./_shared/db.js";
import {
  jsonResponse,
  parseJsonBody,
  sessionCookie,
  isSameOrigin
} from "./_shared/http.js";
import {
  hashToken,
  verifyPassword
} from "./_shared/auth.js";

const MAX_ATTEMPTS = 5;
const WINDOW_MINUTES = 15;
const SESSION_HOURS = 8;

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function getClientIp(event) {
  return (
    event.headers?.["x-nf-client-connection-ip"] ||
    "unknown"
  );
}

function bucketKey(ip, email) {
  return crypto
    .createHash("sha256")
    .update(`${ip}:${email}`)
    .digest("hex");
}

async function getRateLimit(db, key) {
  const [rows] = await db.execute(
    `SELECT attempts, window_started_at, blocked_until
     FROM admin_login_limits
     WHERE bucket_key = ?
     LIMIT 1`,
    [key]
  );

  return rows[0] || null;
}

async function recordFailure(db, key) {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    await connection.execute(
      `INSERT IGNORE INTO admin_login_limits
       (bucket_key, attempts, window_started_at)
       VALUES (?, 0, UTC_TIMESTAMP())`,
      [key]
    );

    const [rows] = await connection.execute(
      `SELECT attempts, window_started_at
       FROM admin_login_limits
       WHERE bucket_key = ?
       FOR UPDATE`,
      [key]
    );

    const row = rows[0];
    const [timeRows] = await connection.execute(
      `SELECT
         (window_started_at < UTC_TIMESTAMP() - INTERVAL ? MINUTE)
         AS expired
       FROM admin_login_limits
       WHERE bucket_key = ?`,
      [WINDOW_MINUTES, key]
    );

    const expired = Boolean(timeRows[0]?.expired);
    const attempts = expired ? 1 : Number(row.attempts) + 1;

    await connection.execute(
      `UPDATE admin_login_limits
       SET attempts = ?,
           window_started_at = IF(
             ? = 1,
             UTC_TIMESTAMP(),
             window_started_at
           ),
           blocked_until = IF(
             ? >= ?,
             DATE_ADD(UTC_TIMESTAMP(), INTERVAL ? MINUTE),
             blocked_until
           )
       WHERE bucket_key = ?`,
      [
        attempts,
        expired ? 1 : 0,
        attempts,
        MAX_ATTEMPTS,
        WINDOW_MINUTES,
        key
      ]
    );

    await connection.commit();
    return attempts >= MAX_ATTEMPTS;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Method not allowed." });
  }

  if (!isSameOrigin(event)) {
    return jsonResponse(403, { error: "Request rejected." });
  }

  const body = parseJsonBody(event);
  const email = normalizeEmail(body?.email);
  const password = String(body?.password || "");

  if (
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !password ||
    password.length > 200
  ) {
    return jsonResponse(400, {
      error: "Enter a valid email and password."
    });
  }

  try {
    const db = getDb();
    const key = bucketKey(getClientIp(event), email);
    const limit = await getRateLimit(db, key);

    if (
      limit?.blocked_until &&
      new Date(limit.blocked_until).getTime() > Date.now()
    ) {
      return jsonResponse(429, {
        error: "Too many login attempts. Try again later."
      });
    }

    const [rows] = await db.execute(
      `SELECT id, email, password_hash
       FROM admin_users
       WHERE email = ?
         AND is_active = 1
       LIMIT 1`,
      [email]
    );

    const admin = rows[0];

    const valid = admin
      ? await verifyPassword(password, admin.password_hash)
      : false;

    if (!valid) {
      await recordFailure(db, key);

      return jsonResponse(401, {
        error: "Invalid email or password."
      });
    }

    await db.execute(
      `DELETE FROM admin_login_limits
       WHERE bucket_key = ?`,
      [key]
    );

    const token = crypto.randomBytes(32).toString("hex");
    const tokenHash = hashToken(token);

    await db.execute(
      `INSERT INTO admin_sessions
       (admin_id, token_hash, expires_at)
       VALUES (?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL ? HOUR))`,
      [admin.id, tokenHash, SESSION_HOURS]
    );

    await db.execute(
      `UPDATE admin_users
       SET last_login_at = UTC_TIMESTAMP()
       WHERE id = ?`,
      [admin.id]
    );

    return jsonResponse(
      200,
      {
        success: true,
        admin: {
          id: admin.id,
          email: admin.email
        }
      },
      {
        "Set-Cookie": sessionCookie(token, SESSION_HOURS * 60 * 60)
      }
    );
  } catch (error) {
    console.error("Admin login error:", error);

    return jsonResponse(500, {
      error: "Login service is temporarily unavailable."
    });
  }
}
