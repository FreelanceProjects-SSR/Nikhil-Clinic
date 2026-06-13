import { Sparkles } from "lucide-react";
import { memo } from "react";
import { transformations } from "../data/siteData.js";
import SectionHeader from "./SectionHeader.jsx";

function BeforeAfter() {
  return (
    <section className="section-pad bg-gradient-to-br from-dental-ink via-stone-900 to-dental-gold text-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Smile Transformations"
          title="Before and after style gallery"
          text="Premium visual cards showing the kind of confidence patients expect from modern dental care."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {transformations.map(([title, text, image], index) => (
            <article key={title} className="rounded-3xl bg-white/10 p-3 shadow-glow ring-1 ring-white/15 backdrop-blur">
              <div className="relative flex min-h-52 items-center justify-center overflow-hidden rounded-2xl bg-white p-2">
                <img src={image} alt={title} loading="lazy" decoding="async" width="640" height="480" className="h-auto max-h-64 w-full object-contain object-center" />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-black text-dental-ink">
                  Result {index + 1}
                </span>
              </div>
              <div className="px-2 py-4">
                <div className="mb-2 flex items-center gap-2 text-yellow-300">
                  <Sparkles className="h-4 w-4" />
                  <p className="text-xs font-black uppercase tracking-widest">Transformation</p>
                </div>
                <p className="text-base font-black text-white">{title}</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-amber-50">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(BeforeAfter);
