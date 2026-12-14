/**
 * Base URL for the Dzeno backend API.
 * Resolved lazily so it is safe during server rendering (no `window` at import time).
 */
export function apiUrl(): string {
  const fromEnv = import.meta.env["VITE_API_URL"] as string | undefined;
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  if (typeof window !== "undefined" && window.location.hostname === "localhost") {
    return "http://localhost:5000/api";
  }
  return "https://api.dzenotechnepal.com.np/api";
}
