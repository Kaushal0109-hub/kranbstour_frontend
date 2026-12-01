import { DestinationPageTemplate } from "@/components/site/DestinationPageTemplate";
import { destinationMetadata } from "@/lib/destination-metadata";

const defaultMetadata = {
  title: "Agra Tours & Taj Mahal Tour Packages | KranbsTour",
  description:
    "Discover Agra and the timeless Taj Mahal with curated sunrise tours, Mughal heritage excursions, and private guided day trips with licensed historians and luxury private transport.",
  openGraph: {
    title: "Agra Tours & Taj Mahal Tour Packages | KranbsTour",
    description:
      "Explore the Taj Mahal at dawn, Agra Fort, Baby Taj, and Mehtab Bagh with KranbsTour's private escorted tour packages.",
    url: "https://kranbstour.com/agra-tours",
    type: "website",
  },
  alternates: {
    canonical: "/agra-tours",
  },
};

export function generateMetadata() {
  return destinationMetadata("agra", defaultMetadata);
}

export default function AgraToursPage() {
  return <DestinationPageTemplate destinationKey="agra" />;
}
