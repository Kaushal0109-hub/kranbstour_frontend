import { Car, Compass, Headset, Landmark } from "lucide-react";

import { Squiggle } from "./Decor";
import { Reveal } from "./Reveal";
import { SiteText } from "./SiteContent";


const defaultIndicators = [
  {
    icon: Compass,
    title: "Personalized Tours",
    text: "Plans shaped around you",
    tone: "bg-mint text-mint-deep",
  },
  {
    icon: Landmark,
    title: "Local Experiences",
    text: "Guides who call these cities home",
    tone: "bg-peach text-saffron-deep",
  },
  {
    icon: Car,
    title: "Comfortable Travel",
    text: "Private, air-conditioned rides",
    tone: "bg-sky text-sky-deep",
  },
  {
    icon: Headset,
    title: "Dedicated Assistance",
    text: "Help before and during your trip",
    tone: "bg-cream text-royal",
  },
];

/** "Travel With Confidence" — neutral trust indicators (no invented partners or stats). */
export function TrustStrip({ content }) {
  const indicators = (content?.indicators ?? defaultIndicators).map((item, index) => ({ ...defaultIndicators[index % defaultIndicators.length], ...item }));
  return (
    <section aria-labelledby="trust-heading" className="bg-paper py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-10">
        <Reveal className="grid items-center gap-7 rounded-[2rem] border border-royal/10 bg-cream p-5 sm:gap-9 sm:rounded-[2.5rem] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.25fr)] lg:p-10">
          <div>
            <p className="hand text-2xl text-saffron-deep sm:text-3xl"><SiteText section="trust-strip" field="why-people-book-with-us">{"Why people book with us"}</SiteText></p>
            <h2 id="trust-heading" className="mt-2 text-4xl leading-[1.05] font-bold text-balance sm:text-5xl"><SiteText section="trust-strip" field="travel-with-confidence">{"Travel With Confidence"}</SiteText></h2>
            <Squiggle className="mt-3 h-2 w-20 text-saffron" />
            <p className="mt-3 max-w-md text-base leading-relaxed text-ink/75"><SiteText section="trust-strip" field="reliable-thoughtfully-planned-journeys-through-agra-delhi">{"Reliable, thoughtfully planned journeys through Agra, Delhi and Jaipur — so you can simply enjoy every moment."}</SiteText></p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {indicators.map((item) => (
              <li
                key={item.title}
                className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 rounded-[1.5rem] border border-royal/10 bg-paper p-4 shadow-soft sm:p-5 xl:grid-cols-1 xl:content-start xl:gap-y-4"
              >
                <span
                  className={`grid size-12 place-items-center rounded-2xl ${item.tone}`}
                >
                  <item.icon aria-hidden="true" className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg leading-snug font-bold">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
