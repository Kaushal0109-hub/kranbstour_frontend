// Client-side helpers for the booking flow. These call the Next.js proxy routes only.

async function requestJson(url, options) {
  try {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => null);
    if (data && typeof data === "object") return data;
    return { success: false, message: "Unexpected response. Please try again." };
  } catch {
    return { success: false, message: "Network error. Please check your connection and try again." };
  }
}

export function createBooking(payload) {
  return requestJson("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export function verifyPayment(payload) {
  return requestJson("/api/payments/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export function fetchBooking(reference, email) {
  return requestJson(`/api/bookings/${encodeURIComponent(reference)}?email=${encodeURIComponent(email)}`, {
    cache: "no-store",
  });
}

export function confirmationUrl(reference, email) {
  return `/booking/confirmation?ref=${encodeURIComponent(reference)}&email=${encodeURIComponent(email)}`;
}

export function firstErrorMessage(data, fallback) {
  return Object.values(data?.errors ?? {})[0] || data?.message || fallback;
}
