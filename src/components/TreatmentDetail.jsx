import { memo } from "react";

function TreatmentDetail({ treatment }) {
  const Icon = treatment.icon;
  const badgeImage = treatment.iconImage;
  const isFacilityDetail = treatment.eyebrow === "Facility Details";
  const highlights = isFacilityDetail
    ? ["Modern Setup", "Hygienic Space", "Comfort Ready"]
    : ["Clear Consultation", "Sterilized Instruments", "Comfort-first Visit"];

  return (
    <main className="page-top bg-gradient-to-b from-dental-cream via-white to-dental-pearl px-3 pb-14 sm:px-6 sm:pb-16 lg:px-8">
      <section className="container-page flex min-h-[calc(100vh-9rem)] items-center justify-center py-4 sm:py-8">
        <article className="grid w-full max-w-6xl gap-0 overflow-hidden rounded-[1.25rem] border border-dental-gold/15 bg-white shadow-glow sm:rounded-[2rem] lg:grid-cols-[1.08fr_0.92fr]">
          <div className={`${isFacilityDetail ? "bg-[linear-gradient(135deg,#fff8e6_0%,#ffffff_48%,#fff1c8_100%)] p-3 sm:p-6 lg:p-8" : "bg-dental-cream/70 p-3 sm:p-0"} lg:flex lg:flex-col lg:justify-center`}>
            <div className={`${isFacilityDetail ? "min-h-[18rem] sm:min-h-[26rem] lg:min-h-[30rem]" : "min-h-[18rem] sm:min-h-[28rem] lg:min-h-[32rem]"} relative overflow-hidden rounded-[1rem] border border-dental-honey/35 bg-white shadow-soft sm:rounded-[1.75rem]`}>
              <div className="pointer-events-none absolute left-0 top-0 z-10 h-28 w-28 rounded-br-[3.25rem] bg-dental-gold/10 sm:h-32 sm:w-32 sm:rounded-br-[4rem]" />
              <div className="pointer-events-none absolute left-0 top-0 z-10 h-16 w-16 rounded-br-[2.25rem] border-b border-r border-dental-honey/25 bg-white/35 sm:h-20 sm:w-20 sm:rounded-br-[3rem]" />
              <div className="pointer-events-none absolute bottom-0 right-0 z-10 h-28 w-28 rounded-tl-[3.25rem] bg-dental-gold/10 sm:h-32 sm:w-32 sm:rounded-tl-[4rem]" />
              <div className="pointer-events-none absolute bottom-0 right-0 z-10 h-16 w-16 rounded-tl-[2.25rem] border-l border-t border-dental-honey/25 bg-white/35 sm:h-20 sm:w-20 sm:rounded-tl-[3rem]" />
              {isFacilityDetail ? (
                <img
                  src={treatment.image}
                  alt={`${treatment.title} dental facility`}
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-contain object-center"
                />
              ) : (
                <img
                  src={treatment.image}
                  alt={`${treatment.title} dental treatment`}
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-contain object-center"
                />
              )}
            </div>
            <div className={`${isFacilityDetail ? "pt-3 sm:pt-5 lg:pt-6" : "pt-3 sm:p-5 lg:p-6 lg:pt-5"} grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3`}>
              {highlights.map((highlight) => (
                <button
                  type="button"
                  key={highlight}
                  className={`${isFacilityDetail ? "rounded-xl bg-white/95 shadow-soft sm:rounded-2xl" : "rounded-xl bg-white/85 shadow-sm"} flex min-h-12 items-center justify-center border border-dental-gold/35 px-3 py-2 text-center text-sm font-black leading-5 text-stone-700 transition duration-200 hover:-translate-y-0.5 hover:border-dental-gold hover:bg-dental-gold hover:text-white hover:shadow-md focus:outline-none sm:min-h-16 sm:text-[15px]`}
                >
                  {highlight}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center p-5 text-left sm:p-8 lg:p-10">
            <div className="flex items-center gap-3">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-dental-gold/25 bg-dental-cream/60 text-dental-gold sm:h-16 sm:w-16">
                {badgeImage ? (
                  <img
                    src={badgeImage}
                    alt={`${treatment.title} icon`}
                    loading="eager"
                    decoding="async"
                    className="h-11 w-11 object-contain sm:h-12 sm:w-12"
                  />
                ) : (
                  <Icon className="h-7 w-7" />
                )}
              </div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-dental-gold sm:text-sm sm:tracking-[0.24em]">
                {treatment.eyebrow || "Treatment Details"}
              </p>
            </div>
            <h1 className="mt-5 text-[2rem] font-black leading-tight text-dental-ink sm:text-4xl lg:text-5xl">
              {treatment.title}
            </h1>
            <p className="mt-4 max-w-xl text-base font-bold leading-7 text-stone-700 sm:mt-5 sm:text-lg sm:leading-8">{treatment.summary}</p>
            <div className="mt-5 h-px w-20 bg-dental-gold/35" />
            <p className="mt-5 max-w-xl text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">{treatment.details}</p>
            {treatment.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}

export default memo(TreatmentDetail);
