import { CalendarCheck, ClipboardList, HeartHandshake, SearchCheck, Smile } from "lucide-react";
import SectionHeader from "./SectionHeader.jsx";

const steps = [
  ["Step 1", "Book Appointment", CalendarCheck],
  ["Step 2", "Dental Checkup", SearchCheck],
  ["Step 3", "Treatment Plan", ClipboardList],
  ["Step 4", "Safe Treatment", HeartHandshake],
  ["Step 5", "Happy Smile", Smile]
];

export default function Process() {
  return (
    <section className="section-pad bg-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Treatment Process"
          title="A calm path from first call to happy smile"
          text="Patients know exactly what happens next, making dental visits feel simpler and more comfortable."
        />
        <div className="grid gap-4 md:grid-cols-5">
          {steps.map(([kicker, title, Icon], index) => (
            <div key={title} className="relative rounded-3xl bg-gradient-to-br from-white to-dental-cream p-6 text-center shadow-soft">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-dental-gold text-white shadow-glow">
                <Icon className="h-7 w-7" />
              </div>
              <p className="text-xs font-black uppercase tracking-widest text-dental-gold">{kicker}</p>
              <h3 className="mt-2 font-black text-dental-ink">{title}</h3>
              {index < steps.length - 1 && <span className="absolute -right-2 top-1/2 hidden h-1 w-4 bg-dental-honey/35 md:block" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
