import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  FileUp,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UploadCloud
} from "lucide-react";
import { memo, useCallback, useState } from "react";
import { clinic } from "../data/siteData.js";
import SectionHeader from "./SectionHeader.jsx";
import ThemedSelect from "./ThemedSelect.jsx";

const openRoles = [
  "Dental Assistant",
  "Reception / Front Office",
  "Clinic Coordinator",
  "Dental Hygienist",
  "Intern / Trainee"
];

const culturePoints = [
  { icon: Stethoscope, title: "Modern clinic workflow", text: "Work with clean systems, organized appointments and patient-first care." },
  { icon: GraduationCap, title: "Skill growth", text: "Learn chairside support, communication and daily clinic operations." },
  { icon: ShieldCheck, title: "Respectful team", text: "A calm workplace where hygiene, punctuality and kindness matter." }
];

const hiringSteps = [
  "Application review",
  "Short phone discussion",
  "Clinic interview",
  "Trial day / final selection"
];

function Careers() {
  const [resumeName, setResumeName] = useState("");
  const [summary, setSummary] = useState("");
  const scrollToApplication = useCallback(() => {
    document.getElementById("career-application")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, []);

  return (
    <section id="careers" className="bg-gradient-to-b from-dental-pearl via-white to-dental-cream px-3 pb-14 pt-0 sm:px-6 sm:pb-16 lg:pb-24">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-[1.25rem] border border-dental-honey/20 bg-white shadow-glow sm:rounded-[2rem]">
          <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-r from-dental-cream via-white to-dental-cream" />
          <div className="grid items-stretch gap-0 lg:grid-cols-[minmax(0,1fr)_31rem]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="px-4 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14"
            >
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-dental-cream px-3 py-2 text-[0.68rem] font-black uppercase tracking-[0.16em] text-dental-gold ring-1 ring-dental-honey/25 sm:mb-5 sm:px-4 sm:text-xs sm:tracking-[0.2em]">
                <Sparkles className="h-4 w-4" />
                Join Our Clinic Team
              </p>
              <h1 className="max-w-4xl text-[2rem] font-black leading-tight text-dental-ink sm:text-5xl lg:text-6xl">
                Build your healthcare career with{" "}
                <span className="text-dental-gold">{clinic.name}</span>
              </h1>
              <div className="relative mt-5 h-64 overflow-hidden rounded-[1.15rem] bg-dental-ink shadow-soft lg:hidden">
                <img
                  src="/doctorjuli.jpeg"
                  alt={`${clinic.name} clinic career`}
                  loading="eager"
                  decoding="async"
                  width="864"
                  height="1152"
                  className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dental-ink/25 via-transparent to-dental-gold/8" />
              </div>
              <p className="mt-4 max-w-3xl text-sm font-bold leading-7 text-stone-600 sm:mt-5 sm:text-lg sm:leading-8">
                Apply for clinic roles in Tenkasi. Share your personal details, work experience and resume so our team can review your profile quickly.
              </p>
              <div className="mt-6 grid gap-4 rounded-[1.1rem] border border-dental-honey/25 bg-dental-pearl p-4 shadow-soft sm:grid-cols-2 sm:rounded-[1.5rem] sm:p-5 lg:max-w-3xl">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-dental-gold text-white shadow-soft">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-black text-dental-ink">Work Location</p>
                    <p className="mt-1 text-sm font-bold leading-6 text-stone-500">{clinic.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-dental-gold text-white shadow-soft">
                    <CalendarDays className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-black text-dental-ink">Clinic Hours</p>
                    <p className="mt-1 text-sm font-bold leading-6 text-stone-500">{clinic.hours}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={scrollToApplication}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-dental-gold px-5 py-3 font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-dental-ink sm:col-span-2"
                >
                  Apply Now <Send className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {openRoles.slice(0, 3).map((role) => (
                  <span key={role} className="rounded-full border border-dental-honey/35 bg-dental-pearl px-4 py-2 text-sm font-black text-dental-ink shadow-[0_10px_24px_rgba(184,134,11,0.08)] transition duration-300 hover:-translate-y-0.5 hover:border-dental-gold hover:bg-dental-gold hover:text-white hover:shadow-soft">
                    {role}
                  </span>
                ))}
              </div>
            </motion.div>

            <div className="relative hidden min-h-[17rem] overflow-hidden bg-dental-ink sm:min-h-[24rem] lg:block lg:min-h-0">
              <img
                src="/doctorjuli.jpeg"
                alt={`${clinic.name} clinic career`}
                loading="eager"
                decoding="async"
                width="864"
                height="1152"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dental-ink/35 via-transparent to-dental-gold/8" />
            </div>
          </div>
        </div>

        <div id="career-application" className="mx-auto mt-10 max-w-3xl scroll-mt-32 sm:mt-14">
          <SectionHeader
            eyebrow="Careers"
            title="Clinic job application"
            text="Complete the form below with accurate details."
          />
        </div>

        <div className="mx-auto grid max-w-7xl items-start gap-6 xl:grid-cols-[minmax(0,1fr)_24rem] xl:gap-8">
          <form id="career-form" className="rounded-[1.25rem] border border-dental-honey/20 bg-white shadow-soft sm:rounded-[1.75rem]">
            <div className="rounded-t-[1.25rem] border-b border-dental-honey/15 bg-gradient-to-r from-dental-cream to-white px-5 py-5 sm:rounded-t-[1.75rem] sm:px-8">
              <p className="text-lg font-black text-dental-ink">Applicant Details</p>
              <p className="mt-1 text-sm font-semibold text-stone-500">Fields marked * are required.</p>
            </div>

            <div className="grid gap-x-5 gap-y-4 p-4 sm:grid-cols-2 sm:gap-y-5 sm:p-8">
              <label className="grid gap-2 text-sm font-bold text-dental-ink">
                <span>Full name <span className="text-dental-gold">*</span></span>
                <input className="rounded-2xl border border-dental-honey/30 bg-white px-4 py-3 font-semibold outline-none ring-dental-honey transition placeholder:text-stone-400 focus:border-dental-gold focus:ring-2" placeholder="Applicant full name" autoComplete="name" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-dental-ink">
                <span>Mobile number <span className="text-dental-gold">*</span></span>
                <input className="rounded-2xl border border-dental-honey/30 bg-white px-4 py-3 font-semibold outline-none ring-dental-honey transition placeholder:text-stone-400 focus:border-dental-gold focus:ring-2" placeholder="10-digit mobile number" inputMode="tel" autoComplete="tel" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-dental-ink">
                Email address
                <input type="email" className="rounded-2xl border border-dental-honey/30 bg-white px-4 py-3 font-semibold outline-none ring-dental-honey transition placeholder:text-stone-400 focus:border-dental-gold focus:ring-2" placeholder="your@email.com" autoComplete="email" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-dental-ink">
                Current city
                <input className="rounded-2xl border border-dental-honey/30 bg-white px-4 py-3 font-semibold outline-none ring-dental-honey transition placeholder:text-stone-400 focus:border-dental-gold focus:ring-2" placeholder="Example: Tenkasi" />
              </label>
              <div className="grid gap-2 text-sm font-bold text-dental-ink">
                <span>Applying for <span className="text-dental-gold">*</span></span>
                <ThemedSelect name="applyingFor" options={["Select role", ...openRoles]} />
              </div>
              <div className="grid gap-2 text-sm font-bold text-dental-ink">
                <span>Work experience</span>
                <ThemedSelect
                  name="workExperience"
                  options={["Fresher", "Less than 1 year", "1 - 2 years", "3 - 5 years", "5+ years"]}
                />
              </div>
              <label className="grid gap-2 text-sm font-bold text-dental-ink">
                Previous clinic / company
                <input className="rounded-2xl border border-dental-honey/30 bg-white px-4 py-3 font-semibold outline-none ring-dental-honey transition placeholder:text-stone-400 focus:border-dental-gold focus:ring-2" placeholder="Leave blank if fresher" />
              </label>
              <div className="grid gap-2 text-sm font-bold text-dental-ink">
                <span>Joining availability</span>
                <ThemedSelect
                  name="joiningAvailability"
                  options={["Immediately", "Within 1 week", "Within 15 days", "Within 1 month"]}
                />
              </div>
              <label className="grid gap-2 text-sm font-bold text-dental-ink sm:col-span-2">
                Skills / certificates
                <input className="rounded-2xl border border-dental-honey/30 bg-white px-4 py-3 font-semibold outline-none ring-dental-honey transition placeholder:text-stone-400 focus:border-dental-gold focus:ring-2" placeholder="Example: Patient handling, billing, sterilization, dental assisting" />
              </label>

              <label className="grid gap-3 rounded-[1.25rem] border border-dashed border-dental-honey/60 bg-dental-cream/45 p-5 text-sm font-bold text-dental-ink sm:col-span-2">
                <span className="flex items-center gap-2">
                  <UploadCloud className="h-5 w-5 text-dental-gold" />
                  Resume upload <span className="text-dental-gold">*</span>
                </span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(event) => setResumeName(event.target.files?.[0]?.name || "")}
                  className="w-full rounded-2xl bg-white px-3 py-3 text-sm font-semibold text-stone-600 file:mb-2 file:mr-3 file:rounded-full file:border-0 file:bg-dental-gold file:px-4 file:py-2 file:font-black file:text-white hover:file:bg-dental-ink sm:px-4 sm:file:mb-0 sm:file:mr-4"
                />
                <span className="text-xs font-semibold text-stone-500">
                  {resumeName || "Accepted formats: PDF, DOC, DOCX. Recommended file size below 5 MB."}
                </span>
              </label>

              <label className="grid gap-2 text-sm font-bold text-dental-ink sm:col-span-2">
                Work experience summary
                <textarea
                  rows="5"
                  maxLength="700"
                  value={summary}
                  onChange={(event) => setSummary(event.target.value)}
                  className="rounded-2xl border border-dental-honey/30 bg-white px-4 py-3 font-semibold outline-none ring-dental-honey transition placeholder:text-stone-400 focus:border-dental-gold focus:ring-2"
                  placeholder="Tell us about your previous work, responsibilities, patient handling experience or why you want to join our clinic."
                />
                <span className="text-right text-xs font-semibold text-stone-400">{summary.length}/700</span>
              </label>

              <label className="flex items-start gap-3 text-sm font-semibold leading-6 text-stone-700 sm:col-span-2">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-dental-honey accent-dental-gold text-dental-gold focus:ring-dental-honey" />
                <span>
                  I confirm the information provided is correct and I consent to being contacted by {clinic.name} regarding job opportunities.
                </span>
              </label>

              <button type="button" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-dental-gold px-7 py-4 font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-dental-ink sm:col-span-2">
                Submit Application <FileUp className="h-5 w-5" />
              </button>
              <p className="text-center text-xs font-semibold text-stone-400 sm:col-span-2">
                Our clinic team will review suitable applications and contact shortlisted candidates.
              </p>
            </div>
          </form>

          <aside className="grid content-start gap-5 xl:sticky xl:top-28">
            <div className="rounded-[1.25rem] border border-dental-honey/20 bg-dental-pearl p-5 shadow-soft sm:rounded-[1.75rem] sm:p-6">
              <p className="flex items-center gap-2 text-lg font-black text-dental-ink">
                <BriefcaseBusiness className="h-5 w-5 text-dental-gold" />
                Open Positions
              </p>
              <div className="mt-5 grid gap-3">
                {openRoles.map((role, index) => (
                  <div
                    key={role}
                    className="group relative isolate flex items-center gap-3 overflow-hidden rounded-2xl bg-white px-4 py-3 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-glow"
                  >
                    <span
                      className={`absolute inset-0 -z-10 scale-x-0 bg-dental-gold transition-transform duration-500 ease-out group-hover:scale-x-100 ${
                        index % 2 === 0 ? "origin-right" : "origin-left"
                      }`}
                    />
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-dental-gold transition duration-300 group-hover:text-white" />
                    <span className="font-bold text-stone-700 transition duration-300 group-hover:text-white">{role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.25rem] bg-dental-ink p-5 text-white shadow-glow sm:rounded-[1.75rem] sm:p-6">
              <p className="flex items-center gap-2 text-lg font-black">
                <ClipboardList className="h-5 w-5 text-dental-honey" />
                Hiring Process
              </p>
              <div className="mt-5 grid gap-4">
                {hiringSteps.map((step, index) => (
                  <div key={step} className="flex items-start gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-dental-honey text-sm font-black text-dental-ink">
                      {index + 1}
                    </span>
                    <p className="font-bold leading-6 text-white/86">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 rounded-[1.25rem] border border-dental-honey/20 bg-white p-5 shadow-soft sm:rounded-[1.75rem] sm:p-6">
              <p className="text-lg font-black text-dental-ink">Need Help?</p>
              <a href={`tel:${clinic.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 font-bold text-stone-700 hover:text-dental-gold">
                <Phone className="h-5 w-5" />
                {clinic.phone}
              </a>
              <a href={`mailto:${clinic.email}`} className="flex items-center gap-3 font-bold text-stone-700 hover:text-dental-gold">
                <Mail className="h-5 w-5" />
                {clinic.email}
              </a>
            </div>
          </aside>
        </div>

        <div className="mx-auto mt-10 grid max-w-7xl gap-4 sm:mt-12 md:grid-cols-3 md:gap-5">
          {culturePoints.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group relative isolate overflow-hidden rounded-[1.25rem] border border-dental-honey/20 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-glow sm:rounded-[1.5rem] sm:p-6">
              <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-dental-gold transition-transform duration-500 ease-out group-hover:scale-y-100" />
              <span className="grid h-12 w-12 place-items-center rounded-full bg-dental-cream text-dental-gold transition duration-300 group-hover:bg-white group-hover:text-dental-gold">
                <Icon className="h-6 w-6" />
              </span>
              <p className="mt-5 text-lg font-black text-dental-ink transition duration-300 group-hover:text-white">{title}</p>
              <p className="mt-2 text-sm font-semibold leading-7 text-stone-500 transition duration-300 group-hover:text-white/90">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Careers);
