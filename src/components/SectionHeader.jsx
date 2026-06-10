import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, text, centered = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className={centered ? "mx-auto mb-10 max-w-3xl text-center" : "mb-10 max-w-3xl"}
    >
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-dental-gold">{eyebrow}</p>
      <h2 className="text-3xl font-black leading-tight text-dental-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-base leading-8 text-stone-600 sm:text-lg">{text}</p>}
    </motion.div>
  );
}
