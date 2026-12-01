import { getCatalog } from "./travel-catalog";

export async function editorialMetadata(page, defaults) {
  const { settings } = await getCatalog().catch(() => ({}));
  const title = settings?.[page + "SeoTitle"] || defaults.title;
  const description = settings?.[page + "SeoDescription"] || defaults.description;
  const image = settings?.[page + "OgImage"] || settings?.ogImage;

  return {
    ...defaults,
    title,
    description,
    openGraph: { ...defaults.openGraph, title, description, ...(image && { images: [image] }) },
    twitter: { card: "summary_large_image", title, description, ...(image && { images: [image] }) },
  };
}
