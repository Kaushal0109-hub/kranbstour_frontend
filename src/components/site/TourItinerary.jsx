import { Clock, MapPin, Milestone } from "lucide-react";
import { images } from "@/data/tours";

function getStepImage(step, idx) {
  if (step.image) return step.image;
  const text = `${step.title || ""} ${step.detail || ""} ${step.location || ""}`.toLowerCase();
  if (text.includes("agra fort")) return images.agraFort;
  if (text.includes("taj mahal") || text.includes("sunrise")) return images.tajGoldenHour;
  if (text.includes("humayun")) return images.humayunsTomb;
  if (text.includes("qutub")) return images.qutubMinar;
  if (text.includes("red fort") || text.includes("chandni")) return images.redFort;
  if (text.includes("india gate")) return images.indiaGate;
  if (text.includes("amber")) return images.amberFort;
  if (text.includes("hawa mahal")) return images.hawaMahal;
  if (text.includes("city palace")) return images.cityPalace;
  if (text.includes("jal mahal")) return images.jalMahal;
  const fallbacks = [images.tajMahal, images.agraFort, images.tajArchway, images.amberFort];
  return fallbacks[idx % fallbacks.length];
}

export function TourItinerary({ itinerary = [], tourTitle = "" }) {
  if (!itinerary || itinerary.length === 0) return null;

  return (
    <section className="border-t border-royal/10 pt-8 sm:pt-10">
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-royal/10 text-royal">
          <Milestone className="h-4 w-4 text-saffron" />
        </span>
        <div>
          <h2 className="font-display text-2xl font-extrabold text-royal">Tour Itinerary</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Step-by-step route and activity schedule
          </p>
        </div>
      </div>

      <div className="mt-8 relative pl-2 sm:pl-4">
        {/* Vertical Connecting Line */}
        <div className="absolute left-6 sm:left-8 top-4 bottom-8 w-0.5 border-l-2 border-dashed border-royal/20" />

        <div className="space-y-5 sm:space-y-6">
          {itinerary.map((step, idx) => {
            const thumb = getStepImage(step, idx);
            return (
              <div key={idx} className="relative flex items-start gap-4 sm:gap-6 group">
                {/* Numbered Circle Marker */}
                <div className="relative z-10 grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-full bg-royal text-paper font-display text-xs sm:text-sm font-bold shadow-soft group-hover:bg-saffron transition-colors">
                  {idx + 1}
                </div>

                {/* Itinerary Step Card with Right Thumbnail */}
                <div className="flex-1 rounded-2xl border border-royal/10 bg-paper p-4 sm:p-5 shadow-xs group-hover:shadow-soft transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="eyebrow text-[11px] text-saffron-deep font-bold uppercase tracking-wider">
                          {step.day || `Stop ${idx + 1}`}
                        </span>
                        {step.time && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-ivory px-2.5 py-0.5 text-[11px] font-semibold text-royal">
                            <Clock className="h-3 w-3 text-saffron" />
                            {step.time}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1.5 font-display text-lg font-bold text-royal">
                        {step.title}
                      </h3>

                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-foreground/80">
                        {step.detail}
                      </p>

                      {step.location && (
                        <p className="mt-2.5 flex items-center gap-1 text-xs text-muted-foreground font-medium">
                          <MapPin className="h-3.5 w-3.5 text-saffron" />
                          {step.location}
                        </p>
                      )}
                    </div>

                    {thumb && (
                      <div className="relative aspect-[16/10] w-full sm:w-32 shrink-0 overflow-hidden rounded-xl bg-ivory border border-royal/10">
                        <img
                          src={thumb}
                          alt={step.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-ivory/60 p-4 border border-royal/10 text-xs text-foreground/70">
        <p>
          * Timings are approximate and may vary based on traffic, weather, and crowd conditions.
        </p>
      </div>
    </section>
  );
}
