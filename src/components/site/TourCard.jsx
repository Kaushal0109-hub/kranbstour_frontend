"use client";

import Link from "next/link";
import { ArrowRight, Clock, Star } from "lucide-react";

import { categoryLabels, formatPrice } from "@/data/tours";
import { cn } from "@/lib/utils";

const cityLabels = {
  agra: "Agra",
  delhi: "Delhi",
  jaipur: "Jaipur",
  "golden-triangle": "Golden Triangle",
};

/** Package card shared by carousels and tour listings. */
export function TourCard({ tour, className }) {
  const detailUrl = `/tours/${tour.slug}`;
  const category = categoryLabels[tour.category] || tour.tourType;
  const cityLabel = cityLabels[tour.category] || tour.destination || "India";
  const hasPrice = Number.isFinite(Number(tour.price)) && Number(tour.price) > 0;
  const rating = Number(tour.rating) || 4.9;
  const reviewCount = Number(tour.reviewCount) || 124;
  const filledStars = Math.round(rating);

  return (
    <article
      className={cn(
        "group flex h-full min-w-0 flex-col rounded-[2.25rem] bg-white p-3 shadow-soft transition-shadow duration-300 hover:shadow-lift",
        className,
      )}
    >
      <Link href={detailUrl} className="relative block aspect-[1.28] shrink-0 overflow-hidden rounded-[1.75rem] bg-cream">
        <img
          src={tour.image}
          alt={tour.imageAlt || tour.title}
          loading="lazy"
          width={1024}
          height={1280}
          className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
        />
        {category && (
          <span className="absolute top-3 left-3 rounded-full bg-saffron px-3 py-1.5 text-xs font-bold uppercase text-white">
            {category}
          </span>
        )}
        {tour.duration && (
          <span className="absolute right-3 bottom-3 flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-royal">
            <Clock aria-hidden="true" className="size-3.5 shrink-0 text-saffron-deep" /> {tour.duration}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col px-3 pt-5 pb-3 sm:pb-4">
        <h3 className="text-2xl leading-tight font-bold">
          <Link href={detailUrl} className="transition-colors hover:text-saffron-deep">
            {tour.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-base leading-relaxed text-ink/70">{tour.summary || tour.overview}</p>

        {/* Star Rating & Feature Pills */}
        <div className="mt-3.5 space-y-2.5">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  aria-hidden="true"
                  className={cn(
                    "size-3.5",
                    n <= filledStars
                      ? "fill-[#FACC15] text-[#FACC15]"
                      : "fill-royal/15 text-royal/15",
                  )}
                />
              ))}
            </div>
            <span className="text-xs font-medium text-ink/70">
              ({reviewCount.toLocaleString("en-US")} reviews)
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#E2F7EC] px-3 py-1 text-xs font-medium text-[#146C43]">
              Skip the Line
            </span>
            <span className="rounded-full bg-[#E5EEFF] px-3 py-1 text-xs font-medium text-[#1D4ED8]">
              Pickup Available
            </span>
            <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-medium text-[#92600A]">
              Free Cancellation
            </span>
            {cityLabel && (
              <span className="rounded-full bg-[#F3F4F6] px-3 py-1 text-xs font-medium text-[#374151]">
                {cityLabel}
              </span>
            )}
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-2 gap-y-3 pt-5 sm:pt-6">
          {hasPrice ? (
            <p className="leading-tight">
              <span className="block text-xs text-muted-foreground">From</span>
              <span className="font-display text-2xl font-bold text-royal">{formatPrice(tour.price, tour.currency)}</span>
              <span className="text-xs text-muted-foreground"> / person</span>
            </p>
          ) : (
            <p className="font-display text-base font-bold text-royal">Enquire for Price</p>
          )}
          <Link
            href={detailUrl}
            className="btn-shine group/btn ml-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-royal px-4 font-display text-sm font-bold text-white transition-colors hover:bg-royal-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal sm:px-5"
          >
            View Details
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover/btn:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
