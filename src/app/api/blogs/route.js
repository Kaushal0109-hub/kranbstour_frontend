import { backendUrl } from "@/lib/backend";

export async function GET(request) {
  try {
    const query = new URL(request.url).searchParams;
    const response = await fetch(backendUrl("blogs") + "?" + query, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return Response.json(await response.json());
    if (response.status === 422) return Response.json(await response.json(), { status: 422 });
  } catch {
    // Give the listing the same recoverable state for upstream errors and timeouts.
  }

  return Response.json({ message: "Travel stories are temporarily unavailable." }, { status: 503 });
}
