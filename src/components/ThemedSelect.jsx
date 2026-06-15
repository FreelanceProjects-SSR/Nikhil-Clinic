import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function ThemedSelect({ options, defaultValue, name }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultValue || options[0]);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!wrapperRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={`flex w-full items-center justify-between gap-3 rounded-2xl border bg-white px-4 py-3 text-left text-base font-semibold outline-none ring-dental-honey transition sm:text-sm ${
          open ? "border-dental-gold ring-2" : "border-dental-honey/30 hover:border-dental-gold"
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="truncate">{value}</span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-dental-gold transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          className="absolute left-0 right-0 top-[calc(100%+0.35rem)] z-40 max-h-64 overflow-y-auto rounded-2xl border border-dental-honey/30 bg-dental-pearl p-1.5 shadow-glow sm:max-h-72"
          role="listbox"
        >
          {options.map((option) => {
            const selected = option === value;

            return (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setValue(option);
                  setOpen(false);
                }}
                className={`w-full rounded-xl px-4 py-3 text-left text-sm font-bold transition duration-200 sm:py-2.5 ${
                  selected
                    ? "text-dental-gold hover:bg-dental-gold hover:text-white"
                    : "text-dental-ink hover:bg-dental-gold hover:text-white"
                }`}
                role="option"
                aria-selected={selected}
              >
                {option}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
