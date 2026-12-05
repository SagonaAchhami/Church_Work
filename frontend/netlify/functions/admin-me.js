
import { requireAdmin } from "./_shared/auth.js";
import { jsonResponse } from "./_shared/http.js";

export async function handler(event) {
  if (event.httpMethod !== "GET") {
    return jsonResponse(405, { error: "Method not allowed." });
  }

  try {
    const admin = await requireAdmin(event);

    if (!admin) {
      return jsonResponse(401, {
        authenticated: false
      });
    }

    return jsonResponse(200, {
      authenticated: true,
      admin: {
        id: admin.id,
        email: admin.email
      }
    });
  } catch (error) {
    console.error("Admin session check error:", error);

    return jsonResponse(500, {
      error: "Unable to verify administrator session."
    });
  }
}
