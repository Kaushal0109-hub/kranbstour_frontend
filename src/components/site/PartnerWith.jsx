import { Reveal } from "./Reveal";
import { SiteText } from "./SiteContent";

const avatars = ["/avatars/avatar-1.jpg", "/avatars/avatar-2.jpg", "/avatars/avatar-3.jpg"];

export function PartnerWith({ content }) {
  const recentTravelerCount = Number(content?.recentTravelerCount);

  return (
    <section className="border-b border-neutral-100 bg-white py-7 lg:py-9">
      <div className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-10">
        <Reveal className="flex flex-col items-center gap-5 sm:grid sm:grid-cols-2 sm:justify-items-center lg:flex lg:flex-row lg:justify-between lg:gap-6">
          <div className="flex min-w-0 max-w-full items-center gap-4 rounded-3xl border border-neutral-200 px-4 py-3 shadow-xs sm:px-5">
            <div aria-hidden="true" className="flex shrink-0 -space-x-3">
              {avatars.map((avatar) => (
                <img key={avatar} src={avatar} alt="" width={48} height={48} className="size-9 rounded-full border-2 border-white object-cover sm:size-12" />
              ))}
              <span className="grid size-9 place-items-center rounded-full border-2 border-white bg-[#ffe500] text-xl font-bold text-neutral-950 sm:size-12">+</span>
            </div>
            <p className="max-w-[15rem] text-sm leading-snug text-neutral-950 sm:text-base">
              {Number.isSafeInteger(recentTravelerCount) && recentTravelerCount > 0 ? (
                <><strong>{recentTravelerCount}</strong> people used <strong>Kranbstour</strong> in the last <strong>24 hours</strong></>
              ) : (
                <>Explore India with <strong>Kranbstour</strong></>
              )}
            </p>
          </div>

          <div className="text-center lg:text-left">
            <h3 className="font-sans text-[1.75rem] font-bold leading-tight tracking-tight text-neutral-950">
              <SiteText section="partner-with" field="partner-with">{"Partner with"}</SiteText>
            </h3>
            <p className="mt-1 font-sans text-sm leading-snug text-neutral-500 sm:text-[0.9375rem]">
              <SiteText section="partner-with" field="we-are-a-trusted-partner-of-viator">
                {"We are a trusted partner of Viator, Trip advisor."}
              </SiteText>
            </p>
          </div>

          <div className="grid w-full max-w-[21rem] grid-cols-2 gap-3 sm:col-span-2 sm:gap-4">
            <div className="flex h-14 items-center justify-center rounded-[1.25rem] border border-neutral-200 px-4 sm:h-[4.375rem] sm:px-5">
              <img
                src={content?.viatorImage || "/partners/v.avif"}
                alt="Viator"
                className="max-h-8 w-full max-w-28 object-contain"
              />
            </div>
            <div className="flex h-14 items-center justify-center rounded-[1.25rem] border border-neutral-200 px-4 sm:h-[4.375rem] sm:px-5">
              <img
                src={content?.tripadvisorImage || "/partners/trip.avif"}
                alt="Tripadvisor"
                className="max-h-8 w-full max-w-28 object-contain"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
