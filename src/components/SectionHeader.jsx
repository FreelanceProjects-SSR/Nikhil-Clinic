import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, text, centered = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className={centered ? "mx-auto mb-8 max-w-3xl text-center sm:mb-10" : "mb-8 max-w-3xl sm:mb-10"}
    >
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-dental-gold sm:mb-3 sm:text-sm sm:tracking-[0.22em]">{eyebrow}</p>
      <h2 className="text-2xl font-black leading-tight text-dental-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-3 text-sm font-medium leading-7 text-stone-600 sm:mt-4 sm:text-lg sm:leading-8">{text}</p>}
    </motion.div>
  );
}
