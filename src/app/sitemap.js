import { getCatalog } from "@/lib/travel-catalog";

export default async function sitemap() {
  const base = process.env.SITE_URL || "https://kranbstour.com";
  const { destinations, tours, articles } = await getCatalog();
  return [
    "/", "/blog", "/contact",
    ...destinations.map((item) => "/" + item.slug),
    ...tours.map((item) => "/tours/" + item.slug),
    ...articles.map((item) => "/blog/" + item.slug),
  ].map((path) => ({ url: new URL(path, base).href }));
}
