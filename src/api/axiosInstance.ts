import axios from "axios";

const TOKEN_KEY = "freeapi_access_token";

/**
 * Shared Axios instance with base URL and default headers pre-configured.
 * An interceptor automatically attaches the Bearer token (if present)
 * to every outgoing request, removing the need to set it manually.
 */
const api = axios.create({
  baseURL: "https://api.freeapi.app/api/v1",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// ── Request interceptor: attach auth token ──────────────────
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export { TOKEN_KEY };
export default api;
