"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  HelpCircle,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSiteContent } from "./SiteContent";
import { formatPrice } from "@/data/tours";
import {
  confirmationUrl,
  createBooking,
  firstErrorMessage,
} from "@/lib/booking-api";

const PAYMENT_OPTIONS = [
  { id: "advance_30", title: "Pay 30% now", hint: "Reserve today, pay the balance later." },
  { id: "full", title: "Pay in full", hint: "Settle everything now." },
  { id: "pay_on_arrival", title: "Pay on arrival", hint: "No payment now. Pay your guide." },
];

function Counter({ label, hint, value, min, max, onChange, name }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-royal/20 bg-ivory/50 px-4 py-2">
      <span className="font-medium text-royal">
        {label} <span className="text-[0.7rem] font-normal text-muted-foreground">{hint}</span>
      </span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="grid h-7 w-7 place-items-center rounded-full bg-paper border border-royal/15 text-royal disabled:opacity-40"
          aria-label={`Decrease ${name}`}
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="font-display text-base font-bold text-royal w-5 text-center" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="grid h-7 w-7 place-items-center rounded-full bg-paper border border-royal/15 text-royal disabled:opacity-40"
          aria-label={`Increase ${name}`}
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function StickyBookingCard({ tour }) {
  const { settings } = useSiteContent();
  const router = useRouter();
  const submitLock = useRef(false);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [specialRequirements, setSpecialRequirements] = useState("");
  const [paymentOption, setPaymentOption] = useState("advance_30");
  const travelers = adults + children;
  const [selectedDate, setSelectedDate] = useState(() => {
    // Tomorrow as default
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  });
  const [selectedOption, setSelectedOption] = useState(
    tour.options?.[0]?.id ?? ""
  );
  const languages = tour.languages?.length ? tour.languages : ["English"];
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [pickupLocation, setPickupLocation] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const hasNumericPrice = Boolean(tour.price && !isNaN(tour.price));
  // Display-only estimate; children are priced as adults. The server is the source of truth.
  const totalPrice = hasNumericPrice ? Number(tour.price) * travelers : null;
  const payableNow = !hasNumericPrice
    ? null
    : paymentOption === "full"
      ? totalPrice
      : paymentOption === "advance_30"
        ? Math.round(totalPrice * 0.3 * 100) / 100
        : 0;
  const remainingBalance = hasNumericPrice ? Math.max(0, totalPrice - payableNow) : null;

  const todayStr = new Date().toISOString().split("T")[0];

  const travelDateId = useId();
  const optionSelectId = useId();
  const langSelectId = useId();
  const pickupInputId = useId();
  const specialId = useId();

  function finishWithError(message, errors) {
    setResult({ success: false, message, errors });
    setSubmitting(false);
    submitLock.current = false;
  }

  async function submitPaidBooking(contact) {
    const created = await createBooking({
      ...contact,
      tourSlug: tour.slug,
      travelDate: selectedDate,
      adults,
      children,
      option: selectedOption,
      language: selectedLanguage,
      pickup: pickupLocation,
      specialRequirements: specialRequirements.trim() || undefined,
      paymentOption,
    });

    if (!created.success || !created.data) {
      return finishWithError(firstErrorMessage(created, "The booking could not be created. Please try again."), created.errors);
    }

    const booking = created.data;
    const goToConfirmation = () => router.push(confirmationUrl(booking.bookingReference, contact.email));

    if (!booking.paypal?.approveUrl) {
      setResult({ success: true, message: "Booking confirmed. Redirecting…" });
      return goToConfirmation();
    }

    setResult({ success: true, message: "Redirecting to PayPal…" });
    window.location.href = booking.paypal.approveUrl;
  }

  async function submitBooking(event) {
    event.preventDefault();
    if (submitting || submitLock.current) return;
    submitLock.current = true;
    const form = event.currentTarget;
    const contact = Object.fromEntries(new FormData(form));
    setSubmitting(true);
    setResult(null);

    if (hasNumericPrice) {
      try {
        await submitPaidBooking(contact);
      } catch {
        finishWithError("The booking could not be completed. Please try again.");
      }
      return;
    }

    try {
      const response = await fetch('/api/tour-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...contact,
          tourSlug: tour.slug,
          travelDate: selectedDate,
          travellers: travelers,
          adults,
          children,
          specialRequirements: specialRequirements.trim() || undefined,
          option: selectedOption,
          language: selectedLanguage,
          pickup: pickupLocation,
        }),
      });
      const data = await response.json();
      setResult(data);
      if (data.success) {
        form.reset();
        setSpecialRequirements("");
      }
    } catch {
      setResult({ success: false, message: 'The request could not be sent. Please try again.' });
    } finally {
      setSubmitting(false);
      submitLock.current = false;
    }
  }

  // Generate the WhatsApp text
  const travellerSummary = `${adults} ${adults === 1 ? "adult" : "adults"}${children ? `, ${children} ${children === 1 ? "child" : "children"}` : ""}`;
  const whatsappMessage = `Hello KranbsTour, I am interested in booking "${tour.title}" on ${selectedDate} for ${travellerSummary}. Option: ${selectedOption}. Please share availability and details.`;
  const whatsappUrl = `https://wa.me/${(settings?.whatsappNumber || "910000000000").replace(/\D/g, "")}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <>
      <aside className="sticky top-24 rounded-[2rem] border border-royal/10 bg-paper p-6 sm:p-7 shadow-photo">
        {/* Header: Price */}
        <div className="border-b border-royal/10 pb-5">
          <p className="eyebrow text-xs text-muted-foreground uppercase font-semibold">
            {hasNumericPrice ? "Starting from" : "Pricing"}
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            {hasNumericPrice ? (
              <>
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-royal">
                  {formatPrice(tour.price, tour.currency)}
                </span>
                <span className="text-xs text-muted-foreground font-normal">/ person</span>
              </>
            ) : (
              <span className="font-display text-2xl sm:text-3xl font-extrabold text-royal">
                Enquire for Price
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-foreground/70">
            {hasNumericPrice
              ? "All taxes, private vehicle, fuel & tolls included."
              : "Final quote depends on group size, vehicle and customization."}
          </p>
        </div>

        {/* Interactive Booking Controls */}
        <form
          id="tour-enquiry"
          onSubmit={submitBooking}
          className="mt-6 space-y-4 text-xs sm:text-sm"
        >
          {/* Date Picker */}
          <div>
            <label
              htmlFor={travelDateId}
              className="block font-semibold text-royal mb-1.5 flex items-center gap-1.5"
            >
              <Calendar className="h-3.5 w-3.5 text-saffron" />
              Select Date
            </label>
            <input
              id={travelDateId}
              type="date"
              min={todayStr}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              required
              className="w-full rounded-2xl border border-royal/20 bg-ivory/50 px-3.5 py-2.5 text-royal font-medium focus:border-royal focus:outline-none"
            />
          </div>

          {/* Number of Travellers Selector */}
          <div>
            <label className="block font-semibold text-royal mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-saffron" />
                Travellers
              </span>
              <span className="text-xs text-muted-foreground font-normal">
                {travelers} {travelers === 1 ? "Person" : "People"}
              </span>
            </label>
            <div className="space-y-2">
              <Counter label="Adults" hint="(12+ yrs)" value={adults} min={1} max={20} onChange={setAdults} name="adults" />
              <Counter label="Children" hint="(0–11 yrs)" value={children} min={0} max={20} onChange={setChildren} name="children" />
            </div>
          </div>

          {/* Tour Option / Departure Time */}
          {tour.options && tour.options.length > 0 && (
            <div>
              <label
                htmlFor={optionSelectId}
                className="block font-semibold text-royal mb-1.5 flex items-center gap-1.5"
              >
                <Clock className="h-3.5 w-3.5 text-saffron" />
                Tour Option & Timing
              </label>
              <select
                id={optionSelectId}
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="w-full rounded-2xl border border-royal/20 bg-ivory/50 px-3.5 py-2.5 text-xs text-royal font-medium focus:border-royal focus:outline-none"
              >
                {tour.options.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Language Selection */}
          <div>
            <label
              htmlFor={langSelectId}
              className="block font-semibold text-royal mb-1.5 flex items-center gap-1.5"
            >
              <UserCheck className="h-3.5 w-3.5 text-saffron" />
              Guide Language
            </label>
            <select
              id={langSelectId}
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="w-full rounded-2xl border border-royal/20 bg-ivory/50 px-3.5 py-2.5 text-xs text-royal font-medium focus:border-royal focus:outline-none"
            >
              {languages.map((language) => <option key={language} value={language}>{language}</option>)}
            </select>
          </div>

          {/* Pickup Address */}
          <div>
            <label
              htmlFor={pickupInputId}
              className="block font-semibold text-royal mb-1.5 flex items-center gap-1.5"
            >
              <MapPin className="h-3.5 w-3.5 text-saffron" />
              Pickup Location
            </label>
            <input
              id={pickupInputId}
              type="text"
              placeholder="Hotel name or Airport"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="w-full rounded-2xl border border-royal/20 bg-ivory/50 px-3.5 py-2.5 text-xs text-royal font-medium placeholder:text-muted-foreground focus:border-royal focus:outline-none"
            />
          </div>

          {/* Special requirements */}
          <div>
            <label
              htmlFor={specialId}
              className="block font-semibold text-royal mb-1.5"
            >
              Special requirements <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <textarea
              id={specialId}
              rows={3}
              maxLength={1000}
              placeholder="Dietary needs, accessibility, celebrations…"
              value={specialRequirements}
              onChange={(e) => setSpecialRequirements(e.target.value)}
              className="w-full resize-none rounded-2xl border border-royal/20 bg-ivory/50 px-3.5 py-2.5 text-xs text-royal font-medium placeholder:text-muted-foreground focus:border-royal focus:outline-none"
            />
          </div>

          {/* Payment options (bookable tours only) */}
          {hasNumericPrice && (
            <fieldset className="space-y-2">
              <legend className="block font-semibold text-royal mb-1.5">Payment option</legend>
              {PAYMENT_OPTIONS.map((option) => {
                const active = paymentOption === option.id;
                return (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-3.5 py-2.5 transition-colors ${
                      active ? "border-saffron bg-saffron/10" : "border-royal/20 bg-ivory/50 hover:border-royal/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentOption"
                      value={option.id}
                      checked={active}
                      onChange={() => setPaymentOption(option.id)}
                      className="mt-1 accent-[var(--saffron-deep)]"
                    />
                    <span>
                      <span className="block font-semibold text-royal">{option.title}</span>
                      <span className="block text-[0.7rem] text-muted-foreground">{option.hint}</span>
                    </span>
                  </label>
                );
              })}
            </fieldset>
          )}

          {/* Live booking summary (estimate, display only) */}
          {hasNumericPrice && (
            <div className="rounded-2xl bg-mint/30 p-3.5 border border-mint/60 space-y-1.5" aria-live="polite">
              <p className="font-display text-sm font-bold text-royal leading-snug">{tour.title}</p>
              <div className="flex items-center justify-between text-xs text-foreground/75">
                <span>Date</span>
                <span className="font-semibold text-royal">{selectedDate}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-foreground/75">
                <span>Travellers</span>
                <span className="font-semibold text-royal">{travellerSummary}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-foreground/75">
                <span>
                  {formatPrice(tour.price, tour.currency)} × {travelers}
                </span>
                <span className="font-display font-bold text-royal text-sm">
                  {formatPrice(totalPrice, tour.currency)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs border-t border-royal/10 pt-1.5">
                <span className="font-semibold text-royal">Payable now</span>
                <span className="font-display font-bold text-saffron-deep text-sm">
                  {formatPrice(payableNow, tour.currency)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-foreground/75">
                <span>Remaining balance</span>
                <span className="font-semibold text-royal">{formatPrice(remainingBalance, tour.currency)}</span>
              </div>
              <div className="flex items-center justify-between text-[0.7rem] text-muted-foreground border-t border-royal/10 pt-1.5">
                <span>Taxes & AC Transport</span>
                <span className="text-mint-deep font-semibold">Included</span>
              </div>
              <p className="text-[0.65rem] text-muted-foreground">
                Estimate only — the final amount is confirmed when you book.
              </p>
            </div>
          )}

          <div className="grid gap-3">
            <label className="grid gap-1 font-semibold">Full name
              <input hidden name="website" tabIndex={-1} autoComplete="off" />
              <input className="rounded-2xl border border-royal/20 p-2.5" name="fullName" autoComplete="name" required minLength={2} maxLength={150} />
            </label>
            <label className="grid gap-1 font-semibold">Email
              <input className="rounded-2xl border border-royal/20 p-2.5" name="email" type="email" autoComplete="email" required maxLength={254} />
            </label>
            <label className="grid gap-1 font-semibold">Phone
              <input className="rounded-2xl border border-royal/20 p-2.5" name="phone" type="tel" autoComplete="tel" required maxLength={40} />
            </label>
          </div>
          {result && (
            <p role={result.success ? "status" : "alert"} className={result.success ? "text-emerald-800" : "text-red-800"}>
              {firstErrorMessage(result, "")}
            </p>
          )}
          <Button type="submit" disabled={submitting} variant="saffron" size="pill-lg" className="w-full mt-2 font-bold shadow-saffron">
            {submitting
              ? hasNumericPrice ? "Processing…" : "Sending…"
              : hasNumericPrice
                ? paymentOption === "pay_on_arrival" ? "Book now" : `Book now · Pay ${formatPrice(payableNow, tour.currency)}`
                : "Request this tour"}{" "}
            <ArrowUpRight className="h-4 w-4" />
          </Button>

          {/* WhatsApp Quick Link */}
          <Button
            asChild
            variant="outline-royal"
            size="pill"
            className="w-full gap-2 border-emerald-600/30 text-emerald-800 hover:bg-emerald-50 hover:text-emerald-900"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4 text-emerald-600 fill-emerald-100" />
              Enquire on WhatsApp
            </a>
          </Button>
        </form>

        {/* Confidence Section (Section 8) */}
        <div className="mt-6 border-t border-royal/10 pt-5 space-y-3">
          <p className="eyebrow text-[0.65rem] text-muted-foreground uppercase font-semibold">
            Book With Confidence
          </p>
          <ul className="space-y-2.5 text-xs text-foreground/80">
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 text-mint-deep shrink-0 mt-0.5" />
              <span>
                <strong>Govt. Certified Historians:</strong> Authentic stories, no unauthorized
                touts.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Car className="h-4 w-4 text-mint-deep shrink-0 mt-0.5" />
              <span>
                <strong>Dedicated AC Transport:</strong> Doorstep pickup, clean vehicle, verified
                chauffeur.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-mint-deep shrink-0 mt-0.5" />
              <span>
                <strong>Transparent Pricing:</strong> No hidden costs, toll taxes & parking
                pre-covered.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 text-saffron shrink-0 mt-0.5" />
              <span>
                <strong>Dedicated Trip Assistance:</strong> Reach our desk directly at{" "}
                <a
                  href={`tel:${(settings?.phone || settings?.phoneDisplay || "").replace(/[^+\d]/g, "")}`}
                  className="underline font-semibold text-royal"
                >
                  {settings?.phoneDisplay || settings?.phone || ""}
                </a>
              </span>
            </li>
          </ul>
        </div>
      </aside>

      {/* Mobile Sticky Floating Bottom Booking Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-paper/95 backdrop-blur-md border-t border-royal/15 p-3.5 shadow-lift">
        <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
          <div>
            <p className="text-[0.65rem] uppercase text-muted-foreground font-semibold">
              {hasNumericPrice ? "From" : "Pricing"}
            </p>
            <p className="font-display text-lg font-bold text-royal leading-none">
              {hasNumericPrice ? formatPrice(tour.price, tour.currency) : "Enquire for Price"}
              {hasNumericPrice && (
                <span className="text-[0.65rem] font-normal text-muted-foreground"> / person</span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button asChild variant="outline-royal" size="pill" className="text-xs px-3 h-10">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
              </a>
            </Button>
            <Button asChild variant="saffron" size="pill" className="text-xs px-5 h-10">
              <a href="#tour-enquiry">{hasNumericPrice ? "Book now" : "Request this tour"}</a>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
