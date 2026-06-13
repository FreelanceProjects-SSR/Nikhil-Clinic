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
        <div className="relative rounded-[1.5rem] border border-dental-honey/20 bg-gradient-to-br from-white via-dental-pearl to-dental-cream px-3 py-4 shadow-soft sm:rounded-[2rem] sm:px-6 sm:py-6 lg:px-8">
          <div className="absolute left-8 right-8 top-[4.45rem] hidden h-px bg-gradient-to-r from-transparent via-dental-honey/55 to-transparent md:block" />
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-5">
            {steps.map(([kicker, title, Icon], index) => (
              <div
                key={title}
                className="group relative rounded-2xl border border-dental-honey/20 bg-white/90 p-4 text-center shadow-[0_12px_30px_rgba(47,36,18,0.07)] transition duration-300 hover:-translate-y-1 hover:border-dental-gold/50 hover:shadow-glow sm:p-5"
              >
                <div className="relative z-10 mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-dental-gold text-white shadow-glow ring-8 ring-dental-cream transition duration-300 group-hover:bg-dental-ink">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="text-[0.7rem] font-black uppercase tracking-[0.18em] text-dental-gold">{kicker}</p>
                <h3 className="mt-2 text-sm font-black leading-snug text-dental-ink lg:text-base">{title}</h3>
                {index < steps.length - 1 && (
                  <span className="absolute -right-2 top-[4.45rem] z-20 hidden h-3 w-3 rounded-full border-2 border-white bg-dental-honey shadow-soft md:block" />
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
