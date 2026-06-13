import { ClipboardList, Clock, MapPin, Phone, Send, Smile, Star } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { clinic, services } from "../data/siteData.js";
import useMobileSafeInView from "../hooks/useMobileSafeInView.js";
import SectionHeader from "./SectionHeader.jsx";
import ThemedDatePicker from "./ThemedDatePicker.jsx";
import ThemedSelect from "./ThemedSelect.jsx";

const appointmentHighlights = [
  { icon: Star, value: 4.9, label: "Average Rating", note: "Friendly care from local families", decimals: 1 },
  { icon: Smile, value: 1000, label: "Family Visits", note: "Checkups, kids care and pain relief", suffix: "+" },
  { icon: MapPin, value: 1, label: "Clinic in Tenkasi", note: "Easy access in Kuthukalvalasai" },
  { icon: Clock, value: 2, label: "Confirmation Time", note: "Our team calls you back", suffix: " hrs" }
];

const nextSteps = [
  "You submit this appointment form",
  "Our clinic team calls you within 2 hours",
  "You receive your preferred time confirmation",
  "Walk in at your scheduled time with less waiting"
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

  const displayValue = decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString("en-IN");

  return <span ref={ref} className="inline-block tabular-nums">{displayValue}{suffix}</span>;
}

function Contact() {
  const [message, setMessage] = useState("");

  return (
    <section id="contact" className="bg-gradient-to-b from-white via-dental-pearl to-dental-cream px-4 pb-14 pt-0 sm:px-6 sm:pb-16 lg:pb-24">
      <div className="container-page">
        <div className="mx-auto max-w-3xl">
          <SectionHeader
            eyebrow="Appointment"
            title="Book your dental appointment"
            text="Fill in the form and our clinic team will confirm your appointment within 2 hours. Walk-ins are also welcome for urgent tooth pain and checkups."
          />
        </div>

        <div className="mx-auto grid max-w-7xl items-start gap-6 xl:grid-cols-[minmax(0,1fr)_24rem] xl:gap-8">
          <form className="overflow-hidden rounded-[1.35rem] border border-dental-honey/20 bg-white shadow-soft sm:rounded-[1.75rem]">
            <div className="border-b border-dental-honey/15 bg-dental-cream px-5 py-5 sm:px-8">
              <p className="text-lg font-black text-dental-gold">Appointment Details</p>
              <p className="mt-1 text-sm font-semibold text-stone-500">Fields marked * are required.</p>
            </div>

            <div className="grid gap-x-5 gap-y-4 p-4 sm:grid-cols-2 sm:gap-y-5 sm:p-8">
              <label className="grid gap-2 text-sm font-bold text-dental-ink">
                <span>Full name <span className="text-dental-gold">*</span></span>
                <input className="rounded-2xl border border-dental-honey/30 bg-white px-4 py-3 font-semibold outline-none ring-dental-honey transition placeholder:text-stone-400 focus:border-dental-gold focus:ring-2" placeholder="Your full name" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-dental-ink">
                <span>Mobile number <span className="text-dental-gold">*</span></span>
                <input className="rounded-2xl border border-dental-honey/30 bg-white px-4 py-3 font-semibold outline-none ring-dental-honey transition placeholder:text-stone-400 focus:border-dental-gold focus:ring-2" placeholder="10-digit mobile number" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-dental-ink sm:col-span-2">
                Email address
                <input className="rounded-2xl border border-dental-honey/30 bg-white px-4 py-3 font-semibold outline-none ring-dental-honey transition placeholder:text-stone-400 focus:border-dental-gold focus:ring-2" placeholder="your@email.com" />
              </label>
              <div className="grid gap-2 text-sm font-bold text-dental-ink sm:col-span-2">
                <span>Treatment needed</span>
                <ThemedSelect
                  name="treatment"
                  options={["Not sure / General check-up", ...services.slice(0, 12).map(([title]) => title)]}
                />
              </div>
              <div className="grid gap-2 text-sm font-bold text-dental-ink">
                <span>Preferred date</span>
                <ThemedDatePicker name="preferredDate" />
              </div>
              <div className="grid gap-2 text-sm font-bold text-dental-ink">
                <span>Preferred time</span>
                <ThemedSelect name="preferredTime" options={["Any time", "Morning", "Afternoon", "Evening"]} />
              </div>
              <label className="grid gap-2 text-sm font-bold text-dental-ink sm:col-span-2">
                Your concern
                <textarea
                  rows="4"
                  maxLength="500"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="rounded-2xl border border-dental-honey/30 bg-white px-4 py-3 font-semibold outline-none ring-dental-honey transition placeholder:text-stone-400 focus:border-dental-gold focus:ring-2"
                  placeholder="Briefly describe your concern - e.g. tooth pain, broken filling"
                />
                <span className="text-right text-xs font-semibold text-stone-400">{message.length}/500</span>
              </label>

              <label className="flex items-start gap-3 text-sm font-semibold leading-6 text-stone-700 sm:col-span-2">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-dental-honey accent-dental-gold text-dental-gold focus:ring-dental-honey" />
                <span>
                  I consent to being contacted by {clinic.name} regarding my appointment.
                </span>
              </label>

              <button type="button" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-dental-gold px-7 py-4 font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-dental-ink sm:col-span-2">
                Book My Appointment <Send className="h-5 w-5" />
              </button>
              <p className="text-center text-xs font-semibold text-stone-400 sm:col-span-2">
                Required details help us confirm your visit quickly.
              </p>
            </div>
          </form>

          <aside className="grid content-start gap-5 xl:sticky xl:top-28">
            <div className="rounded-[1.35rem] border border-dental-honey/20 bg-white p-5 shadow-soft sm:rounded-[1.75rem] sm:p-6">
              <p className="text-lg font-black text-dental-ink">Why Patients Choose Us</p>
              <div className="mt-5 grid gap-5">
                {appointmentHighlights.map(({ icon: Icon, value, label, note, suffix, decimals }) => (
                  <div key={label} className="flex items-start gap-3 sm:items-center sm:gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-dental-gold text-white shadow-soft">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xl font-black leading-none text-dental-ink">
                        <CountUpNumber value={value} suffix={suffix} decimals={decimals} />
                      </p>
                      <p className="mt-1 font-bold leading-tight text-stone-600">{label}</p>
                      <p className="text-sm font-semibold leading-tight text-stone-400">{note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.35rem] bg-dental-ink p-5 text-white shadow-glow sm:rounded-[1.75rem] sm:p-6">
              <p className="flex items-center gap-2 text-lg font-black">
                <ClipboardList className="h-5 w-5 text-dental-honey" />
                What Happens Next?
              </p>
              <div className="mt-5 grid gap-4">
                {nextSteps.map((step, index) => (
                  <div key={step} className="flex items-start gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-dental-honey text-sm font-black text-dental-ink">
                      {index + 1}
                    </span>
                    <p className="font-bold leading-6 text-white/86">{step}</p>
                  </div>
                ))}
              </div>
            </div>

          </aside>
        </div>

        <div className="mx-auto mt-8 max-w-7xl overflow-hidden rounded-[1.25rem] bg-dental-ink p-1.5 shadow-glow sm:mt-10 sm:rounded-[1.5rem]">
          <iframe
            title={`${clinic.name} location in Kuthukalvalasai, Tenkasi`}
            src="https://www.google.com/maps?q=Kuthukalvalasai%2C%20Tenkasi%2C%20Tamil%20Nadu&output=embed"
            className="h-64 w-full rounded-[1rem] border-0 sm:h-96 sm:rounded-[1.2rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

export default memo(Contact);
