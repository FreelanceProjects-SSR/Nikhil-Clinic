import { Menu, X } from "lucide-react";
import { useState } from "react";
import { clinic } from "../data/siteData.js";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Gallery", "#gallery"],
  ["Facilities", "#facilities"],
  ["Contact", "#contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 lg:px-6">
      <nav className="container-page glass-panel rounded-2xl px-4 py-3 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <a href="#home" className="flex min-w-0 items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white shadow-glow ring-1 ring-dental-honey/25">
              <img
                src="/LOGO R .jpg.jpeg"
                alt={`${clinic.name} logo`}
                className="h-full w-full object-cover object-center"
              />
            </span>
            <span className="min-w-0">
              <span className="block text-base font-black leading-tight text-dental-ink sm:text-lg">
                {clinic.name}
              </span>
              <span className="block text-xs font-semibold text-dental-gold">{clinic.location}</span>
            </span>
          </a>
          <div className="hidden items-center gap-6 lg:flex">
            {links.map(([label, href]) => (
              <a key={label} href={href} className="text-sm font-bold text-stone-600 transition hover:text-dental-gold">
                {label}
              </a>
            ))}
          </div>
          <a href="#contact" className="hidden rounded-full bg-dental-ink px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-dental-gold sm:inline-flex">
            Book Appointment
          </a>
          <button
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-dental-ink shadow-soft lg:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open && (
          <div className="mt-4 grid gap-2 border-t border-dental-honey/20 pt-4 lg:hidden">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-bold text-stone-700 hover:bg-dental-cream"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
