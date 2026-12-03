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
    tone: "bg-[#FEF2D6] text-royal",
  },
];

/** "Travel With Confidence" — editorial trust strip with monument cutouts and wave. */
export function TrustStrip({ content }) {
  const indicators = (content?.indicators ?? defaultIndicators).map((item, index) => ({
    ...defaultIndicators[index % defaultIndicators.length],
    ...item,
  }));

  return (
    <section
      aria-labelledby="trust-heading"
      className="relative overflow-x-clip bg-paper pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Subtle top-left decorative mandala */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -top-10 -left-10 h-52 w-52 text-[#E6D5BE]/55 sm:h-64 sm:w-64"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="1">
          <circle cx="100" cy="100" r="24" />
          <circle cx="100" cy="100" r="44" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="66" />
          <circle cx="100" cy="100" r="88" strokeDasharray="3 5" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <path
              key={deg}
              d="M100 12 Q114 48 100 76 Q86 48 100 12 Z"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
        </g>
      </svg>

      <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-10">
        <Reveal className="relative">
          {/* Warm ambient glow behind Taj Mahal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-4 h-44 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,154,35,0.14)_0%,transparent_70%)] blur-xl sm:right-10 sm:h-56 sm:w-96"
          />

          {/* Flying birds accent above the card */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 48"
            className="pointer-events-none absolute -top-12 right-[230px] z-0 hidden w-24 text-royal/45 sm:block lg:-top-16 lg:right-[360px] lg:w-28"
            fill="none"
          >
            <path
              d="M8 28 C14 22, 18 24, 21 27 C24 22, 29 21, 34 25"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M44 16 C49 11, 53 13, 55 16 C58 11, 63 10, 67 14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M78 30 C82 26, 85 27, 87 30 C90 26, 94 25, 97 28"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>

          {/* Taj Mahal Cutout peeking above top-right */}
          <img
            src="/images/trust/taj-mahal-cutout.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-2 z-0 w-[230px] select-none sm:-top-32 sm:right-4 sm:w-[310px] lg:-top-40 lg:right-6 lg:w-[370px]"
          />

          {/* Main Rounded Cream Container */}
          <div className="relative isolate z-10 rounded-[2rem] border border-[#E9DCCB] bg-[#FBF7ED] bg-gradient-to-br from-[#FFFDF9] via-[#FDF7EC] to-[#FAF1E2] px-6 pt-8 pb-14 shadow-[0_18px_45px_-18px_rgba(20,43,85,0.10)] sm:rounded-[2.5rem] sm:px-10 sm:pt-10 sm:pb-14 lg:px-12 lg:pt-10 lg:pb-11">
            {/* Clipped Bottom Decorative Landscape Wrapper */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
            >
              {/* Soft warm glow inside top-right behind cards */}
              <div className="pointer-events-none absolute -top-12 right-12 h-40 w-80 rounded-full bg-saffron/10 blur-2xl" />

              {/* Soft Landscape Foundation */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[90px] sm:h-[110px] lg:h-[120px]"
                style={{
                  background:
                    "linear-gradient(to top, rgba(243, 174, 65, 0.12), rgba(250, 224, 181, 0.05), transparent)",
                }}
              />

              {/* Flowing Orange Wave at Bottom */}
              <img
                src="/images/trust/orange-wave.png"
                alt=""
                className="pointer-events-none absolute -bottom-3 left-0 z-[1] h-[80px] w-full object-cover object-bottom opacity-25 saturate-75 select-none sm:h-[100px] sm:opacity-35 lg:h-[115px]"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, #000 45%, #000 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, #000 45%, #000 100%)",
                }}
              />

              {/* Amber Fort Cutout blended inside bottom-left */}
              <img
                src="/images/trust/amber-fort-cutout.png"
                alt=""
                className="pointer-events-none absolute bottom-0 left-0 z-[2] hidden h-auto w-[clamp(140px,21%,245px)] object-contain object-left-bottom opacity-45 select-none sm:block sm:opacity-65"
                style={{
                  filter: "saturate(0.75) contrast(0.85)",
                  maskImage:
                    "linear-gradient(to right, #000 0%, #000 40%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, #000 0%, #000 40%, transparent 100%)",
                }}
              />
            </div>

            {/* Content Grid */}
            <div className="relative z-[2] grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.25fr)] lg:gap-10">
              <div className="lg:pb-14">
                <p className="hand text-2xl text-saffron-deep sm:text-[1.75rem]">
                  <SiteText section="trust-strip" field="why-people-book-with-us">
                    {"Why people book with us"}
                  </SiteText>
                </p>
                <h2
                  id="trust-heading"
                  className="mt-1 text-4xl leading-[1.04] font-bold tracking-tight text-royal text-balance sm:text-[2.85rem]"
                >
                  <SiteText section="trust-strip" field="travel-with-confidence">
                    {"Travel With Confidence"}
                  </SiteText>
                </h2>
                <Squiggle className="mt-3 h-2.5 w-24 text-saffron" />
                <p className="mt-3.5 max-w-md text-[0.95rem] leading-relaxed text-ink/80">
                  <SiteText
                    section="trust-strip"
                    field="reliable-thoughtfully-planned-journeys-through-agra-delhi"
                  >
                    {
                      "Reliable, thoughtfully planned journeys through Agra, Delhi and Jaipur — so you can simply enjoy every moment."
                    }
                  </SiteText>
                </p>
              </div>

              <ul className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                {indicators.map((item) => (
                  <li
                    key={item.title}
                    className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 rounded-[1.35rem] border border-royal/5 bg-paper p-5 shadow-[0_12px_30px_-10px_rgba(20,43,85,0.12)] transition-transform duration-300 hover:-translate-y-1 xl:grid-cols-1 xl:content-start xl:gap-y-4"
                  >
                    <span
                      className={`grid size-12 place-items-center rounded-full ${item.tone}`}
                    >
                      <item.icon aria-hidden="true" className="size-5.5" />
                    </span>
                    <div>
                      <h3 className="text-[1.05rem] leading-snug font-bold text-royal">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink/70">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
