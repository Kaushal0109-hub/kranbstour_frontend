"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function PaymentCancelInner() {
  const params = useSearchParams();
  const ref = params.get("ref");

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-6 py-16 text-center">
      <h1 className="font-display text-3xl font-bold text-royal">Payment cancelled</h1>
      <p className="mt-4 text-foreground/80">
        You closed PayPal without completing payment.
        {ref ? (
          <>
            {" "}
            Your booking <strong>{ref}</strong> is still saved — contact us or try paying again.
          </>
        ) : null}
      </p>
      <Link href="/" className="mt-6 rounded-full bg-saffron px-6 py-3 font-semibold text-royal">
        Back to home
      </Link>
    </main>
  );
}

export default function PaymentCancelPage() {
  return (
    <Suspense fallback={<main className="p-10 text-center">Loading…</main>}>
      <PaymentCancelInner />
    </Suspense>
  );
}
