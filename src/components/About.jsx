import { motion } from "framer-motion";
import { ChevronsLeftRight } from "lucide-react";
import { useState } from "react";
import { images } from "../data/siteData.js";
import SectionHeader from "./SectionHeader.jsx";

export default function About() {
  const [slider, setSlider] = useState(50);

  return (
    <section id="about" className="section-pad bg-white">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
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

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto mt-12 max-w-4xl"
        >
          <div className="mb-6 text-center">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-dental-gold">Smile Makeover</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-dental-ink sm:text-4xl">
              Teeth Whitening Results
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base font-semibold leading-7 text-stone-600">
              Drag the slider to compare untreated teeth with professionally whitened teeth.
            </p>
          </div>

          <div className="rounded-[2rem] border border-dental-honey/20 bg-gradient-to-br from-white via-dental-pearl to-dental-cream p-2 shadow-glow sm:p-3">
            <div className="relative aspect-[4/3] min-h-60 overflow-hidden rounded-3xl bg-white shadow-soft sm:aspect-[16/8] sm:min-h-72 lg:aspect-[16/6.5] lg:min-h-0">
              <img
                src="/teeth1.png"
                alt="Untreated yellow-stained teeth before whitening"
                className="absolute inset-0 h-full w-full rounded-3xl object-cover object-center"
              />
              <img
                src="/teeth2.png"
                alt="Professionally whitened teeth after treatment"
                className="absolute inset-0 h-full w-full rounded-3xl object-cover object-center transition-[clip-path] duration-150 ease-out"
                style={{ clipPath: `inset(0 0 0 ${slider}%)` }}
              />

              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-between p-3 sm:p-5">
                <span className="rounded-full bg-dental-ink/80 px-4 py-2 text-[0.65rem] font-black uppercase tracking-[0.22em] text-white shadow-soft sm:text-xs">
                  BEFORE
                </span>
                <span className="rounded-full bg-dental-gold px-4 py-2 text-[0.65rem] font-black uppercase tracking-[0.22em] text-white shadow-soft sm:text-xs">
                  AFTER
                </span>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-between bg-gradient-to-t from-dental-ink/70 to-transparent p-3 pt-12 sm:p-5 sm:pt-16">
                <span className="rounded-full bg-white/95 px-3 py-2 text-xs font-black text-dental-ink shadow-soft sm:text-sm">
                  {slider}% Untreated
                </span>
                <span className="rounded-full bg-white/95 px-3 py-2 text-xs font-black text-dental-gold shadow-soft sm:text-sm">
                  {100 - slider}% Whitening
                </span>
              </div>

              <div
                className="pointer-events-none absolute inset-y-0 z-30 w-1 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(47,36,18,0.15),0_0_28px_rgba(255,255,255,0.95)] transition-[left] duration-150 ease-out"
                style={{ left: `${slider}%` }}
              >
                <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-dental-gold text-white shadow-glow transition duration-200 ease-out hover:scale-110 active:scale-95 sm:h-16 sm:w-16">
                  <ChevronsLeftRight className="h-6 w-6 sm:h-7 sm:w-7" />
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={slider}
                onChange={(event) => setSlider(Number(event.target.value))}
                className="absolute inset-0 z-40 h-full w-full cursor-ew-resize opacity-0"
                aria-label="Drag to compare untreated teeth with professionally whitened teeth"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
