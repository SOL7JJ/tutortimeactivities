import { getToken } from "./token";

const BASE_URL = "http://localhost:5001";
 // change if needed

async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg = data?.message || data?.error || `Request failed (${res.status})`;
    throw new Error(msg);
  }

  return data;
}

export const api = {
  register: (payload) => request("/register", { method: "POST", body: payload }),
  login: (payload) => request("/login", { method: "POST", body: payload }),
  me: () => request("/me", { method: "GET", auth: true }), // optional protected endpoint


  getTasks: () => request("/tasks", { method: "GET", auth: true }),
  createTask: (payload) => request("/tasks", { method: "POST", body: payload, auth: true }),
  updateTask: (id, payload) => request(`/tasks/${id}`, { method: "PUT", body: payload, auth: true }),
  deleteTask: (id) => request(`/tasks/${id}`, { method: "DELETE", auth: true }),
};
