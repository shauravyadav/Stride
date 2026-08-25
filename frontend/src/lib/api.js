import axios from "axios";

// Base URL of the existing Express backend.
// Set VITE_API_URL in a .env file to point elsewhere (see .env.example).
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export const api = axios.create({
  baseURL: API_URL,
});

// The backend's user/admin middleware reads the raw "token" header
// (not "Authorization: Bearer ..."), so we match that exactly.
export function withToken(token) {
  return { headers: { token } };
}

// Turns whatever the backend sent back (or a network failure) into one
// readable string. The backend doesn't always return JSON (e.g. an
// invalid/expired token currently crashes the auth middleware and Express
// returns a plain error page), so we can't assume response.data.message
// always exists.
export function getErrorMessage(err, fallback = "Something went wrong. Please try again.") {
  if (!err.response) {
    return "Can't reach the server. Check that the backend is running and VITE_API_URL is correct.";
  }
  const data = err.response.data;
  if (typeof data === "string" && data.trim()) return fallback;
  if (data && typeof data === "object") {
    if (typeof data.message === "string") return data.message;
    if (typeof data.msg === "string") return data.msg;
    if (data.errors) return "Please check the form for mistakes and try again.";
  }
  if (err.response.status === 403 || err.response.status === 401) {
    return "Your session has expired. Please sign in again.";
  }
  return fallback;
}
