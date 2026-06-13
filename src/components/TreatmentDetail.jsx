import { memo } from "react";

function TreatmentDetail({ treatment }) {
  const Icon = treatment.icon;

  return (
    <main className="page-top bg-gradient-to-b from-dental-cream via-white to-dental-pearl px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
      <section className="container-page flex min-h-[calc(100vh-14rem)] items-center justify-center">
        <article className="grid w-full max-w-5xl overflow-hidden rounded-[1.5rem] bg-white shadow-glow sm:rounded-[2rem] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-h-[220px] bg-dental-cream sm:min-h-[280px] lg:min-h-[520px]">
            <img
              src={treatment.image}
              alt={`${treatment.title} dental treatment tools`}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="flex flex-col justify-center p-5 text-center sm:p-10 lg:text-left">
            <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-dental-cream to-white text-dental-gold shadow-soft sm:mb-5 sm:h-14 sm:w-14 lg:mx-0">
              <Icon className="h-7 w-7" />
            </div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-dental-gold sm:text-sm sm:tracking-[0.24em]">
              {treatment.eyebrow || "Treatment Details"}
            </p>
            <h1 className="mt-3 text-2xl font-black leading-tight text-dental-ink sm:text-4xl lg:text-5xl">
              {treatment.title}
            </h1>
            <p className="mt-4 text-base font-bold leading-7 text-stone-700 sm:mt-5 sm:text-lg sm:leading-8">{treatment.summary}</p>
            <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">{treatment.details}</p>
            {treatment.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">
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
