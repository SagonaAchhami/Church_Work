
import { getDb } from "./_shared/db.js";
import {
  jsonResponse,
  getCookie,
  clearSessionCookie,
  isSameOrigin
} from "./_shared/http.js";
import {
  SESSION_COOKIE,
  hashToken
} from "./_shared/auth.js";

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return jsonResponse(
      405,
      { error: "Method not allowed." },
      { Allow: "POST" }
    );
  }

  if (!isSameOrigin(event)) {
    return jsonResponse(403, {
      error: "Request origin could not be verified."
    });
  }

  const token = getCookie(event, SESSION_COOKIE);

  // No session cookie: clear any stale browser cookie.
  if (!token) {
    return jsonResponse(
      200,
      { success: true, message: "Signed out." },
      { "Set-Cookie": clearSessionCookie() }
    );
  }

  try {
    const db = getDb();
    const tokenHash = hashToken(token);

    // Revoke this session in the database.
    await db.execute(
      "DELETE FROM admin_sessions WHERE token_hash = ?",
      [tokenHash]
    );

    // Clear the browser's HttpOnly session cookie.
    return jsonResponse(
      200,
      { success: true, message: "Signed out." },
      { "Set-Cookie": clearSessionCookie() }
    );
  } catch (error) {
    console.error("Admin logout failed:", error);

    return jsonResponse(500, {
      error: "Could not complete logout. Please try again."
    });
  }
}
