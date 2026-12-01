import { getCatalog } from "./travel-catalog";

export async function destinationMetadata(id, defaults = {}) {
  const { destinations } = await getCatalog();
  const guide = destinations.find((item) => item.id === id);
  if (!guide) return {};
  const title = guide.seoTitle || defaults.title || guide.heroTitle + " | KranbsTour";
  const description = guide.seoDescription || defaults.description || guide.heroDescription;
  const images = [guide.ogImage || guide.heroImage].filter(Boolean);

  return {
    ...defaults,
    title,
    description,
    alternates: { canonical: "/" + guide.slug },
    openGraph: { ...defaults.openGraph, title, description, images, url: "/" + guide.slug },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
