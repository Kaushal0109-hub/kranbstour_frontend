import "server-only";

import { backendUrl } from "./backend";

function firstErrors(errors) {
  return Object.fromEntries(
    Object.entries(errors ?? {}).map(([key, messages]) => [key, Array.isArray(messages) ? messages[0] : messages])
  );
}

/**
 * Proxy a JSON request to the Laravel API with the same error handling
 * conventions as submitEnquiry (validation, throttling, outage).
 */
export async function proxyToBackend(path, { method = "GET", payload, fallbackMessage } = {}) {
  const failure = fallbackMessage ?? "The request could not be completed. Please try again.";

  try {
    const response = await fetch(backendUrl(path), {
      method,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: method === "GET" ? undefined : JSON.stringify(payload ?? {}),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    const result = await response.json().catch(() => null);

    if (response.status === 422) {
      return Response.json(
        { success: false, errors: firstErrors(result?.errors), message: result?.message || "Please check your details." },
        { status: 422 }
      );
    }
    if (response.status === 429) {
      return Response.json({ success: false, message: "Please wait a minute before trying again." }, { status: 429 });
    }
    if (response.ok && result) return Response.json(result, { status: response.status });
    if (result && [400, 403, 404].includes(response.status)) {
      return Response.json(
        { success: false, message: result.message || failure },
        { status: response.status }
      );
    }
  } catch (error) {
    console.error("Backend proxy unavailable", { path, message: error.message });
  }

  return Response.json({ success: false, message: failure }, { status: 503 });
}

export async function readJsonBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
