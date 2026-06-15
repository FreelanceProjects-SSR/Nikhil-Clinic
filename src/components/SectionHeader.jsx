export default function SectionHeader({ eyebrow, title, text, centered = true }) {
  return (
    <div className={centered ? "mx-auto mb-7 max-w-3xl text-center sm:mb-10" : "mb-7 max-w-3xl sm:mb-10"}>
      <p className="mb-2 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-dental-gold sm:mb-3 sm:text-sm sm:tracking-[0.22em]">{eyebrow}</p>
      <h2 className="text-[1.75rem] font-black leading-tight text-dental-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-3 text-[0.95rem] font-medium leading-7 text-stone-600 sm:mt-4 sm:text-lg sm:leading-8">{text}</p>}
    </div>
  );
}
