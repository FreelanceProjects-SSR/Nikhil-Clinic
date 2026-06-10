import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, HeartPulse, ShieldCheck, SmilePlus } from "lucide-react";
import { images } from "../data/siteData.js";

const badges = [
  ["Advanced Facilities", BadgeCheck],
  ["Painless Treatment", HeartPulse],
  ["Family Dental Care", ShieldCheck],
  ["Smile Makeover", SmilePlus]
];

export default function Hero() {
  return (
    <section id="home" className="section-pad min-h-screen bg-gradient-to-br from-white via-dental-pearl to-dental-cream pt-32">
      <div className="container-page grid min-h-[calc(100vh-8rem)] items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] 2xl:grid-cols-[0.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-dental-gold shadow-soft ring-1 ring-dental-honey/20">
            Newly built dental clinic in Kuthukalvalasai
          </p>
          <h1 className="max-w-5xl text-4xl font-black leading-[1.05] text-dental-ink sm:text-5xl lg:text-7xl 2xl:text-8xl">
            Complete Dental Care for Your <span className="gradient-text">Beautiful Smile</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600 2xl:text-xl 2xl:leading-9">
            Advanced dental treatments and modern facilities now available in Kuthukalvalasai, Tenkasi.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-dental-gold to-dental-honey px-7 py-4 font-black text-white shadow-glow transition hover:-translate-y-1">
              Book Appointment <ArrowRight className="h-5 w-5" />
            </a>
            <a href="#services" className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 font-black text-dental-ink shadow-soft transition hover:-translate-y-1">
              View Treatments
            </a>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {badges.map(([label, Icon]) => (
              <div key={label} className="rounded-2xl bg-white/85 p-4 text-center shadow-soft">
                <Icon className="mx-auto mb-2 h-6 w-6 text-dental-gold" />
                <p className="text-xs font-extrabold text-stone-700">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1, duration: 0.7 }} className="relative flex justify-center">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-dental-honey/35 via-white to-dental-cream blur-2xl" />
          <div className="relative w-full rounded-[2rem] bg-white/90 p-3 shadow-glow backdrop-blur">
            <img
              src={images.hero}
              onError={(event) => {
                event.currentTarget.src = images.heroFallback;
              }}
              alt="Smiling family with mother, father, son and daughter"
              width="1536"
              height="1024"
              className="mx-auto aspect-[3/2] w-full rounded-[1.5rem] object-cover object-center shadow-soft"
            />
            <div className="mt-4 rounded-3xl bg-white p-4 text-center shadow-soft">
              <p className="text-sm font-black text-dental-ink">All teeth and gum care under one roof</p>
              <p className="mt-1 text-xs font-semibold text-stone-500">Clean, modern and patient-friendly treatments.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
