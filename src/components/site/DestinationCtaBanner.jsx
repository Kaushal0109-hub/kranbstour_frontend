"use client";

import { ArrowUpRight, Mail, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Cloud, PaperPlane } from "./Decor";
import { SiteText, useSiteContent } from "./SiteContent";

export function DestinationCtaBanner({ destinationName = "India" }) {
  const { settings } = useSiteContent();
  const email = settings?.email || "hello@kranbstour.com";
  const phone = settings?.phoneDisplay || settings?.phone || "";
  const tel = (settings?.phone || phone).replace(/[^+\d]/g, "");

  return (
    <section className="relative overflow-hidden bg-royal py-16 sm:py-20 text-ivory">
      <Cloud className="pointer-events-none absolute -top-10 left-[8%] w-48 text-paper/10 animate-cloud-slow" />
      <PaperPlane className="pointer-events-none absolute bottom-8 right-[10%] h-12 w-20 text-ivory/20" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="eyebrow inline-flex items-center gap-1.5 rounded-full bg-paper/10 px-4 py-1 text-xs text-saffron">
          <Sparkles className="h-3.5 w-3.5" />{" "}
          <SiteText section="destination-cta-banner" field="tailor-made-private-journeys">
            {"Tailor-Made Private Journeys"}
          </SiteText>
        </span>

        <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl text-paper">
          <SiteText section="destination-cta-banner" field="ready-to-plan-your">
            {"Ready to Plan Your"}
          </SiteText>{" "}
          {destinationName}{" "}
          <SiteText section="destination-cta-banner" field="tour">
            {"Tour?"}
          </SiteText>
        </h2>

        <p className="hand mt-2 text-2xl text-saffron sm:text-3xl">
          <SiteText section="destination-cta-banner" field="crafted-to-your-pace-schedule-preferences">
            {"Crafted to your pace, schedule & preferences"}
          </SiteText>
        </p>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
          <SiteText section="destination-cta-banner" field="whether-you-need-a-private-day-excursion">
            {
              "Whether you need a private day excursion, a luxury heritage circuit, or specialized photography pacing, our dedicated local travel designers will create your dream itinerary."
            }
          </SiteText>
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button asChild variant="saffron" size="pill-lg">
            <a
              href={`mailto:${email}?subject=${encodeURIComponent(
                `Custom Tour Inquiry: ${destinationName}`
              )}`}
            >
              <SiteText section="destination-cta-banner" field="request-custom-itinerary">
                {"Request Custom Itinerary"}
              </SiteText>{" "}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>

          {tel ? (
            <Button asChild variant="outline-ivory" size="pill-lg">
              <a href={`tel:${tel}`} className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-saffron" /> {phone || "Call Travel Desk"}
              </a>
            </Button>
          ) : null}

          <Button asChild variant="outline-ivory" size="pill-lg">
            <a href={`mailto:${email}`} className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-saffron" /> {email}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
