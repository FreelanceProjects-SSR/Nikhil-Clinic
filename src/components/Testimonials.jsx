import { Star } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

const testimonials = [
  ["Very clean clinic and friendly care.", "R. Meena"],
  ["My tooth pain was treated comfortably.", "S. Arul"],
  ["Best dental care near Kuthukalvalasai.", "P. Kavitha"],
  ["Good treatment for my child.", "J. Kumar"]
];

export default function Testimonials() {
  return (
    <section className="section-pad bg-gradient-to-b from-dental-cream to-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Testimonials"
          title="Patient words that build trust quickly"
          text="Simple, warm feedback creates confidence for first-time visitors."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map(([quote, name]) => (
            <article key={name} className="rounded-3xl bg-white p-6 shadow-soft">
              <div className="mb-5 flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-lg font-black leading-7 text-dental-ink">"{quote}"</p>
              <p className="mt-5 text-sm font-bold text-dental-gold">{name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
