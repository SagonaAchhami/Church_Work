
import { getDb } from "./_shared/db.js";
import { requireAdmin } from "./_shared/auth.js";
import {
  jsonResponse,
  parseJsonBody,
  isSameOrigin
} from "./_shared/http.js";

const ALLOWED_TYPES = new Set([
  "program",
  "page",
  "announcement",
  "gallery",
  "admission",
  "homepage",
  "setting"
]);

const MAX_CONTENT_BYTES = 50000;

function getParams(event) {
  const url = new URL(
    event.rawUrl || "https://example.invalid"
  );

  return {
    type: url.searchParams.get("type"),
    id: url.searchParams.get("id")
  };
}

function validSlug(value) {
  return (
    typeof value === "string" &&
    value.length <= 180 &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
  );
}

function makeSlug(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 180);
}

function validatePayload(body, isUpdate = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "A valid JSON object is required.";
  }

  if (
    typeof body.title !== "string" ||
    !body.title.trim() ||
    body.title.trim().length > 255
  ) {
    return "Title is required and must be under 255 characters.";
  }

  const slug = body.slug
    ? String(body.slug).trim()
    : makeSlug(body.title);

  if (!validSlug(slug)) {
    return "Slug must contain lowercase letters, numbers and hyphens only.";
  }

  const status = body.status || "draft";

  if (!["draft", "published"].includes(status)) {
    return "Status must be draft or published.";
  }

  const content =
    body.content === undefined ? {} : body.content;

  if (
    content === null ||
    typeof content !== "object" ||
    Array.isArray(content)
  ) {
    return "Content must be a JSON object.";
  }

  let serialized;

  try {
    serialized = JSON.stringify(content);
  } catch {
    return "Content could not be processed.";
  }

  if (
    !serialized ||
    Buffer.byteLength(serialized, "utf8") > MAX_CONTENT_BYTES
  ) {
    return "Content is too large. Maximum size is 50 KB.";
  }

  const sortOrder = Number(body.sort_order ?? 0);

  if (
    !Number.isInteger(sortOrder) ||
    sortOrder < -100000 ||
    sortOrder > 100000
  ) {
    return "Sort order must be a valid integer.";
  }

  return {
    title: body.title.trim(),
    slug,
    status,
    content,
    sortOrder
  };
}

function validId(value) {
  return /^\d{1,18}$/.test(String(value || ""));
}

export async function handler(event) {
  const method = event.httpMethod;

  if (!["GET", "POST", "PUT", "DELETE"].includes(method)) {
    return jsonResponse(405, {
      error: "Method not allowed."
    }, {
      Allow: "GET, POST, PUT, DELETE"
    });
  }

  if (method !== "GET" && !isSameOrigin(event)) {
    return jsonResponse(403, {
      error: "Request rejected."
    });
  }

  try {
    const admin = await requireAdmin(event);

    if (!admin) {
      return jsonResponse(401, {
        error: "Administrator login required."
      });
    }

    const { type, id } = getParams(event);

    if (!ALLOWED_TYPES.has(type)) {
      return jsonResponse(400, {
        error: "Invalid content type."
      });
    }

    const db = getDb();

    if (method === "GET") {
      if (id && !validId(id)) {
        return jsonResponse(400, {
          error: "Invalid content ID."
        });
      }

      if (id) {
        const [rows] = await db.execute(
          `SELECT id, content_type, slug, title,
                  content, status, sort_order,
                  created_at, updated_at
           FROM content_items
           WHERE id = ? AND content_type = ?
           LIMIT 1`,
          [id, type]
        );

        if (!rows.length) {
          return jsonResponse(404, {
            error: "Content not found."
          });
        }

        return jsonResponse(200, {
          item: rows[0]
        });
      }

      const [rows] = await db.execute(
        `SELECT id, content_type, slug, title,
                content, status, sort_order,
                created_at, updated_at
         FROM content_items
         WHERE content_type = ?
         ORDER BY sort_order ASC, updated_at DESC`,
        [type]
      );

      return jsonResponse(200, {
        items: rows
      });
    }

    if (method === "POST") {
      const body = parseJsonBody(event);
      const validated = validatePayload(body);

      if (typeof validated === "string") {
        return jsonResponse(400, { error: validated });
      }

      const [result] = await db.execute(
        `INSERT INTO content_items
         (content_type, slug, title, content, status, sort_order)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          type,
          validated.slug,
          validated.title,
          JSON.stringify(validated.content),
          validated.status,
          validated.sortOrder
        ]
      );

      return jsonResponse(201, {
        success: true,
        id: result.insertId
      });
    }

    if (!validId(id)) {
      return jsonResponse(400, {
        error: "A valid content ID is required."
      });
    }

    if (method === "PUT") {
      const body = parseJsonBody(event);
      const validated = validatePayload(body, true);

      if (typeof validated === "string") {
        return jsonResponse(400, { error: validated });
      }

      const [result] = await db.execute(
        `UPDATE content_items
         SET slug = ?,
             title = ?,
             content = ?,
             status = ?,
             sort_order = ?
         WHERE id = ? AND content_type = ?`,
        [
          validated.slug,
          validated.title,
          JSON.stringify(validated.content),
          validated.status,
          validated.sortOrder,
          id,
          type
        ]
      );

      if (!result.affectedRows) {
        return jsonResponse(404, {
          error: "Content not found."
        });
      }

      return jsonResponse(200, {
        success: true
      });
    }

    if (method === "DELETE") {
      const [result] = await db.execute(
        `DELETE FROM content_items
         WHERE id = ? AND content_type = ?`,
        [id, type]
      );

      if (!result.affectedRows) {
        return jsonResponse(404, {
          error: "Content not found."
        });
      }

      return jsonResponse(200, {
        success: true
      });
    }
  } catch (error) {
    if (error?.code === "ER_DUP_ENTRY") {
      return jsonResponse(409, {
        error: "That slug is already in use for this content type."
      });
    }

    console.error("Admin content error:", error);

    return jsonResponse(500, {
      error: "Unable to process the content request."
    });
  }
}
