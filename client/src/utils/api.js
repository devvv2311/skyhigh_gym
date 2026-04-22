import { getStoredAuth } from "./auth";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api";
const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

async function request(path, options = {}) {
  const storedAuth = getStoredAuth();
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...options.headers,
  };

  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  if (storedAuth?.token) {
    headers.Authorization = `Bearer ${storedAuth.token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers,
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export const api = {
  get: (path) => request(path),
  post: (path, body) =>
    request(path, {
      method: "POST",
      body: JSON.stringify(body),
    }),
  postForm: (path, body) =>
    request(path, {
      method: "POST",
      body,
    }),
  put: (path, body) =>
    request(path, {
      method: "PUT",
      body: JSON.stringify(body),
    }),
  putForm: (path, body) =>
    request(path, {
      method: "PUT",
      body,
    }),
  delete: (path) =>
    request(path, {
      method: "DELETE",
    }),
};

export function resolveAssetUrl(path) {
  if (!path) {
    return "";
  }

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return `${API_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}
