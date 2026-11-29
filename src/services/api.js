const API_BASE_URL = "/api/v1";

export const apiRequest = async (endpoint, { method = "GET", body } = {}) => {
  const headers = {};
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  const url = new URL(
    `${API_BASE_URL}${endpoint}`, 
    window.location.origin
  )
  const response = await fetch(url, {
    method,
    headers,
    credentials: "include",
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || `Erreur HTTP : ${response.status}`);

    error.retryAfter = Number(
      data.retryAfter || response.headers.get("Retry-After") || 0,
    );

    throw error;
  }

  return data;
};
