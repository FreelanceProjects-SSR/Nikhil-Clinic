import { facilities } from "../data/siteData.js";
import SectionHeader from "./SectionHeader.jsx";

export default function Facilities() {
  return (
    <section id="facilities" className="section-pad bg-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Facilities"
          title="Premium clinic facilities for safe, comfortable treatment"
          text="A bright, hygienic and modern environment helps every patient feel confident before treatment begins."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map(([title, text, Icon]) => (
            <div key={title} className="rounded-3xl bg-gradient-to-br from-white to-dental-cream p-6 shadow-soft">
              <Icon className="mb-5 h-8 w-8 text-dental-gold" />
              <h3 className="font-black text-dental-ink">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-stone-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
