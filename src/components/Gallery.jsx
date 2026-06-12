import { galleryImages } from "../data/siteData.js";
import SectionHeader from "./SectionHeader.jsx";

export default function Gallery() {
  return (
    <section id="gallery" className="section-pad bg-dental-cream">
      <div className="container-page">
        <SectionHeader
          eyebrow="Clinic Gallery"
          title="Dental clinic moments and happy smiles"
          text="A clean mix of dental clinic photos, treatment spaces, smiling families and patient-friendly moments."
        />
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-4">
          {galleryImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt="Dental clinic, patient care and smiling people"
              loading="lazy"
              decoding="async"
              className={`mb-4 w-full break-inside-avoid rounded-2xl object-cover shadow-soft sm:rounded-3xl ${index % 3 === 0 ? "aspect-[4/5]" : "aspect-square"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
