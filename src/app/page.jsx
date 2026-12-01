import { getCatalog } from "@/lib/travel-catalog";
import { editorialMetadata } from "@/lib/editorial-metadata";
import { safeJsonLd } from "@/lib/backend";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { PartnerWith } from "@/components/site/PartnerWith";
import { TrustStrip } from "@/components/site/TrustStrip";
import { Destinations } from "@/components/site/Destinations";
import { Marquee } from "@/components/site/Marquee";
import { CityTours } from "@/components/site/CityTours";
import { GoldenTriangle } from "@/components/site/GoldenTriangle";
import { WhyChoose } from "@/components/site/WhyChoose";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Testimonials } from "@/components/site/Testimonials";
import { CtaBanner } from "@/components/site/CtaBanner";
import { SiteFooter } from "@/components/site/SiteFooter";


const defaultMetadata = {
  title: "KranbsTour — Private Tours to Agra, Delhi & Jaipur | Golden Triangle India",
  description:
    "Colourful, private journeys to the Taj Mahal, historic Delhi and royal Jaipur. Hand-crafted tour packages with licensed guides, luxury AC vehicles, and transparent pricing.",
  openGraph: {
    title: "KranbsTour — Private Tours to Agra, Delhi & Jaipur | Golden Triangle India",
    description:
      "Explore India's Golden Triangle: Agra, Delhi, and Jaipur. Tailor-made private day trips and multi-day tours with 5-star hospitality.",
    url: "https://kranbstour.com",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
};

const homepage = {
  hero: Hero, marquee: Marquee, "partner-with": PartnerWith, "trust-strip": TrustStrip,
  destinations: Destinations, "city-tours": CityTours, "golden-triangle": GoldenTriangle,
  "why-choose": WhyChoose, "how-it-works": HowItWorks, testimonials: Testimonials, "cta-banner": CtaBanner,
};

export function generateMetadata() {
  return editorialMetadata("home", defaultMetadata);
}

export default async function HomePage() {
  const catalog = await getCatalog();
  const jsonLdOrganization = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: catalog.settings?.companyName || "KranbsTour",
    url: "https://kranbstour.com",
    logo: catalog.settings?.logo || "https://kranbstour.com/kranbstour-logo.png",
    image: "https://kranbstour.com/partners/trip.avif",
    description:
      "Premier private tour operator in India specializing in Taj Mahal, Agra, Delhi, and Jaipur luxury guided tours.",
    telephone: catalog.settings?.phone,
    email: catalog.settings?.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Agra",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "1480",
    },
    sameAs: [
      "https://facebook.com/kranbstour",
      "https://instagram.com/kranbstour",
      "https://tripadvisor.com/kranbstour",
    ],
  };

  return (
    <div className="relative">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLdOrganization) }}
      />

      <SiteHeader />
      <main>
        {catalog.homeSections.map((section) => {
          const Section = homepage[section.slug];
          if (!Section) return null;
          const data = {
            destinations: { destinations: catalog.destinationCards, exploreSpots: catalog.spots },
            "city-tours": { packages: catalog.tours },
            "golden-triangle": { packages: catalog.tours },
            testimonials: { testimonials: catalog.testimonials },
            "cta-banner": { settings: catalog.settings },
          };
          return <Section key={section.slug} content={section} {...data[section.slug]} />;
        })}
      </main>
      <SiteFooter />
    </div>
  );
}
