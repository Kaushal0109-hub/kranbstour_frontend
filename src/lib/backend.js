import "server-only";

// Works with LARAVEL_API_URL ending in /api/v1 (preferred) or just /api.
export function backendUrl(path) {
  const base = (process.env.LARAVEL_API_URL || "http://127.0.0.1:8000/api/v1").replace(/\/+$/, "");
  const root = base.endsWith("/api") ? base + "/v1" : base;
  return root + "/" + String(path).replace(/^\/+/, "");
}

export function safeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
