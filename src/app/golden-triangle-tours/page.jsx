import { DestinationPageTemplate } from "@/components/site/DestinationPageTemplate";
import { destinationMetadata } from "@/lib/destination-metadata";

const defaultMetadata = {
  title: "Golden Triangle Tour Packages (Delhi, Agra, Jaipur) | KranbsTour",
  description:
    "Book complete multi-day Golden Triangle tours combining Delhi, Agra, and Jaipur. 3-day, 4-day, and 5-day itineraries with private chauffeurs and handpicked luxury hotels.",
  openGraph: {
    title: "Golden Triangle Tour Packages (Delhi, Agra, Jaipur) | KranbsTour",
    description:
      "Experience India's most celebrated heritage circuit with KranbsTour's bespoke Golden Triangle private itineraries.",
    url: "https://kranbstour.com/golden-triangle-tours",
    type: "website",
  },
  alternates: {
    canonical: "/golden-triangle-tours",
  },
};

export function generateMetadata() {
  return destinationMetadata("golden-triangle", defaultMetadata);
}

export default function GoldenTriangleToursPage() {
  return <DestinationPageTemplate destinationKey="golden-triangle" />;
}
