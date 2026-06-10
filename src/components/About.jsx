import { motion } from "framer-motion";
import { images } from "../data/siteData.js";
import SectionHeader from "./SectionHeader.jsx";

export default function About() {
  return (
    <section id="about" className="section-pad bg-white">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="grid grid-cols-2 gap-4">
          {[images.clinic, images.chair, images.dentist].map((image, index) => (
            <motion.img
              key={image}
              src={image}
              alt="Modern dental clinic"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`h-full min-h-48 rounded-3xl object-cover shadow-soft ${index === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"}`}
            />
          ))}
        </div>
        <div>
          <SectionHeader
            centered={false}
            eyebrow="About Clinic"
            title="Modern dental care built for families in Tenkasi"
            text="Our newly built dental clinic in Kuthukalvalasai, Tenkasi provides complete dental care for all teeth and gum related problems. From regular checkups to advanced treatments, we offer safe, clean, modern and patient-friendly dental services for children, adults and senior citizens."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {["Clean rooms", "Expert care", "Family visits"].map((item) => (
              <div key={item} className="rounded-3xl bg-dental-cream p-5 shadow-soft">
                <p className="text-3xl font-black text-dental-gold">0{item.length % 4 + 1}</p>
                <p className="mt-2 font-extrabold text-dental-ink">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
