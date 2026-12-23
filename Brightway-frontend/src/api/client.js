import axios from "axios";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export const TOKEN_KEY = "bw_token";
export const EMAIL_KEY = "bw_email";

export const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// A 401 on an authenticated call means the session is gone: clear it and tell the app.
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const hadToken = !!localStorage.getItem(TOKEN_KEY);
    const isLogin = error.config?.url?.includes("/auth/login");
    if (error.response?.status === 401 && hadToken && !isLogin) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(EMAIL_KEY);
      window.dispatchEvent(new Event("bw-session-expired"));
    }
    return Promise.reject(error);
  }
);

export function errorMessage(error, fallback = "Something went wrong. Please try again.") {
  if (!error?.response) return "Cannot reach the server. Check your connection and try again.";
  return error.response.data?.message || fallback;
}
