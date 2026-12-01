"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

import { confirmationUrl, firstErrorMessage, verifyPayment } from "@/lib/booking-api";

function PaymentReturnInner() {
  const router = useRouter();
  const params = useSearchParams();
  const [message, setMessage] = useState("Confirming your PayPal payment…");
  const [error, setError] = useState("");

  useEffect(() => {
    const token = params.get("token") || params.get("paypal_order_id");
    const ref = params.get("ref");
    const email = params.get("email") || "";

    if (!token) {
      setError("PayPal did not return an order token. Please contact us with your booking reference.");
      return;
    }

    let cancelled = false;
    (async () => {
      const verified = await verifyPayment({ paypal_order_id: token, token });
      if (cancelled) return;
      if (verified.success) {
        const bookingRef = verified.data?.booking_reference || ref;
        setMessage("Payment received. Redirecting to confirmation…");
        if (bookingRef) {
          router.replace(confirmationUrl(bookingRef, email));
        }
        return;
      }
      setError(
        `${firstErrorMessage(verified, "Payment could not be confirmed.")}${
          ref ? ` Booking reference: ${ref}.` : ""
        }`
      );
    })();

    return () => {
      cancelled = true;
    };
  }, [params, router]);

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-6 py-16 text-center">
      <h1 className="font-display text-3xl font-bold text-royal">PayPal checkout</h1>
      {error ? (
        <>
          <p role="alert" className="mt-4 text-red-800">
            {error}
          </p>
          <Link href="/" className="mt-6 text-royal underline">
            Back to home
          </Link>
        </>
      ) : (
        <p role="status" className="mt-4 text-foreground/80">
          {message}
        </p>
      )}
    </main>
  );
}

export default function PaymentReturnPage() {
  return (
    <Suspense fallback={<main className="p-10 text-center">Loading…</main>}>
      <PaymentReturnInner />
    </Suspense>
  );
}
