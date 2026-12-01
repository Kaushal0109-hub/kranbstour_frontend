import { Suspense } from "react";

import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { BookingConfirmation } from "@/components/site/BookingConfirmation";

export const metadata = {
  title: "Booking Confirmation | KranbsTour",
  description: "View the status of your KranbsTour booking.",
  robots: { index: false, follow: false },
};

export default function BookingConfirmationPage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-foreground selection:bg-saffron/20 selection:text-royal">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={<div className="py-24 text-center text-sm text-muted-foreground">Loading…</div>}>
          <BookingConfirmation />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
