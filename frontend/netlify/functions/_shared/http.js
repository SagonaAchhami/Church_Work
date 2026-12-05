
export function jsonResponse(statusCode, data, extraHeaders = {}) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "same-origin",
      ...extraHeaders
    },
    body: JSON.stringify(data)
  };
}

export function methodNotAllowed() {
  return jsonResponse(405, {
    error: "Method not allowed."
  }, {
    Allow: "GET, POST"
  });
}

export function getCookie(event, name) {
  const cookieHeader =
    event.headers?.cookie ||
    event.headers?.Cookie ||
    "";

  const cookies = cookieHeader.split(";");

  for (const cookie of cookies) {
    const separator = cookie.indexOf("=");

    if (separator === -1) continue;

    const key = cookie.slice(0, separator).trim();
    const value = cookie.slice(separator + 1).trim();

    if (key === name) {
      return decodeURIComponent(value);
    }
  }

  return null;
}

export function sessionCookie(value, maxAge = 60 * 60 * 8) {
  const secure =
    process.env.CONTEXT !== "dev";

  return [
    `college_admin_session=${value}`,
    "HttpOnly",
    "Path=/",
    "SameSite=Strict",
    `Max-Age=${maxAge}`,
    secure ? "Secure" : ""
  ].filter(Boolean).join("; ");
}

export function clearSessionCookie() {
  const secure =
    process.env.CONTEXT !== "dev";

  return [
    "college_admin_session=",
    "HttpOnly",
    "Path=/",
    "SameSite=Strict",
    "Max-Age=0",
    secure ? "Secure" : ""
  ].filter(Boolean).join("; ");
}

export function parseJsonBody(event) {
  try {
    if (!event.body) return null;
    return JSON.parse(event.body);
  } catch {
    return null;
  }
}

export function isSameOrigin(event) {
  const origin = event.headers?.origin;
  const rawUrl = event.rawUrl;

  if (!origin || !rawUrl) return false;

  try {
    return new URL(origin).origin === new URL(rawUrl).origin;
  } catch {
    return false;
  }
}
