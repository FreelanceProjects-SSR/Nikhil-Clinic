import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { clinic, facilityDetails, serviceDetails } from "../data/siteData.js";

const links = [
  ["Doctor", "#doctor/juliet"],
  ["Reviews", "#reviews"],
  ["Careers", "#careers"],
  ["Contact", "#contact"]
];

function Navbar() {
  const navRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const [facilitiesOpen, setFacilitiesOpen] = useState(false);
  const featuredTreatments = serviceDetails;
  const featuredFacilities = facilityDetails;

  const closeMenus = useCallback(() => {
    setOpen(false);
    setTreatmentsOpen(false);
    setFacilitiesOpen(false);
  }, []);

  useEffect(() => {
    if (!open && !treatmentsOpen && !facilitiesOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!navRef.current?.contains(event.target)) {
        closeMenus();
      }
    };

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [closeMenus, open, treatmentsOpen, facilitiesOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 pt-2 sm:px-4 sm:pt-3 lg:px-6">
      <nav ref={navRef} className="container-page glass-panel relative rounded-[1.15rem] px-3 py-2.5 sm:rounded-2xl sm:px-5 sm:py-3">
        <div className="flex items-center justify-between gap-3">
          <a href="#home" onClick={closeMenus} className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3 lg:flex-none">
            <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-white shadow-glow ring-1 ring-dental-honey/25 sm:h-12 sm:w-12 sm:rounded-2xl">
              <img
                src="/optimized/logo-r-96w.webp"
                srcSet="/optimized/logo-r-96w.webp 96w, /optimized/logo-r-192w.webp 192w"
                sizes="48px"
                alt={`${clinic.name} logo`}
                width="48"
                height="48"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[0.92rem] font-black leading-tight text-dental-ink sm:text-lg">
                {clinic.name}
              </span>
              <span className="block truncate text-[0.68rem] font-semibold text-dental-gold sm:text-xs">{clinic.location}</span>
            </span>
          </a>
          <div className="hidden items-center gap-5 xl:gap-6 lg:flex">
            <a href="#home" onClick={closeMenus} className="text-sm font-bold text-stone-600 transition hover:text-dental-gold">
              Home
            </a>
            <a href="#about" onClick={closeMenus} className="text-sm font-bold text-stone-600 transition hover:text-dental-gold">
              About
            </a>
            <div onMouseEnter={() => {
              setTreatmentsOpen(true);
              setFacilitiesOpen(false);
            }}>
              <button
                type="button"
                onClick={() => {
                  setTreatmentsOpen((value) => !value);
                  setFacilitiesOpen(false);
                }}
                className="inline-flex items-center gap-1 text-sm font-bold text-stone-600 transition hover:text-dental-gold"
                aria-expanded={treatmentsOpen}
              >
                Treatments
                <ChevronDown className={`h-4 w-4 transition ${treatmentsOpen ? "rotate-180" : ""}`} />
              </button>
            </div>
            <div onMouseEnter={() => {
              setFacilitiesOpen(true);
              setTreatmentsOpen(false);
            }}>
              <button
                type="button"
                onClick={() => {
                  setFacilitiesOpen((value) => !value);
                  setTreatmentsOpen(false);
                }}
                className="inline-flex items-center gap-1 text-sm font-bold text-stone-600 transition hover:text-dental-gold"
                aria-expanded={facilitiesOpen}
              >
                Facilities
                <ChevronDown className={`h-4 w-4 transition ${facilitiesOpen ? "rotate-180" : ""}`} />
              </button>
            </div>
            {links.map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenus} className="text-sm font-bold text-stone-600 transition hover:text-dental-gold">
                {label}
              </a>
            ))}
          </div>
          <a href="#contact" onClick={closeMenus} className="hidden rounded-full bg-dental-gold px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-dental-ink sm:inline-flex">
            Book Appointment
          </a>
          <button
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-dental-ink shadow-soft lg:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {treatmentsOpen && (
          <div
            onMouseEnter={() => setTreatmentsOpen(true)}
            onMouseLeave={() => setTreatmentsOpen(false)}
            className="absolute left-1/2 top-[calc(100%+0.75rem)] hidden w-[min(48rem,calc(100vw-3rem))] -translate-x-1/2 overflow-hidden rounded-2xl border border-dental-honey/25 bg-white shadow-glow lg:block"
          >
            <div className="flex items-center justify-between border-b border-dental-honey/15 bg-dental-cream/60 px-5 py-3">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-stone-500">All Treatments</p>
              <a href="#services" onClick={closeMenus} className="inline-flex items-center gap-1 text-sm font-black text-dental-gold hover:text-dental-ink">
                View all
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="max-h-[26rem] overflow-y-auto overscroll-contain p-4 pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="grid gap-2 sm:grid-cols-2">
                {featuredTreatments.map(({ title, summary, slug }) => (
                  <a
                    key={title}
                    href={`#service/${slug}`}
                    onClick={closeMenus}
                    className="group rounded-xl px-4 py-3 transition hover:bg-dental-gold hover:text-white hover:shadow-soft"
                  >
                    <span className="block text-sm font-black text-dental-ink group-hover:text-white">{title}</span>
                    <span className="mt-1 block truncate text-xs font-semibold leading-5 text-stone-500 group-hover:text-white/85">{summary}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
        {facilitiesOpen && (
          <div
            onMouseEnter={() => setFacilitiesOpen(true)}
            onMouseLeave={() => setFacilitiesOpen(false)}
            className="absolute left-1/2 top-[calc(100%+0.75rem)] hidden w-[min(42rem,calc(100vw-3rem))] -translate-x-1/2 overflow-hidden rounded-2xl border border-dental-honey/25 bg-white shadow-glow lg:block"
          >
            <div className="flex items-center justify-between border-b border-dental-honey/15 bg-dental-cream/60 px-5 py-3">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-stone-500">All Facilities</p>
              <a href="#facilities" onClick={closeMenus} className="inline-flex items-center gap-1 text-sm font-black text-dental-gold hover:text-dental-ink">
                View all
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="max-h-[22rem] overflow-y-auto overscroll-contain p-4 pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="grid gap-2 sm:grid-cols-2">
                {featuredFacilities.map(({ title, summary, slug }) => (
                  <a
                    key={title}
                    href={`#facility/${slug}`}
                    onClick={closeMenus}
                    className="group rounded-xl px-4 py-3 transition hover:bg-dental-gold hover:text-white hover:shadow-soft"
                  >
                    <span className="block text-sm font-black text-dental-ink group-hover:text-white">{title}</span>
                    <span className="mt-1 block truncate text-xs font-semibold leading-5 text-stone-500 group-hover:text-white/85">{summary}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
        {open && (
          <div className="mt-3 grid max-h-[calc(100dvh-5.4rem)] gap-1.5 overflow-y-auto overscroll-contain border-t border-dental-honey/20 pb-2 pt-3 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
            <a
              href="#home"
              onClick={closeMenus}
              className="rounded-xl px-3 py-2.5 text-sm font-bold text-stone-700 hover:bg-dental-cream"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={closeMenus}
              className="rounded-xl px-3 py-2.5 text-sm font-bold text-stone-700 hover:bg-dental-cream"
            >
              About
            </a>
            <button
              type="button"
              onClick={() => {
                setTreatmentsOpen((value) => !value);
                setFacilitiesOpen(false);
              }}
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-bold text-stone-700 hover:bg-dental-cream"
              aria-expanded={treatmentsOpen}
            >
              Treatments
              <ChevronDown className={`h-4 w-4 transition ${treatmentsOpen ? "rotate-180" : ""}`} />
            </button>
            {treatmentsOpen && (
              <div className="grid max-h-64 gap-1 overflow-y-auto overscroll-contain rounded-2xl bg-dental-cream/70 p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <a
                  href="#services"
                  onClick={closeMenus}
                  className="inline-flex items-center justify-between rounded-xl px-3 py-2 text-sm font-black text-dental-gold hover:bg-white"
                >
                  View all treatments
                  <ArrowRight className="h-4 w-4" />
                </a>
                {featuredTreatments.map(({ title, slug }) => (
                  <a
                    key={title}
                    href={`#service/${slug}`}
                    onClick={closeMenus}
                    className="rounded-xl px-3 py-2 text-sm font-bold text-stone-700 hover:bg-dental-gold hover:text-white hover:shadow-soft"
                  >
                    {title}
                  </a>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setFacilitiesOpen((value) => !value);
                setTreatmentsOpen(false);
              }}
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-bold text-stone-700 hover:bg-dental-cream"
              aria-expanded={facilitiesOpen}
            >
              Facilities
              <ChevronDown className={`h-4 w-4 transition ${facilitiesOpen ? "rotate-180" : ""}`} />
            </button>
            {facilitiesOpen && (
              <div className="grid max-h-64 gap-1 overflow-y-auto overscroll-contain rounded-2xl bg-dental-cream/70 p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <a
                  href="#facilities"
                  onClick={closeMenus}
                  className="inline-flex items-center justify-between rounded-xl px-3 py-2 text-sm font-black text-dental-gold hover:bg-white"
                >
                  View all facilities
                  <ArrowRight className="h-4 w-4" />
                </a>
                {featuredFacilities.map(({ title, slug }) => (
                  <a
                    key={title}
                    href={`#facility/${slug}`}
                    onClick={closeMenus}
                    className="rounded-xl px-3 py-2 text-sm font-bold text-stone-700 hover:bg-dental-gold hover:text-white hover:shadow-soft"
                  >
                    {title}
                  </a>
                ))}
              </div>
            )}
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={closeMenus}
                className="rounded-xl px-3 py-2.5 text-sm font-bold text-stone-700 hover:bg-dental-cream"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenus}
              className="mt-1 inline-flex min-h-11 items-center justify-center rounded-xl bg-dental-gold px-4 py-2.5 text-sm font-black text-white shadow-soft"
            >
              Book Appointment
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

export default memo(Navbar);
