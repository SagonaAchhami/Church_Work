
const API_BASE = "/api/content";

async function getContent(params) {
  const search = new URLSearchParams(params);

  const response = await fetch(`${API_BASE}?${search.toString()}`, {
    method: "GET",
    headers: {
      Accept: "application/json"
    }
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.error || "Unable to load website content."
    );
  }

  return data;
}

export const publicContent = {
  list(type) {
    return getContent({ type });
  },

  get(type, slug) {
    return getContent({ type, slug });
  }
};
