import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { memo, useCallback } from "react";
import { clinic, facilityDetails, specialistTreatments } from "../data/siteData.js";

const quickLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Treatments", "#services"],
  ["Facilities", "#facilities"],
  ["Reviews", "#reviews"],
  ["Careers", "#careers"],
  ["Contact", "#contact"]
];

function Footer() {
  const scrollToPageTop = useCallback(() => {
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "auto" });
    }, 0);
  }, []);

  return (
    <footer className="bg-gradient-to-br from-dental-ink via-[#3a2b12] to-dental-ink px-4 pb-8 pt-12 text-white sm:px-6 sm:pt-16 lg:px-8">
      <div className="container-page">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.65fr_0.95fr_1.05fr_0.85fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white shadow-glow ring-1 ring-dental-honey/30">
                <img
                  src="/optimized/logo-r-96w.webp"
                  srcSet="/optimized/logo-r-96w.webp 96w, /optimized/logo-r-192w.webp 192w"
                  sizes="64px"
                  alt={`${clinic.name} logo`}
                  loading="lazy"
                  width="64"
                  height="64"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </span>
              <div className="min-w-0">
                <p className="whitespace-nowrap text-base font-black leading-tight sm:text-lg">{clinic.name}</p>
                <p className="mt-1 text-[0.68rem] font-black uppercase tracking-[0.14em] text-dental-honey sm:text-[0.72rem] sm:tracking-[0.18em]">{clinic.location}</p>
              </div>
            </div>
            <p className="max-w-sm text-sm font-semibold leading-7 text-amber-50/90">
              Complete dental care, modern facilities and friendly treatment for families in Kuthukalvalasai, Tenkasi.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#home"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-amber-50 transition hover:-translate-y-0.5 hover:bg-dental-gold"
                  aria-label="Social link"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-base font-black text-white">Quick Links</h3>
            <div className="grid gap-3">
              {quickLinks.map(([label, href]) => (
                <a key={label} href={href} className="rounded-lg px-2 py-1.5 text-sm font-bold text-amber-50/85 transition hover:bg-white/10 hover:text-dental-honey">
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-base font-black text-white">Specialist</h3>
            <div className="grid gap-3">
              {specialistTreatments.map(({ title, slug }) => (
                <a key={title} href={`#treatment/${slug}`} className="rounded-lg px-2 py-1.5 text-sm font-bold leading-5 text-amber-50/85 transition hover:bg-white/10 hover:text-dental-honey">
                  {title}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-base font-black text-white">Facilities</h3>
            <div className="grid gap-3">
              {facilityDetails.map(({ title, slug }) => (
                <a key={title} href={`#facility/${slug}`} className="rounded-lg px-2 py-1.5 text-sm font-bold leading-5 text-amber-50/85 transition hover:bg-white/10 hover:text-dental-honey">
                  {title}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-base font-black text-white">Contact</h3>
            <div className="grid gap-4">
              {[
                [MapPin, clinic.location],
                [Phone, clinic.phone],
                [Mail, clinic.email]
              ].map(([Icon, value]) => (
                <div key={value} className="flex gap-3 text-sm font-bold leading-6 text-amber-50/90">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-dental-gold/20 text-dental-honey ring-1 ring-dental-honey/20">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="pt-1">{value}</span>
                </div>
              ))}
            </div>
            <a
              href="#contact"
              className="mt-6 inline-flex rounded-full bg-dental-gold px-5 py-3 text-sm font-black text-white shadow-soft transition hover:bg-dental-ink active:bg-dental-ink"
            >
              Book Appointment
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start gap-2 border-t border-white/10 pb-16 pt-6 text-left text-[11px] font-semibold leading-4 text-amber-50/80 sm:pb-0 sm:text-sm sm:leading-5 lg:items-center lg:text-center">
          <p>
            Copyright {"\u00A9"} {new Date().getFullYear()} {clinic.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <a href="#privacy-policy" onClick={scrollToPageTop} className="hover:text-dental-honey">Privacy Policy</a>
            <span aria-hidden="true">|</span>
            <a href="#terms-of-use" onClick={scrollToPageTop} className="hover:text-dental-honey">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
