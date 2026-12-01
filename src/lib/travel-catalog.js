import "server-only";

import { cache } from "react";
import { getTourBySlug } from "@/data/tours";
import { blogSlugAliases } from "@/data/blog";
import { backendUrl } from "./backend";

export const getCatalog = cache(async () => {
  const response = await fetch(backendUrl("catalog"), {
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("The travel catalog is unavailable.");
  const data = await response.json();
  const guides = data.destination.map((guide) => ({ ...guide, id: guide.slug, slug: guide.slug + "-tours" }));
  const destinationById = Object.fromEntries(guides.map((guide) => [guide.id, guide]));
  const authors = Object.fromEntries(data.author.map((author) => [author.slug, { ...author, id: author.slug }]));
  const categories = data["blog-category"].map((category) => ({ ...category, id: category.slug }));
  const categoryById = Object.fromEntries(categories.map((category) => [category.id, category.label]));
  const reviews = new Map();
  for (const review of data.review) {
    if (!review.tourSlug) continue;
    if (!reviews.has(review.tourSlug)) reviews.set(review.tourSlug, []);
    reviews.get(review.tourSlug).push(review);
  }

  return {
    destinations: guides,
    destinationCards: guides.filter((guide) => guide.card?.description).map((guide) => ({
      ...guide.card, id: guide.id, city: guide.city, image: guide.card.image || guide.heroImage,
      href: guide.card.href || "/" + guide.slug,
    })),
    spots: Object.fromEntries(guides.map((guide) => [guide.id, guide.attractions ?? []])),
    testimonials: data.review.filter((review) => !review.tourSlug),
    tours: data.tour.map((tour) => {
      const tourReviews = reviews.get(tour.slug) ?? [];
      return {
        ...tour,
        currency: tour.currency || data.settings[0]?.currency || "USD",
        destination: destinationById[tour.destinationSlug]?.city ?? tour.destination,
        reviews: tourReviews.map((review) => ({ ...review, id: review.slug, comment: review.quote })),
        rating: tourReviews.length ? Number((tourReviews.reduce((total, review) => total + Number(review.rating), 0) / tourReviews.length).toFixed(1)) : null,
        reviewCount: tourReviews.length,
      };
    }),
    articles: data.article.map((article) => ({
      ...article,
      status: "published",
      category: categoryById[article.categorySlug] || article.category,
      author: authors[article.authorId],
      destinationPath: destinationById[article.destinationSlug]?.slug,
      destination: destinationById[article.destinationSlug]?.city ?? article.destination,
    })),
    authors,
    blogCategories: [{ id: "all", label: "All Articles" }, ...categories],
    settings: data.settings[0],
    menus: data.menu,
    sections: Object.fromEntries(data.section.map((section) => [section.slug, section])),
    homeSections: data.section.filter((section) => section.page === "home"),
  };
});

export function findTour(tours, slug) {
  return tours.find((tour) => tour.slug === slug || tour.id === slug)
    ?? tours.find((tour) => tour.slug === getTourBySlug(slug)?.slug);
}

export function findArticle(articles, slug) {
  return articles.find((article) => article.slug === slug || article.id === slug)
    ?? articles.find((article) => article.slug === blogSlugAliases[slug]);
}

export function relatedRecords(records, current, links, matches) {
  const others = records.filter((record) => record.slug !== current.slug);
  const ordered = [
    ...(links ?? []).map((slug) => others.find((record) => record.slug === slug || record.id === slug)).filter(Boolean),
    ...others.filter(matches),
    ...others,
  ];
  return [...new Set(ordered)].slice(0, 3);
}
