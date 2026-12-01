import { proxyToBackend, readJsonBody } from "@/lib/backend-proxy";

export async function POST(request) {
  const payload = await readJsonBody(request);
  if (!payload) {
    return Response.json({ success: false, message: "Payment details are missing." }, { status: 400 });
  }

  const paypal_order_id = payload.paypal_order_id || payload.token;
  if (!paypal_order_id) {
    return Response.json({ success: false, message: "PayPal order id is missing." }, { status: 400 });
  }

  return proxyToBackend("payments/verify", {
    method: "POST",
    payload: { paypal_order_id },
    fallbackMessage:
      "Payment could not be verified. If you were charged, please contact us with your booking reference.",
  });
}
