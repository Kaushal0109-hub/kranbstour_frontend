import { getCatalog } from "@/lib/travel-catalog";
import { editorialMetadata } from "@/lib/editorial-metadata";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { ContactHero } from "@/components/site/ContactHero";
import { ContactInfoCards } from "@/components/site/ContactInfoCards";
import { ContactFormSection } from "@/components/site/ContactFormSection";
import { ContactWhatsAppBanner } from "@/components/site/ContactWhatsAppBanner";
import { ContactDestinationHelp } from "@/components/site/ContactDestinationHelp";
import { ContactLocationSection } from "@/components/site/ContactLocationSection";
import { ContactFaqSection } from "@/components/site/ContactFaqSection";
import { ContactFinalCta } from "@/components/site/ContactFinalCta";


const defaultMetadata = {
  title: "Contact Us — KranbsTour | Plan Your Dream Tour to Agra, Delhi & Jaipur",
  description:
    "Have questions, need help choosing a tour, or want to plan a custom trip to the Taj Mahal, Agra, Delhi, or Jaipur? Contact KranbsTour's dedicated travel team today.",
  openGraph: {
    title: "Contact Us — KranbsTour | Plan Your Dream Tour to Agra, Delhi & Jaipur",
    description:
      "Connect with KranbsTour for tailor-made private tours, licensed guides, and seamless journeys across India's Golden Triangle.",
    url: "https://kranbstour.com/contact",
    type: "website",
  },
  alternates: {
    canonical: "/contact",
  },
};

export function generateMetadata() {
  return editorialMetadata("contact", defaultMetadata);
}

export default async function ContactPage() {
  const { destinations, settings, sections } = await getCatalog();
  const breadcrumbs = [
    {
      label: "Contact Us",
      href: "/contact",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-paper text-foreground selection:bg-saffron/20 selection:text-royal">
      {/* Global KranbsTour Navigation Header */}
      <SiteHeader />

      <main className="flex-1">
        {/* Breadcrumb Navigation */}
        <Breadcrumb items={breadcrumbs} showRoot={false} />

        {/* 1. Travel-Themed Contact Hero */}
        {sections["contact-hero"] && <ContactHero content={sections["contact-hero"]} />}

        {/* 2. Contact Information Cards */}
        {sections["contact-info-cards"] && <ContactInfoCards settings={settings} />}

        {/* 3. Main Two-Column Contact Form Section */}
        {sections["contact-form-section"] && <ContactFormSection destinations={destinations.map(({ id, city }) => ({ id, city }))} content={sections["contact-form-section"]} settings={settings} />}

        {/* 4. Quick WhatsApp Enquiry Banner */}
        {sections["contact-whats-app-banner"] && <ContactWhatsAppBanner settings={settings} />}

        {/* 5. Destination Help Section */}
        {sections["contact-destination-help"] && <ContactDestinationHelp />}

        {/* 6. Office / Operations Location Section */}
        {sections["contact-location-section"] && <ContactLocationSection settings={settings} />}

        {/* 7. Contact FAQs Accordion */}
        {sections["contact-faq-section"] && <ContactFaqSection content={sections["contact-faq-section"]} />}

        {/* 8. Final Encouraging Call to Action */}
        {sections["contact-final-cta"] && <ContactFinalCta settings={settings} content={sections["contact-final-cta"]} />}
      </main>

      {/* Global Footer */}
      <SiteFooter />
    </div>
  );
}
