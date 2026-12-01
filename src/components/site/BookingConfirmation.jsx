"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Clock, Loader2, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSiteContent } from "./SiteContent";
import { fetchBooking } from "@/lib/booking-api";
import { formatPrice } from "@/data/tours";

const PAYMENT_LABELS = {
  advance_30: "30% advance",
  full: "Full payment",
  pay_on_arrival: "Pay on arrival",
};

function label(value) {
  return String(value ?? "—")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function Row({ name, children, strong }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 text-sm">
      <dt className="text-foreground/70">{name}</dt>
      <dd className={`text-right ${strong ? "font-display text-base font-bold text-royal" : "font-semibold text-royal"}`}>
        {children}
      </dd>
    </div>
  );
}

function Notice({ icon: Icon, tone, title, children }) {
  const tones = {
    error: "border-red-200 bg-red-50 text-red-900",
    info: "border-royal/10 bg-ivory text-royal",
  };
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`rounded-[2rem] border p-6 sm:p-8 ${tones[tone]}`}>
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <h2 className="font-display text-xl font-bold">{title}</h2>
          <div className="mt-1 text-sm opacity-90">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function BookingConfirmation() {
  const params = useSearchParams();
  const ref = params.get("ref")?.trim() ?? "";
  const email = params.get("email")?.trim() ?? "";
  const { settings } = useSiteContent();
  const [state, setState] = useState({ status: ref && email ? "loading" : "missing", booking: null, message: "" });

  useEffect(() => {
    if (!ref || !email) {
      setState({ status: "missing", booking: null, message: "" });
      return;
    }
    let cancelled = false;
    setState({ status: "loading", booking: null, message: "" });
    fetchBooking(ref, email).then((data) => {
      if (cancelled) return;
      if (data.success && data.data) setState({ status: "ready", booking: data.data, message: "" });
      else setState({ status: "error", booking: null, message: data.message || "We could not load this booking." });
    });
    return () => {
      cancelled = true;
    };
  }, [ref, email]);

  const whatsappUrl = `https://wa.me/${(settings?.whatsappNumber || "910000000000").replace(/\D/g, "")}?text=${encodeURIComponent(
    ref ? `Hello KranbsTour, I need help with booking ${ref}.` : "Hello KranbsTour, I need help with my booking."
  )}`;

  const { booking, status } = state;
  const paid = booking && ["paid", "completed", "success"].includes(String(booking.paymentStatus).toLowerCase());

  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-12 sm:py-16">
      {status === "loading" && (
        <Notice icon={Loader2} tone="info" title="Loading your booking…">
          Please wait a moment while we fetch your details.
        </Notice>
      )}

      {status === "missing" && (
        <Notice icon={AlertCircle} tone="error" title="Booking details missing">
          This page needs a booking reference and email. Please use the link from your booking confirmation.
        </Notice>
      )}

      {status === "error" && (
        <Notice icon={AlertCircle} tone="error" title="We couldn't find this booking">
          {state.message} If you just completed a payment, please contact us with reference <strong>{ref}</strong>.
        </Notice>
      )}

      {status === "ready" && booking && (
        <div className="rounded-[2rem] border border-royal/10 bg-paper p-6 sm:p-8 shadow-photo">
          <div className="flex items-start gap-3">
            {paid ? (
              <CheckCircle2 className="h-8 w-8 shrink-0 text-mint-deep" />
            ) : (
              <Clock className="h-8 w-8 shrink-0 text-saffron" />
            )}
            <div>
              <p className="eyebrow text-xs font-semibold uppercase text-muted-foreground">Booking received</p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-royal">
                Thank you{booking.customerName ? `, ${booking.customerName.split(" ")[0]}` : ""}!
              </h1>
              <p className="mt-1 text-sm text-foreground/75">
                We&apos;ve saved your booking. Keep this reference for future correspondence.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-saffron/10 border border-saffron/30 px-4 py-3 text-center">
            <p className="text-[0.7rem] font-semibold uppercase text-muted-foreground">Booking reference</p>
            <p className="font-display text-2xl font-extrabold tracking-wide text-royal break-all">{booking.bookingReference}</p>
          </div>

          <dl className="mt-5 divide-y divide-royal/10">
            <Row name="Tour">{booking.packageTitle}</Row>
            {booking.travelDate && <Row name="Travel date">{booking.travelDate}</Row>}
            <Row name="Travellers">
              {booking.adults} {booking.adults === 1 ? "adult" : "adults"}
              {booking.children > 0 && `, ${booking.children} ${booking.children === 1 ? "child" : "children"}`}
            </Row>
            <Row name="Booking status">{label(booking.bookingStatus)}</Row>
            <Row name="Payment status">{label(booking.paymentStatus)}</Row>
            <Row name="Payment option">{PAYMENT_LABELS[booking.paymentOption] ?? label(booking.paymentOption)}</Row>
            <Row name="Total amount">{formatPrice(booking.totalAmount, booking.currency)}</Row>
            <Row name="Paid so far">{formatPrice(booking.paidAmount, booking.currency)}</Row>
            <Row name="Outstanding balance" strong>
              {formatPrice(booking.outstandingBalance, booking.currency)}
            </Row>
          </dl>

          {booking.outstandingBalance > 0 && (
            <p className="mt-4 rounded-2xl bg-ivory px-4 py-3 text-xs text-foreground/75">
              The outstanding balance is payable to your guide or via our team before the tour. A confirmation will be sent to{" "}
              <strong>{booking.customerEmail}</strong>.
            </p>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button asChild variant="saffron" size="pill">
          <Link href="/golden-triangle-tours">Explore more tours</Link>
        </Button>
        <Button
          asChild
          variant="outline-royal"
          size="pill"
          className="gap-2 border-emerald-600/30 text-emerald-800 hover:bg-emerald-50 hover:text-emerald-900"
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4 text-emerald-600" />
            Need help? WhatsApp us
          </a>
        </Button>
      </div>
    </section>
  );
}
