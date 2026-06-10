import { Facebook, Instagram, Linkedin, MapPin, Phone, Sparkles } from "lucide-react";
import { clinic, services } from "../data/siteData.js";

const quickLinks = ["Home", "About", "Services", "Gallery", "Facilities", "Contact"];

export default function Footer() {
  return (
    <footer className="bg-dental-ink px-4 pb-24 pt-14 text-white sm:px-6 lg:px-8">
      <div className="container-page grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-dental-gold to-dental-honey">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="text-xl font-black">{clinic.name}</span>
          </div>
          <p className="max-w-sm leading-7 text-amber-50">
            Complete dental care, modern facilities and friendly treatment for families in Kuthukalvalasai, Tenkasi.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Linkedin].map((Icon, index) => (
              <a key={index} href="#home" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-amber-50 transition hover:bg-dental-gold" aria-label="Social link">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-black">Quick Links</h3>
          <div className="grid gap-3">
            {quickLinks.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-semibold text-amber-50 hover:text-white">
                {item}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-black">Services</h3>
          <div className="grid gap-3">
            {services.slice(0, 7).map(([title]) => (
              <span key={title} className="text-sm font-semibold text-amber-50">{title}</span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-black">Contact</h3>
          <p className="mb-3 flex gap-2 text-sm font-semibold text-amber-50"><MapPin className="h-5 w-5" /> {clinic.location}</p>
          <p className="mb-3 flex gap-2 text-sm font-semibold text-amber-50"><Phone className="h-5 w-5" /> {clinic.phone}</p>
          <p className="text-sm font-semibold text-amber-50">{clinic.email}</p>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-white/10 pt-6 text-center text-sm font-semibold text-amber-50">
        Copyright © {new Date().getFullYear()} {clinic.name}. All rights reserved.
      </div>
    </footer>
  );
}
