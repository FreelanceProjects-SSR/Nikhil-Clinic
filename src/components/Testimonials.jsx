import { BadgeCheck, Star } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import useMobileSafeInView from "../hooks/useMobileSafeInView.js";
import SectionHeader from "./SectionHeader.jsx";

const testimonials = [
  {
    quote: "Very clean clinic and friendly care. The doctor explained every step calmly and made the visit comfortable.",
    name: "R. Meena",
    treatment: "Dental Checkup",
    date: "2 weeks ago"
  },
  {
    quote: "My tooth pain was treated comfortably. The root canal process was smooth and I felt confident throughout.",
    name: "S. Arul",
    treatment: "Root Canal",
    date: "1 month ago"
  },
  {
    quote: "Best dental care near Kuthukalvalasai. Clean rooms, modern equipment and kind support from the team.",
    name: "P. Kavitha",
    treatment: "Teeth Cleaning",
    date: "3 weeks ago"
  },
  {
    quote: "Good treatment for my child. They handled the appointment patiently and made my child feel relaxed.",
    name: "J. Kumar",
    treatment: "Kids Care",
    date: "1 month ago"
  },
  {
    quote: "The clinic feels neat and hygienic. Appointment timing was respected and the care was very professional.",
    name: "M. Priya",
    treatment: "Tooth Filling",
    date: "4 weeks ago"
  },
  {
    quote: "I visited for gum care and got clear guidance. The treatment plan was simple to understand.",
    name: "A. Shankar",
    treatment: "Gum Care",
    date: "2 months ago"
  },
  {
    quote: "Friendly doctor, polite staff and a peaceful clinic setup. I recommend this place for family dental visits.",
    name: "V. Lakshmi",
    treatment: "Family Visit",
    date: "2 months ago"
  },
  {
    quote: "My smile makeover consultation was detailed and honest. They suggested only what was needed.",
    name: "D. Nithya",
    treatment: "Smile Makeover",
    date: "3 months ago"
  }
];

const stats = [
  { value: 4.9, label: "Average rating", suffix: "/5", decimals: 1 },
  { value: 1000, label: "Family visits", suffix: "+" },
  { value: 98, label: "Comfort feedback", suffix: "%" }
];

function CountUpNumber({ value, suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  const shouldCount = useMobileSafeInView(ref);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldCount) return undefined;

    if (window.matchMedia("(max-width: 767px)").matches) {
      setCount(value);
      return undefined;
    }

    const duration = value >= 1000 ? 1600 : 950;
    let animationFrame;
    let startTime;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(easedProgress * value);

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = window.requestAnimationFrame(animate);

    return () => window.cancelAnimationFrame(animationFrame);
  }, [shouldCount, value]);

  const roundedCount = decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString("en-IN");

  return <span ref={ref} className="inline-block tabular-nums">{roundedCount}{suffix}</span>;
}

const RatingStars = memo(function RatingStars() {
  return (
    <div className="flex gap-1 text-amber-400" aria-label="5 star rating">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className="h-4 w-4 fill-current" />
      ))}
    </div>
  );
});

function Testimonials() {
  return (
    <section className="section-pad bg-gradient-to-b from-dental-cream via-white to-dental-pearl">
      <div className="container-page">
        <SectionHeader
          eyebrow="Reviews"
          title="Real patient reviews from happy smiles"
          text="Warm words from patients who visited for checkups, pain relief, kids care and smile treatments."
        />

        <div className="mb-6 grid gap-3 rounded-[1.5rem] border border-dental-honey/20 bg-white/90 p-3 shadow-soft sm:grid-cols-3 sm:gap-4 sm:rounded-[2rem] sm:p-5">
          {stats.map(({ value, label, suffix, decimals }) => (
            <div key={label} className="rounded-2xl bg-dental-cream px-4 py-4 text-center sm:px-5">
              <p className="text-2xl font-black text-dental-gold sm:text-3xl">
                <CountUpNumber value={value} suffix={suffix} decimals={decimals} />
              </p>
              <p className="mt-1 text-xs font-black uppercase tracking-[0.16em] text-dental-ink">{label}</p>
            </div>
          ))}
        </div>

        <div className="grid auto-rows-fr gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map(({ quote, name, treatment, date }) => (
            <article
              key={name}
              className="water-fill-card testimonial-card group flex min-w-0 flex-col overflow-hidden rounded-[1.35rem] border border-dental-honey/20 bg-white/95 p-4 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-dental-gold/60 hover:shadow-glow sm:min-h-72 sm:rounded-[1.75rem] sm:p-5"
            >
              <div className="relative z-10 flex items-start justify-between gap-3">
                <RatingStars />
                <span className="rounded-full bg-dental-cream px-3 py-1 text-[0.68rem] font-black uppercase tracking-[0.12em] text-dental-gold transition duration-300 group-hover:bg-white/20 group-hover:text-white">
                  {date}
                </span>
              </div>
              <p className="relative z-10 mt-4 grow text-sm font-extrabold leading-7 text-dental-ink transition duration-300 group-hover:text-white sm:mt-5 sm:text-base">"{quote}"</p>
              <div className="relative z-10 mt-6 flex items-end justify-between gap-4 border-t border-dental-honey/20 pt-4 transition duration-300 group-hover:border-white/25">
                <div>
                  <p className="font-black text-dental-ink transition duration-300 group-hover:text-white">{name}</p>
                  <p className="mt-1 text-sm font-bold text-stone-500 transition duration-300 group-hover:text-white/80">{treatment}</p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-dental-gold/10 text-dental-gold transition duration-300 group-hover:bg-dental-gold group-hover:text-white">
                  <BadgeCheck className="h-5 w-5" />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 rounded-[1.5rem] border border-dental-honey/20 bg-white/80 p-5 text-center shadow-soft sm:rounded-[2rem] sm:p-6">
          <p className="text-lg font-black text-dental-ink">
            Trusted by families from Kuthukalvalasai, Tenkasi and nearby areas.
          </p>
          <p className="mt-2 text-sm font-semibold leading-6 text-stone-600">
            Every review reflects a calm, clean and patient-friendly dental visit experience.
          </p>
        </div>
      </div>
    </section>
  );
}

export default memo(Testimonials);
