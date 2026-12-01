import { proxyToBackend, readJsonBody } from "@/lib/backend-proxy";

export async function POST(request) {
  const payload = await readJsonBody(request);
  if (!payload) {
    return Response.json({ success: false, message: "Enter your details and try again." }, { status: 400 });
  }

  return proxyToBackend("bookings", {
    method: "POST",
    payload,
    fallbackMessage: "The booking could not be created. Please try again.",
  });
}
