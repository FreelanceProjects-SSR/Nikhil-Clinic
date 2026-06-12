import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarCheck,
  GraduationCap,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope
} from "lucide-react";

const doctor = {
  name: "Dr. S. Juliet",
  credentials: "BDS., MDS.",
  title: "Periodontist and Oral Implantologist",
  image: "/doctorjuli.jpeg",
  phone: "+91 98765 43210",
  email: "hello@smilebloomdental.in",
  location: "Kuthukalvalasai, Tenkasi"
};

const stats = [
  { value: "7+", countTo: 7, suffix: "+", label: "Years in General Dentistry", icon: Stethoscope },
  { value: "3+", countTo: 3, suffix: "+", label: "Years in Periodontology", icon: HeartPulse },
  { value: "MDS", label: "Oral Implantology", icon: Award }
];

const education = [
  {
    degree: "BDS",
    place: "CSI College of Dental Sciences and Research, Madurai",
    years: "2015 - 2019"
  },
  {
    degree: "MDS - Periodontology and Oral Implantology",
    place: "Sri Ramachandra Dental College, SRIHER Deemed University, Chennai",
    years: "2020 - 2023"
  }
];

const highlights = [
  "Gum bleeding, swelling and periodontal care",
  "Dental implant consultation and treatment planning",
  "General dental diagnosis and preventive care",
  "Comfort-first treatment explanation for patients"
];

const contactCards = [
  { label: "Call", value: doctor.phone, icon: Phone, href: "tel:+919876543210" },
  { label: "Email", value: doctor.email, icon: Mail, href: "mailto:hello@smilebloomdental.in" },
  { label: "Clinic", value: doctor.location, icon: MapPin }
];

function AnimatedStatValue({ value, countTo, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (typeof countTo !== "number") {
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(countTo);
      return undefined;
    }

    let frameId;
    const duration = 1200;
    const startedAt = performance.now();

    const tick = (currentTime) => {
      const progress = Math.min((currentTime - startedAt) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(countTo * easedProgress));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [countTo]);

  if (typeof countTo !== "number") {
    return value;
  }

  return `${count}${suffix}`;
}

function ContactCard({ item }) {
  const Icon = item.icon;
  const content = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-dental-cream text-dental-gold">
        <Icon className="h-5 w-5" />
      </span>
      <span className="relative z-10 min-w-0">
        <span className="block text-xs font-black uppercase tracking-[0.16em] text-stone-400 transition duration-300 group-hover:text-white/80">{item.label}</span>
        <span className="mt-1 block break-words text-sm font-black leading-5 text-dental-ink transition duration-300 group-hover:text-white">{item.value}</span>
      </span>
    </>
  );

  const className =
    "water-fill-card group flex min-h-24 gap-3 rounded-2xl border-2 border-dental-honey/25 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-dental-gold hover:shadow-soft [&>span:first-child]:relative [&>span:first-child]:z-10 [&>span:first-child]:transition [&>span:first-child]:duration-300 hover:[&>span:first-child]:bg-dental-ink hover:[&>span:first-child]:text-white";

  if (item.href) {
    return (
      <a href={item.href} className={className}>
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}

export default function DoctorProfile() {
  return (
    <main className="page-top bg-[#fbf8f0] px-4 pb-14 text-dental-ink sm:px-6 sm:pb-16 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <section className="rounded-[1.5rem] border border-dental-honey/20 bg-white p-4 shadow-glow sm:rounded-[2rem] sm:p-7 lg:p-9">
          <div className="grid gap-6 lg:grid-cols-[17rem_1fr] lg:items-start">
            <div className="w-full lg:max-w-[17rem]">
              <div className="rounded-[1.5rem] bg-gradient-to-br from-dental-gold via-dental-honey to-dental-ink p-1.5 shadow-soft">
                <div className="overflow-hidden rounded-[1.25rem] bg-white p-2">
                  <img
                    src={doctor.image}
                    alt={`${doctor.name}, ${doctor.title}`}
                    loading="eager"
                    decoding="async"
                    width="864"
                    height="1152"
                    className="h-72 w-full rounded-2xl object-cover object-top sm:h-96 lg:h-[25rem]"
                  />
                </div>
              </div>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-dental-gold sm:tracking-[0.3em]">Doctor Profile</p>
              <div className="mt-4 flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                <div>
                  <h1 className="text-3xl font-black leading-tight text-dental-ink sm:text-5xl">
                    {doctor.name}
                  </h1>
                  <p className="mt-2 text-xl font-black text-dental-gold sm:text-2xl">{doctor.credentials}</p>
                  <p className="mt-3 text-lg font-black leading-7 text-dental-gold sm:mt-4 sm:text-xl sm:leading-8">{doctor.title}</p>
                </div>
                <a
                  href="#contact"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-dental-gold px-5 py-3 text-sm font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-dental-ink sm:px-6"
                >
                  Book Appointment
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-stone-600 sm:mt-5 sm:text-base sm:leading-8">
                Patient-friendly dental care with specialist training in gum health, periodontal care and
                oral implantology. Dr. Juliet focuses on clear diagnosis, practical treatment guidance and
                comfortable clinical care for every patient.
              </p>

              <div className="mt-6 grid gap-3 sm:mt-7 sm:grid-cols-3">
                {stats.map(({ value, countTo, suffix, label, icon: Icon }) => (
                  <div
                    key={label}
                    className="water-fill-card group rounded-2xl border border-dental-honey/20 bg-[#fffaf0] p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-dental-gold hover:shadow-glow"
                  >
                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <p className="text-2xl font-black text-dental-ink transition duration-300 group-hover:text-white">
                        <AnimatedStatValue value={value} countTo={countTo} suffix={suffix} />
                      </p>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-dental-gold shadow-sm transition duration-300 group-hover:bg-white/20 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <p className="relative z-10 mt-2 text-xs font-black uppercase leading-5 tracking-[0.12em] text-stone-500 transition duration-300 group-hover:text-white">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
          <div className="grid gap-6 lg:gap-8">
            <section className="rounded-[1.35rem] bg-white p-5 shadow-soft sm:rounded-[1.75rem] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-dental-gold text-white">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-dental-gold sm:tracking-[0.2em]">Academic Details</p>
                  <h2 className="mt-1 text-xl font-black text-dental-ink sm:text-2xl">Education</h2>
                </div>
              </div>

              <div className="mt-7 grid gap-4">
                {education.map((item) => (
                  <article
                    key={item.degree}
                    className="water-fill-card group rounded-2xl border border-dental-honey/20 bg-[#fffdf7] p-5 transition duration-300 hover:-translate-y-1 hover:border-dental-gold hover:shadow-glow"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="relative z-10">
                        <h3 className="text-lg font-black text-dental-ink transition duration-300 group-hover:text-white">{item.degree}</h3>
                        <p className="mt-2 text-sm font-semibold leading-6 text-stone-600 transition duration-300 group-hover:text-white/90">{item.place}</p>
                      </div>
                      <span className="relative z-10 inline-flex shrink-0 rounded-full bg-dental-cream px-3 py-1 text-xs font-black text-dental-gold transition duration-300 group-hover:bg-white/20 group-hover:text-white">
                        {item.years}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-[1.35rem] bg-white p-5 shadow-soft sm:rounded-[1.75rem] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-dental-gold text-white">
                  <CalendarCheck className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-dental-gold sm:tracking-[0.2em]">Clinical Experience</p>
                  <h2 className="mt-1 text-xl font-black text-dental-ink sm:text-2xl">Practice Focus</h2>
                </div>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <article className="water-fill-card group rounded-2xl bg-dental-cream p-5 transition duration-300 hover:-translate-y-1 hover:shadow-glow">
                  <BadgeCheck className="relative z-10 h-6 w-6 text-dental-gold transition duration-300 group-hover:text-white" />
                  <h3 className="relative z-10 mt-4 text-lg font-black text-dental-ink transition duration-300 group-hover:text-white">General Dentistry</h3>
                  <p className="relative z-10 mt-2 text-sm font-semibold leading-6 text-stone-600 transition duration-300 group-hover:text-white/90">
                    7 years of experience in consultation, diagnosis, preventive care and routine dental
                    treatments.
                  </p>
                </article>
                <article className="water-fill-card group rounded-2xl bg-dental-cream p-5 transition duration-300 hover:-translate-y-1 hover:shadow-glow">
                  <BadgeCheck className="relative z-10 h-6 w-6 text-dental-gold transition duration-300 group-hover:text-white" />
                  <h3 className="relative z-10 mt-4 text-lg font-black text-dental-ink transition duration-300 group-hover:text-white">Periodontology & Implants</h3>
                  <p className="relative z-10 mt-2 text-sm font-semibold leading-6 text-stone-600 transition duration-300 group-hover:text-white/90">
                    3 years of focused experience in gum care, periodontal planning and oral implantology.
                  </p>
                </article>
              </div>
            </section>
          </div>

          <aside className="grid gap-8 lg:self-start">
            <section className="rounded-[1.35rem] bg-white p-5 shadow-soft sm:rounded-[1.75rem] sm:p-6">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-dental-gold sm:tracking-[0.22em]">Contact Information</p>
              <div className="mt-5 grid gap-3">
                {contactCards.map((item) => (
                  <ContactCard key={item.label} item={item} />
                ))}
              </div>
            </section>

            <section className="rounded-[1.35rem] bg-dental-ink p-5 text-white shadow-soft sm:rounded-[1.75rem] sm:p-6">
              <div className="flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-dental-honey" />
                <h2 className="text-xl font-black">Care Highlights</h2>
              </div>
              <div className="mt-5 grid gap-3">
                {highlights.map((item) => (
                  <div key={item} className="flex gap-3 rounded-2xl bg-white/8 p-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-dental-honey" />
                    <p className="text-sm font-bold leading-6 text-white/86">{item}</p>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </section>
      </div>
    </main>
  );
}
