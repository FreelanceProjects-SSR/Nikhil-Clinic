import { galleryImages } from "../data/siteData.js";
import SectionHeader from "./SectionHeader.jsx";

export default function Gallery() {
  return (
    <section id="gallery" className="section-pad bg-dental-cream">
      <div className="container-page">
        <SectionHeader
          eyebrow="Patient Smiles"
          title="Bright smiles, happy families and confident visits"
          text="A colorful smile wall gives the clinic a warm, human feel across mobile and desktop."
        />
        <div className="columns-2 gap-4 sm:columns-3 lg:columns-4">
          {galleryImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt="Smiling patient"
              className={`mb-4 w-full break-inside-avoid rounded-3xl object-cover shadow-soft ${index % 3 === 0 ? "aspect-[4/5]" : "aspect-square"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
