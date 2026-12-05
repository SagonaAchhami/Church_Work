
import { getDb } from "./_shared/db.js";
import { jsonResponse } from "./_shared/http.js";

const ALLOWED_TYPES = new Set([
  "program",
  "page",
  "announcement",
  "gallery",
  "admission",
  "homepage",
  "setting"
]);

export async function handler(event) {
  if (event.httpMethod !== "GET") {
    return jsonResponse(405, {
      error: "Method not allowed."
    }, {
      Allow: "GET"
    });
  }

  try {
    const url = new URL(
      event.rawUrl || "https://example.invalid"
    );

    const type = url.searchParams.get("type");
    const slug = url.searchParams.get("slug");

    if (!type || !ALLOWED_TYPES.has(type)) {
      return jsonResponse(400, {
        error: "A valid content type is required."
      });
    }

    const db = getDb();

    if (slug) {
      if (
        slug.length > 180 ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
      ) {
        return jsonResponse(400, {
          error: "Invalid content slug."
        });
      }

      const [rows] = await db.execute(
        `SELECT id, content_type, slug, title,
                content, sort_order, updated_at
         FROM content_items
         WHERE content_type = ?
           AND slug = ?
           AND status = 'published'
         LIMIT 1`,
        [type, slug]
      );

      if (!rows.length) {
        return jsonResponse(404, {
          error: "Published content not found."
        });
      }

      return jsonResponse(200, {
        item: rows[0]
      }, {
        "Cache-Control": "public, max-age=60, stale-while-revalidate=300"
      });
    }

    const [rows] = await db.execute(
      `SELECT id, content_type, slug, title,
              content, sort_order, updated_at
       FROM content_items
       WHERE content_type = ?
         AND status = 'published'
       ORDER BY sort_order ASC, updated_at DESC
       LIMIT 100`,
      [type]
    );

    return jsonResponse(200, {
      items: rows
    }, {
      "Cache-Control": "public, max-age=60, stale-while-revalidate=300"
    });
  } catch (error) {
    console.error("Public content error:", error);

    return jsonResponse(500, {
      error: "Unable to load website content."
    });
  }
}
