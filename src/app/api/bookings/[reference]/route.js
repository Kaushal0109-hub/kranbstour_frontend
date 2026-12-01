import { proxyToBackend } from "@/lib/backend-proxy";

export async function GET(request, { params }) {
  const { reference } = await params;
  const email = new URL(request.url).searchParams.get("email") ?? "";

  if (!reference || !email) {
    return Response.json(
      { success: false, message: "Booking reference and email are required." },
      { status: 400 }
    );
  }

  return proxyToBackend(`bookings/${encodeURIComponent(reference)}?email=${encodeURIComponent(email)}`, {
    method: "GET",
    fallbackMessage: "The booking could not be loaded. Please try again.",
  });
}
