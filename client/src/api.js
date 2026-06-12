const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

async function request(path, { token, method = "GET", body } = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(payload.message || "İstek tamamlanamadı.");
    error.errors = payload.errors || {};
    throw error;
  }

  return payload;
}

export const api = {
  login: (body) => request("/auth/login", { method: "POST", body }),
  register: (body) => request("/auth/register", { method: "POST", body }),
  me: (token) => request("/me", { token }),
  categories: () => request("/categories"),
  updatePreferences: (token, categories) =>
    request("/preferences", {
      token,
      method: "PUT",
      body: { categories }
    }),
  news: (token, params) => {
    const searchParams = new URLSearchParams();

    if (params.categories?.length) {
      searchParams.set("categories", params.categories.join(","));
    }

    if (params.query) {
      searchParams.set("q", params.query);
    }

    searchParams.set("pageSize", String(params.pageSize || 18));

    return request(`/news?${searchParams.toString()}`, { token });
  }
};
