import { FileText, Mail, ShieldCheck } from "lucide-react";
import { clinic } from "../data/siteData.js";

const pageContent = {
  privacy: {
    eyebrow: "Privacy Policy",
    title: "Privacy Policy",
    intro:
      "We respect your privacy and handle patient enquiries with care. This page explains how basic information shared through this website may be collected and used by the clinic.",
    icon: ShieldCheck,
    sections: [
      {
        title: "Information We Collect",
        text:
          "When you contact us, book an appointment or send an enquiry, we may collect details such as your name, phone number, email address, appointment preference and the message you choose to share."
      },
      {
        title: "How We Use Your Information",
        text:
          "Your information is used to respond to enquiries, schedule appointments, provide clinic updates and support smooth communication before or after your dental visit."
      },
      {
        title: "Sharing Of Information",
        text:
          "We do not sell personal information. Details may be shared only when required to provide clinic service, follow legal requirements or protect patient safety."
      },
      {
        title: "Data Care",
        text:
          "We take reasonable steps to keep patient communication private and handled only by authorised clinic staff. Please avoid sharing urgent medical concerns only through website forms."
      }
    ]
  },
  terms: {
    eyebrow: "Terms of Use",
    title: "Terms of Use",
    intro:
      "By using this website, you agree to use it responsibly. The information here is provided to help patients understand clinic services and contact the clinic easily.",
    icon: FileText,
    sections: [
      {
        title: "Website Information",
        text:
          "The content on this website is for general awareness about dental care and clinic services. It should not replace a direct consultation with a qualified dental professional."
      },
      {
        title: "Appointments",
        text:
          "Appointment requests submitted through the website are subject to confirmation from the clinic. For urgent concerns, please call the clinic directly."
      },
      {
        title: "Responsible Use",
        text:
          "Users should not misuse the website, submit false information, attempt to disrupt the website or copy content without permission."
      },
      {
        title: "Updates",
        text:
          "Clinic details, service information and these terms may be updated when needed. Continued use of the website means you accept the latest version shown here."
      }
    ]
  }
};

export default function LegalPage({ type }) {
  const page = pageContent[type] || pageContent.privacy;
  const Icon = page.icon;

  return (
    <main className="bg-gradient-to-b from-dental-cream via-white to-dental-pearl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <section className="container-page">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-glow">
          <div className="border-b-4 border-dental-gold bg-gradient-to-br from-dental-ink via-[#3a2b12] to-[#5c400d] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
            <div className="max-w-4xl">
              <div className="mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-white/10 text-dental-honey ring-1 ring-dental-honey/30">
                <Icon className="h-8 w-8" />
              </div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-dental-honey">{page.eyebrow}</p>
              <h1 className="mt-3 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">{page.title}</h1>
              <p className="mt-6 max-w-3xl text-base font-semibold leading-8 text-amber-50/90 sm:text-lg">
                {page.intro}
              </p>
            </div>
          </div>

          <div className="grid gap-5 bg-white p-6 sm:p-10 lg:grid-cols-2 lg:p-12">
            {page.sections.map((section) => (
              <article key={section.title} className="water-fill-card group rounded-2xl border border-dental-honey/20 bg-gradient-to-br from-dental-cream/70 to-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-dental-gold hover:shadow-glow">
                <div className="relative z-10 mb-4 h-1.5 w-12 rounded-full bg-dental-gold transition duration-300 group-hover:bg-white" />
                <h2 className="relative z-10 text-xl font-black text-dental-ink transition duration-300 group-hover:text-white">{section.title}</h2>
                <p className="relative z-10 mt-3 text-sm font-semibold leading-7 text-stone-600 transition duration-300 group-hover:text-white/95 sm:text-base">{section.text}</p>
              </article>
            ))}
          </div>

          <div className="border-t border-dental-honey/20 bg-dental-cream/45 px-6 py-7 sm:px-10 lg:px-12">
            <div className="flex flex-col gap-4 rounded-2xl bg-dental-ink px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-dental-honey">Need Help?</p>
                <p className="mt-2 text-base font-bold">{clinic.name}, {clinic.location}</p>
              </div>
              <a
                href={`mailto:${clinic.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-dental-gold px-5 py-3 text-sm font-black text-white shadow-soft transition hover:bg-white hover:text-dental-ink"
              >
                <Mail className="h-4 w-4" />
                Contact Clinic
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
