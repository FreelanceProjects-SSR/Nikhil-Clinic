import {
  Activity,
  Baby,
  BadgeCheck,
  Brush,
  CalendarCheck,
  HeartPulse,
  Hospital,
  Laugh,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Syringe,
  WandSparkles
} from "lucide-react";

export const clinic = {
  name: "DR.JULIET'S DENTISTRY",
  location: "Kuthukalvalasai, Tenkasi",
  phone: "+91 98765 43210",
  email: "hello@smilebloomdental.in",
  hours: "9:00 AM - 8:00 PM"
};

export const images = {
  hero: "/optimized/family-image-desktop.webp",
  heroMobile: "/optimized/family-image-mobile.webp",
  heroFallback:
    "https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=1200&q=90",
  clinic: "/clinic room.webp",
  chair: "/about-chair.webp",
  dentist: "/about-dentist.webp"
};

export const services = [
  ["Dental Checkup", "Complete oral health screening with clear guidance for every smile.", Stethoscope, "/treatments icon gold/dental checkup.webp"],
  ["Teeth Cleaning", "Gentle plaque removal and polishing for fresh, bright teeth.", Brush, "/treatments icon gold/teeth cleaning.webp"],
  ["Tooth Filling", "Natural-looking fillings that protect damaged teeth with comfort.", BadgeCheck, "/treatments icon gold/tooth filling.webp"],
  ["Root Canal Treatment", "Pain-relief treatment to save infected teeth safely.", HeartPulse, "/treatments icon gold/root canal treatment.webp"],
  ["Tooth Extraction", "Careful removal when a tooth cannot be saved.", Syringe, "/treatments icon gold/tooth extraction.webp"],
  ["Dental Crown", "Custom tooth caps to restore strength, shape and natural appearance.", BadgeCheck, "/treatments icon gold/dental crown.webp"],
  ["Dental Bridge", "Strong custom caps and bridges to restore chewing and appearance.", BadgeCheck, "/treatments icon gold/dental bridge.webp"],
  ["Dental Implant", "Modern tooth replacement support for confident smiles.", Star, "/treatments icon gold/dental implant.webp"],
  ["Dentures (Full / Partial)", "Comfortable removable teeth for daily chewing and confidence.", Laugh, "/treatments icon gold/dentures.webp"],
  ["Teeth Whitening", "Brightening options for stained or yellow teeth.", Sparkles, "/treatments icon gold/teeth whitening.webp"],
  ["Orthodontic Treatment (Braces)", "Smile alignment care for children, teens and adults.", Activity, "/treatments icon gold/orthodontic treatment.webp"],
  ["Gum Disease Treatment", "Focused care for bleeding gums, swelling and sensitivity.", ShieldCheck, "/treatments icon gold/gum disease treatment.webp"],
  ["Pediatric Dentistry", "Friendly dental visits designed for little smiles.", Baby, "/treatments icon gold/pediatric dentistry.webp"],
  ["Smile Makeover", "Aesthetic planning for a balanced, confident smile.", WandSparkles, "/treatments icon gold/smile makeover.webp"],
  ["Clear Aligners (Invisalign)", "Comfortable replacement teeth for daily confidence.", Laugh, "/treatments icon gold/clear aligners.webp"],
  ["TMJ / JAW Pain Treatment", "Diagnosis and care for ulcers, odor and oral discomfort.", MessageCircle, "/treatments icon gold/twj pain.webp"]
];

const treatmentDetailImages = {
  "Dental Checkup": "/treatment detail page/Dental Checkup.webp",
  "Teeth Cleaning": "/treatment detail page/Teeth Cleaning.webp",
  "Tooth Filling": "/treatment detail page/Tooth Filling.webp",
  "Root Canal Treatment": "/treatment detail page/Root Canal.webp",
  "Tooth Extraction": "/treatment detail page/Tooth Extraction.webp",
  "Dental Crown": "/treatment detail page/dental crown.webp",
  "Dental Bridge": "/treatment detail page/dental_bridge.webp",
  "Dental Implant": "/treatment detail page/Dental Implant.webp",
  "Dentures (Full / Partial)": "/treatment detail page/dentures.webp",
  "Teeth Whitening": "/treatment detail page/Teeth Whitening.webp",
  "Orthodontic Treatment (Braces)": "/treatment detail page/Orthodontic.webp",
  "Gum Disease Treatment": "/treatment detail page/Gum Disease.webp",
  "Pediatric Dentistry": "/treatment detail page/Pediatric Dentistry.webp",
  "Smile Makeover": "/treatment detail page/smile makeover.webp",
  "Clear Aligners (Invisalign)": "/treatment detail page/clear aligners.webp",
  "TMJ / JAW Pain Treatment": "/treatment detail page/tmj pain.webp"
};

const specialistTreatmentImages = {
  "Gum Care": "/treatment detail page/cum care.webp",
  "Kids Care": "/treatment detail page/kids care.webp",
  "Dental Implants": "/treatment detail page/Dental Implant.webp",
  "Esthetic Surgical Treatment": "/treatment detail page/Esthetic surgical.webp",
  "Root Canal Treatment": "/treatment detail page/rootcanal.webp"
};


const createSlug = (title) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const serviceDetails = services.map(([title, text, icon, iconImage]) => ({
  slug: createSlug(title),
  title,
  summary: text,
  details: `${title} is planned with careful consultation, clean instruments and patient-friendly guidance at Dr.Juliet's Dentistry.`,
  paragraphs: [
    "The dentist checks the concern clearly, explains the treatment need in simple words and suggests the right next step based on comfort, oral health and long-term results.",
    "Every visit is handled in a calm, hygienic clinic setup so patients can feel confident before, during and after treatment."
  ],
  image: treatmentDetailImages[title] || iconImage || images.chair,
  icon,
  iconImage,
  eyebrow: "Treatment Details"
}));

export const specialistTreatments = [
  {
    slug: "gum-care",
    title: "Gum Care",
    shortTitle: "Gum Care",
    summary: "Focused care for bleeding gums, swelling, gum infection and sensitivity.",
    details:
      "Gum care helps protect the foundation of your teeth. The clinic checks gum health, cleans infection-causing deposits and guides patients with simple maintenance steps for healthier gums.",
    paragraphs: [
      "Healthy gums are important for strong teeth, fresh breath and long-term oral comfort. During the visit, the doctor checks for bleeding, swelling, tartar build-up, gum pockets and early signs of gum disease so the correct treatment can be planned.",
      "Treatment may include deep cleaning, infection control, polishing and personal brushing guidance. Regular gum care can reduce sensitivity, improve confidence while eating and speaking, and help prevent tooth loosening in the future."
    ],
    image: specialistTreatmentImages["Gum Care"],
    icon: ShieldCheck
  },
  {
    slug: "kids-care",
    title: "Kids Care",
    shortTitle: "Kids Care",
    summary: "Friendly dental visits for children with calm guidance and gentle treatment.",
    details:
      "Kids care is planned to make dental visits easy for children and parents. The focus is on checkups, prevention, cavity care and building confidence for future dental visits.",
    paragraphs: [
      "Children need a calm and friendly dental environment because early visits shape how they feel about oral care. The clinic focuses on gentle examination, simple explanations and comfortable treatment steps that help kids cooperate without fear.",
      "Kids dental care can include cavity prevention, fillings, milk tooth care, cleaning, fluoride support and habit counselling. Parents also receive practical guidance on brushing, food habits and when to schedule follow-up visits."
    ],
    image: specialistTreatmentImages["Kids Care"],
    icon: Baby
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    shortTitle: "Dental Implants",
    summary: "Modern tooth replacement support for confident chewing and smiling.",
    details:
      "Dental implants are used to replace missing teeth with stable support. The treatment is planned after checking bone condition, bite comfort and long-term smile needs.",
    paragraphs: [
      "A missing tooth can affect chewing, speech, smile appearance and the position of nearby teeth. Dental implants are planned as a fixed replacement option that supports a crown and feels stable during daily use.",
      "Before treatment, the doctor evaluates gum health, bone support and the overall bite. The implant plan is explained clearly, including healing time, crown placement and maintenance steps for long-lasting comfort."
    ],
    image: specialistTreatmentImages["Dental Implants"],
    icon: Star
  },
  {
    slug: "esthetic-surgical-treatment",
    title: "Esthetic Surgical Treatment",
    shortTitle: "Esthetic Surgical Treatment",
    summary: "Aesthetic dental surgical care planned for cleaner, balanced smile results.",
    details:
      "Esthetic surgical treatment supports smile correction where gum shape, tooth exposure or small oral surgical concerns affect appearance. The treatment is planned carefully for comfort and natural-looking results.",
    paragraphs: [
      "Esthetic surgical care is useful when the balance between teeth, gums and lips needs correction for a cleaner smile line. The doctor studies the concern closely and suggests treatment only when it can improve both appearance and oral comfort.",
      "The procedure may support gum contouring, minor soft tissue correction or other aesthetic oral concerns. Every step is planned with hygiene, healing and natural-looking results as the priority."
    ],
    image: specialistTreatmentImages["Esthetic Surgical Treatment"],
    icon: Sparkles
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    shortTitle: "Root Canal Treatment",
    summary: "Pain-relief treatment to save infected teeth safely.",
    details:
      "Root canal treatment removes infection from inside the tooth and helps save the natural tooth. It is useful for deep decay, severe tooth pain, swelling or sensitivity that does not settle.",
    paragraphs: [
      "When tooth infection reaches the inner nerve area, pain can become continuous and may increase while chewing or at night. Root canal treatment cleans the infected inner portion and seals the tooth so the natural tooth can be preserved.",
      "After the infection is controlled, the tooth is usually restored with a filling or crown depending on its strength. This helps improve chewing comfort and prevents the infection from spreading further."
    ],
    image: specialistTreatmentImages["Root Canal Treatment"],
    icon: HeartPulse
  }
];

export const facilities = [
  ["Digital X-Ray Support", "Clear diagnosis with modern imaging support.", Activity],
  ["Advanced Dental Chair", "Comfortable treatment setup for longer procedures.", Stethoscope],
  ["Sterilized Instruments", "Strict hygiene workflow for every appointment.", ShieldCheck],
  ["Clean Treatment Rooms", "Bright, calm rooms designed for patient safety.", Hospital],
  ["Painless Treatment Methods", "Gentle techniques that keep anxiety low.", HeartPulse],
  ["Modern Dental Equipment", "Updated tools for precise and reliable care.", Sparkles],
  ["Child Friendly Care", "Warm, patient approach for young children.", Baby],
  ["Comfortable Waiting Area", "A pleasant space for families and senior citizens.", Laugh]
];

const facilityDetailImages = {
  "Digital X-Ray Support": "/facilities img/xray.webp",
  "Advanced Dental Chair": "/facilities img/chair.webp",
  "Sterilized Instruments": "/facilities img/instrument.webp",
  "Clean Treatment Rooms": "/facilities img/room.webp",
  "Painless Treatment Methods": "/facilities img/painless.webp",
  "Modern Dental Equipment": "/facilities img/equipment.webp",
  "Child Friendly Care": "/facilities img/care.webp",
  "Comfortable Waiting Area": "/facilities img/waiting.webp"
};

export const facilityDetails = facilities.map(([title, text, icon]) => ({
  slug: createSlug(title),
  title,
  summary: text,
  details: `${title} supports safer, cleaner and more comfortable dental visits for patients and families.`,
  paragraphs: [
    "The clinic environment is arranged to keep treatment flow smooth, hygienic and reassuring from arrival to completion.",
    "Each facility helps the team deliver modern dental care with better comfort, clear diagnosis and dependable patient support."
  ],
  image: facilityDetailImages[title] || images.clinic,
  icon,
  eyebrow: "Facility Details"
}));

export const transformations = [
  ["Smile Brightening", "Visible whitening improvement", "/transformations/diff1.jpg"],
  ["Tooth Restoration", "Natural-looking repair result", "/transformations/diff2.jpg"],
  ["Alignment Correction", "Cleaner and balanced smile", "/transformations/diff3.jpg"],
  ["Smile Makeover", "Confident cosmetic enhancement", "/transformations/diff4.jpg"],
  ["Complete Care Result", "Healthy smile transformation", "/transformations/diff5.jpg"]
];

