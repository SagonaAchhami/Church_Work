
const API_BASE = "/api/admin";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: "same-origin",
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers
    }
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      data.error || "Something went wrong. Please try again."
    );
    error.status = response.status;
    throw error;
  }

  return data;
}

export const adminApi = {
  login(email, password) {
    return request("/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
  },

  me() {
    return request("/me");
  },

  logout() {
    return request("/logout", {
      method: "POST",
      body: JSON.stringify({})
    });
  },

  list(type) {
    return request(`/content?type=${encodeURIComponent(type)}`);
  },

  get(type, id) {
    return request(
      `/content?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`
    );
  },

  create(type, item) {
    return request(`/content?type=${encodeURIComponent(type)}`, {
      method: "POST",
      body: JSON.stringify(item)
    });
  },

  update(type, id, item) {
    return request(
      `/content?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`,
      {
        method: "PUT",
        body: JSON.stringify(item)
      }
    );
  },

  delete(type, id) {
    return request(
      `/content?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
  }
};
