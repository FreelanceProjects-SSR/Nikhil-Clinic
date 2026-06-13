import { ArrowRight } from "lucide-react";
import { memo } from "react";
import { facilityDetails } from "../data/siteData.js";
import SectionHeader from "./SectionHeader.jsx";

function Facilities() {
  return (
    <section id="facilities" className="section-pad bg-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Facilities"
          title="Premium clinic facilities for safe, comfortable treatment"
          text="A bright, hygienic and modern environment helps every patient feel confident before treatment begins."
        />
        <div className="grid auto-rows-fr gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {facilityDetails.map(({ title, summary, slug, icon: Icon }) => (
            <a
              key={title}
              href={`#facility/${slug}`}
              className="water-fill-card group min-w-0 rounded-2xl border-2 border-dental-honey/35 bg-white/85 p-4 pb-10 shadow-soft transition duration-300 hover:-translate-y-2 hover:border-dental-gold hover:shadow-glow sm:p-6 sm:pb-11"
            >
              <Icon className="relative z-10 mb-4 h-7 w-7 text-dental-gold transition duration-300 group-hover:text-white sm:mb-5 sm:h-8 sm:w-8" />
              <h3 className="relative z-10 font-black text-dental-ink transition duration-300 group-hover:text-white">{title}</h3>
              <p className="relative z-10 mt-3 text-sm leading-6 text-stone-600 transition duration-300 group-hover:text-white/90">{summary}</p>
              <span className="absolute bottom-4 right-4 z-10 grid h-7 w-7 place-items-center rounded-full bg-dental-gold/10 text-dental-gold transition duration-300 group-hover:translate-x-0.5 group-hover:bg-white/20 group-hover:text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Facilities);
