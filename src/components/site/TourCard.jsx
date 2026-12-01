"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { categoryLabels, formatPrice } from "@/data/tours";
import { cn } from "@/lib/utils";

/** Package card shared by carousels and tour listings. */
export function TourCard({ tour, className }) {
  const detailUrl = `/tours/${tour.slug}`;
  const category = categoryLabels[tour.category] || tour.tourType;
  const hasPrice = Number.isFinite(Number(tour.price)) && Number(tour.price) > 0;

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
          <Link href={detailUrl} className="hover:text-saffron-deep transition-colors">
            {tour.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-base leading-relaxed text-ink/70">{tour.summary || tour.overview}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-2 gap-y-3 pt-8 sm:pt-12">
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
