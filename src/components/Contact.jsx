import { Mail, MapPin, Phone, Send, Timer } from "lucide-react";
import { clinic, services } from "../data/siteData.js";
import SectionHeader from "./SectionHeader.jsx";

export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Appointment"
          title="Book a visit for complete dental care"
          text="Share your details and preferred treatment. The clinic team can contact you with appointment confirmation."
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_0.82fr]">
          <form className="rounded-[2rem] bg-gradient-to-br from-dental-cream to-white p-5 shadow-soft sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-stone-700">
                Name
                <input className="rounded-2xl border border-dental-honey/25 bg-white px-4 py-3 outline-none ring-dental-honey focus:ring-2" placeholder="Your name" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-stone-700">
                Mobile Number
                <input className="rounded-2xl border border-dental-honey/25 bg-white px-4 py-3 outline-none ring-dental-honey focus:ring-2" placeholder="+91" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-stone-700">
                Treatment Needed
                <select className="rounded-2xl border border-dental-honey/25 bg-white px-4 py-3 outline-none ring-dental-honey focus:ring-2">
                  {services.slice(0, 12).map(([title]) => (
                    <option key={title}>{title}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-bold text-stone-700">
                Preferred Date
                <input type="date" className="rounded-2xl border border-dental-honey/25 bg-white px-4 py-3 outline-none ring-dental-honey focus:ring-2" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-stone-700 sm:col-span-2">
                Message
                <textarea rows="5" className="rounded-2xl border border-dental-honey/25 bg-white px-4 py-3 outline-none ring-dental-honey focus:ring-2" placeholder="Tell us about tooth pain, checkup needs or preferred time." />
              </label>
            </div>
            <button type="button" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-dental-ink px-7 py-4 font-black text-white shadow-soft transition hover:bg-dental-gold sm:w-auto">
              Submit Appointment <Send className="h-5 w-5" />
            </button>
          </form>
          <aside className="grid gap-4">
            {[
              [MapPin, "Clinic Location", clinic.location],
              [Phone, "Phone", clinic.phone],
              [Mail, "Email", clinic.email],
              [Timer, "Working Hours", clinic.hours]
            ].map(([Icon, label, value]) => (
              <div key={label} className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-dental-honey/20">
                <Icon className="mb-4 h-7 w-7 text-dental-gold" />
                <p className="text-sm font-black uppercase tracking-widest text-stone-400">{label}</p>
                <p className="mt-2 text-lg font-black text-dental-ink">{value}</p>
              </div>
            ))}
          </aside>
        </div>
        <div className="mt-8 overflow-hidden rounded-[2rem] bg-dental-ink p-3 shadow-glow">
          <iframe
            title="SmileBloom Dental Clinic location in Kuthukalvalasai, Tenkasi"
            src="https://www.google.com/maps?q=Kuthukalvalasai%2C%20Tenkasi%2C%20Tamil%20Nadu&output=embed"
            className="h-72 w-full rounded-[1.4rem] border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
