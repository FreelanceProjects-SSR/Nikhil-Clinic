import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { serviceDetails } from "../data/siteData.js";
import SectionHeader from "./SectionHeader.jsx";

export default function Services() {
  return (
    <section id="services" className="section-pad bg-gradient-to-b from-dental-cream to-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Treatments"
          title="Complete dental solutions for every teeth-related problem"
          text="From regular checkups to smile makeovers, every service is presented with calm guidance and modern treatment support."
        />
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
          {serviceDetails.map(({ title, summary, slug, icon: Icon }, index) => (
            <motion.a
              key={title}
              href={`#service/${slug}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (index % 5) * 0.04 }}
              className="water-fill-card group rounded-2xl border-2 border-dental-honey/35 bg-white/85 p-4 pb-10 shadow-soft transition duration-300 hover:-translate-y-2 hover:border-dental-gold hover:shadow-glow sm:p-5 sm:pb-10"
            >
              <div className="relative z-10 mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-dental-gold/10 text-dental-gold transition duration-300 group-hover:bg-white/20 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="relative z-10 text-base font-black leading-snug text-dental-ink transition duration-300 group-hover:text-white">{title}</h3>
              <p className="relative z-10 mt-2 text-sm leading-6 text-stone-600 transition duration-300 group-hover:text-white/90 sm:mt-3">{summary}</p>
              <span className="absolute bottom-4 right-4 z-10 grid h-7 w-7 place-items-center rounded-full bg-dental-gold/10 text-dental-gold transition duration-300 group-hover:translate-x-0.5 group-hover:bg-white/20 group-hover:text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
