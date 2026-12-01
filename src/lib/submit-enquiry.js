import { backendUrl } from "./backend";

export async function submitEnquiry(request, endpoint) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ success: false, message: "Enter your details and try again." }, { status: 400 });
  }

  try {
    const response = await fetch(backendUrl(endpoint), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });

    if (response.status === 422) {
      const result = await response.json();
      const errors = Object.fromEntries(Object.entries(result.errors ?? {}).map(([key, messages]) => [key, messages[0]]));
      return Response.json({ success: false, errors, message: result.message }, { status: 422 });
    }
    if (response.status === 429) {
      return Response.json({ success: false, message: "Please wait a minute before trying again." }, { status: 429 });
    }
    if (response.ok) return Response.json(await response.json(), { status: 201 });
  } catch (error) {
    console.error("Public form API unavailable", { endpoint, message: error.message });
  }

  return Response.json({ success: false, message: "The request could not be saved. Please try again." }, { status: 503 });
}
