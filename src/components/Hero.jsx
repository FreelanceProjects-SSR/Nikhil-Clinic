import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { images, specialistTreatments } from "../data/siteData.js";

function HeroImage() {
  return (
    <>
      <div className="absolute -inset-2 rounded-[1.5rem] bg-gradient-to-br from-dental-honey/30 via-white to-dental-cream blur-xl sm:-inset-4 sm:rounded-[2rem] sm:blur-2xl" />
      <div className="relative w-full rounded-[1.5rem] bg-white/90 p-2.5 shadow-glow backdrop-blur sm:rounded-[2rem] sm:p-3">
        <img
          src={images.hero}
          onError={(event) => {
            event.currentTarget.src = images.heroFallback;
          }}
          alt="Smiling family with mother, father, son and daughter"
          width="1536"
          height="1024"
          fetchPriority="high"
          decoding="async"
          className="mx-auto aspect-[4/3] w-full rounded-[1.15rem] object-cover object-center shadow-soft sm:aspect-[3/2] sm:rounded-[1.5rem]"
        />
        <div className="mt-3 rounded-2xl bg-white p-3 text-center shadow-soft sm:mt-4 sm:rounded-3xl sm:p-4">
          <p className="text-sm font-black text-dental-ink">All teeth and gum care under one roof</p>
          <p className="mt-1 text-xs font-semibold text-stone-500">Clean, modern and patient-friendly treatments.</p>
        </div>
      </div>
    </>
  );
}

export default function Hero() {
  return (
    <section id="home" className="home-hero section-pad bg-gradient-to-br from-white via-dental-pearl to-dental-cream lg:min-h-screen">
      <div className="container-page grid items-center gap-7 lg:min-h-[calc(100vh-8rem)] lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 2xl:grid-cols-[0.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="pt-2 sm:pt-0">
          <h1 className="max-w-5xl text-[2.05rem] font-black leading-[1.16] text-dental-ink sm:text-5xl sm:leading-[1.14] lg:text-7xl lg:leading-[1.05] 2xl:text-8xl">
            <span className="block lg:inline">Complete Dental</span>{" "}
            <span className="block lg:inline">Care for Your</span>{" "}
            <span className="gradient-text block lg:inline">Beautiful Smile</span>
          </h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="relative mt-6 flex justify-center lg:hidden"
          >
            <HeroImage />
          </motion.div>
          <div className="mt-6 grid gap-3 sm:mt-8 sm:flex sm:flex-row">
            <a href="#contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-dental-gold px-6 py-3 text-sm font-black text-white shadow-glow transition hover:-translate-y-1 hover:bg-dental-ink sm:min-h-14 sm:px-7 sm:py-4 sm:text-base">
              Book Appointment <ArrowRight className="h-5 w-5" />
            </a>
            <a href="#services" className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-dental-honey/35 bg-white px-6 py-3 text-sm font-black text-dental-ink shadow-soft transition duration-300 hover:-translate-y-1 hover:border-dental-gold hover:bg-gradient-to-r hover:from-dental-gold hover:to-dental-honey hover:text-white hover:shadow-glow sm:min-h-14 sm:px-7 sm:py-4 sm:text-base">
              View Treatments
            </a>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
            {specialistTreatments.map(({ shortTitle, slug, icon: Icon }) => (
              <a
                key={slug}
                href={`#treatment/${slug}`}
                className="water-fill-card group rounded-2xl border-2 border-dental-honey/35 bg-white/85 p-3 pb-8 text-center shadow-soft transition duration-300 hover:-translate-y-2 hover:border-dental-gold hover:shadow-glow sm:p-4 sm:pb-8"
              >
                <Icon className="relative z-10 mx-auto mb-2 h-5 w-5 text-dental-gold transition duration-300 group-hover:text-white sm:h-6 sm:w-6" />
                <p className="relative z-10 text-[0.65rem] font-extrabold leading-snug text-stone-700 transition duration-300 group-hover:text-white sm:text-xs">
                  {shortTitle}
                </p>
                <span className="absolute bottom-3 right-3 z-10 grid h-6 w-6 place-items-center rounded-full bg-dental-gold/10 text-dental-gold transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white/20 group-hover:text-white">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1, duration: 0.7 }} className="relative hidden justify-center lg:flex">
          <HeroImage />
        </motion.div>
      </div>
    </section>
  );
}
