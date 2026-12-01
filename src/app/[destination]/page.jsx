import { notFound } from "next/navigation";
import { DestinationPageTemplate } from "@/components/site/DestinationPageTemplate";
import { getCatalog } from "@/lib/travel-catalog";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { destination } = await params;
  const { destinations } = await getCatalog();
  const guide = destinations.find((item) => item.slug === destination);
  if (!guide) return {};

  return {
    title: guide.seoTitle || guide.heroTitle + " | KranbsTour",
    description: guide.seoDescription || guide.heroDescription,
    openGraph: { images: [guide.ogImage || guide.heroImage].filter(Boolean) },
    twitter: { card: "summary_large_image", images: [guide.ogImage || guide.heroImage].filter(Boolean) },
    alternates: { canonical: "/" + guide.slug },
  };
}

export default async function DestinationPage({ params }) {
  const { destination } = await params;
  if (!destination.endsWith("-tours")) notFound();

  return <DestinationPageTemplate destinationKey={destination.slice(0, -6)} />;
}
