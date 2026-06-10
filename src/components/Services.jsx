import { motion } from "framer-motion";
import { services } from "../data/siteData.js";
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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {services.map(([title, text, Icon], index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (index % 5) * 0.04 }}
              className="group rounded-3xl border border-dental-honey/20 bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-dental-cream to-white text-dental-gold transition group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-base font-black leading-snug text-dental-ink">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-stone-600">{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
