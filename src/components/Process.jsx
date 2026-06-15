import { CalendarCheck, ClipboardList, HeartHandshake, SearchCheck, Smile } from "lucide-react";
import { memo } from "react";
import SectionHeader from "./SectionHeader.jsx";

const steps = [
  ["Step 1", "Book Appointment", CalendarCheck],
  ["Step 2", "Dental Checkup", SearchCheck],
  ["Step 3", "Treatment Plan", ClipboardList],
  ["Step 4", "Safe Treatment", HeartHandshake],
  ["Step 5", "Happy Smile", Smile]
];

function Process() {
  return (
    <section className="section-pad bg-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Treatment Process"
          title="A calm path from first call to happy smile"
          text="Patients know exactly what happens next, making dental visits feel simpler and more comfortable."
        />
        <div className="relative overflow-hidden rounded-[1.5rem] border border-dental-honey/25 bg-gradient-to-br from-white via-dental-pearl to-dental-cream px-3 py-4 shadow-soft sm:rounded-[2rem] sm:px-6 sm:py-6 lg:px-8">
          <div className="pointer-events-none absolute left-0 top-0 h-24 w-24 rounded-br-[4rem] bg-dental-gold/10" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-24 w-24 rounded-tl-[4rem] bg-dental-gold/10" />
          <div className="absolute left-8 right-8 top-[4.45rem] hidden h-px bg-gradient-to-r from-transparent via-dental-honey/60 to-transparent md:block" />
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-5">
            {steps.map(([kicker, title, Icon], index) => (
              <div
                key={title}
                className="water-fill-card group relative rounded-2xl border border-dental-honey/25 bg-white/95 p-4 text-center shadow-[0_12px_30px_rgba(47,36,18,0.07)] transition duration-300 hover:-translate-y-2 hover:border-dental-gold/70 hover:shadow-glow focus-within:-translate-y-2 focus-within:border-dental-gold/70 focus-within:shadow-glow sm:p-5"
              >
                <div className="relative z-10 mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-dental-gold text-white shadow-glow ring-8 ring-dental-cream transition duration-300 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:bg-transparent group-hover:text-white group-hover:shadow-none group-hover:ring-0">
                  <Icon className="h-6 w-6 shrink-0 transition duration-300 group-hover:h-8 group-hover:w-8" />
                </div>
                <p className="relative z-10 text-[0.7rem] font-black uppercase tracking-[0.18em] text-dental-gold transition duration-300 group-hover:text-white/85">{kicker}</p>
                <h3 className="relative z-10 mt-2 text-sm font-black leading-snug text-dental-ink transition duration-300 group-hover:text-white lg:text-base">{title}</h3>
                {index < steps.length - 1 && (
                  <span className="absolute -right-2 top-[4.45rem] z-20 hidden h-3 w-3 rounded-full border-2 border-white bg-dental-honey shadow-soft transition duration-300 group-hover:scale-150 group-hover:bg-dental-gold group-hover:shadow-glow md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Process);
