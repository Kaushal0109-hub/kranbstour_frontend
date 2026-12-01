"use client";

import { ArrowUpRight, MessageCircle, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Cloud, PaperPlane } from "./Decor";
import { SiteText, useSiteContent } from "./SiteContent";

export function TourFinalCta({ content, tour }) {
  const { settings } = useSiteContent();
  const phone = settings?.phoneDisplay || settings?.phone || "";
  const tel = (settings?.phone || phone).replace(/[^+\d]/g, "");
  const whatsappDigits = (settings?.whatsappNumber || "").replace(/\D/g, "");
  const whatsappMessage = `Hello KranbsTour, I am interested in booking "${tour.title}". Please assist me with availability and details.`;
  const whatsappUrl = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(whatsappMessage)}`
    : "#";

  return (
    <section className="relative overflow-hidden bg-royal py-16 sm:py-20 text-ivory">
      <Cloud className="pointer-events-none absolute -top-10 left-[10%] w-48 text-paper/10 animate-cloud-slow" />
      <PaperPlane className="pointer-events-none absolute bottom-8 right-[12%] h-12 w-20 text-ivory/20" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="eyebrow inline-flex items-center gap-1.5 rounded-full bg-paper/10 px-4 py-1 text-xs text-saffron">
          <Sparkles className="h-3.5 w-3.5" />{" "}
          <SiteText section="tour-final-cta" field="tailor-made-private-journeys">
            {"Tailor-Made Private Journeys"}
          </SiteText>
        </span>

        <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl text-paper">
          <SiteText section="tour-final-cta" field="ready-to-experience-this-journey">
            {"Ready to Experience This Journey?"}
          </SiteText>
        </h2>

        <p className="hand mt-2 text-2xl text-saffron sm:text-3xl">
          <SiteText section="tour-final-cta" field="make-your-next-trip-memorable-with-kranbstour">
            {"Make your next trip memorable with KranbsTour"}
          </SiteText>
        </p>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
          <SiteText section="tour-final-cta" field="have-special-requests-dietary-preferences-or-specific">
            {
              "Have special requests, dietary preferences, or specific timing needs? Our local destination specialists are ready to fine-tune your itinerary to perfection."
            }
          </SiteText>
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button asChild variant="saffron" size="pill-lg">
            <a href={content?.tourEnquiryUrl || "#tour-enquiry"}>
              <SiteText section="tour-final-cta" field="request-this-tour">
                {"Request This Tour"}
              </SiteText>{" "}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline-ivory"
            size="pill-lg"
            className="border-emerald-400 text-emerald-200 hover:bg-emerald-950/40"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <SiteText section="tour-final-cta" field="enquire-on-whatsapp">
                {"Enquire on WhatsApp"}
              </SiteText>
            </a>
          </Button>

          {tel ? (
            <Button asChild variant="outline-ivory" size="pill-lg">
              <a href={`tel:${tel}`} className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-saffron" /> {phone || "Call Our Desk"}
              </a>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
