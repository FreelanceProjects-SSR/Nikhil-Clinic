import { Phone } from "lucide-react";
import About from "./components/About.jsx";
import BeforeAfter from "./components/BeforeAfter.jsx";
import Contact from "./components/Contact.jsx";
import Facilities from "./components/Facilities.jsx";
import Footer from "./components/Footer.jsx";
import Gallery from "./components/Gallery.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Process from "./components/Process.jsx";
import Services from "./components/Services.jsx";
import Testimonials from "./components/Testimonials.jsx";

function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91a9.86 9.86 0 0 0-2.91-7.01ZM12.05 20.15h-.01a8.26 8.26 0 0 1-4.21-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.24 8.24 0 0 1-1.26-4.38c0-4.56 3.71-8.27 8.28-8.27 2.21 0 4.29.86 5.85 2.43a8.22 8.22 0 0 1 2.43 5.86c-.01 4.56-3.72 8.27-8.29 8.27Zm4.54-6.19c-.25-.12-1.47-.73-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.38-1.73-.15-.25-.02-.38.11-.51.12-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

function App() {
  return (
    <div className="min-h-screen overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Facilities />
        <BeforeAfter />
        <Gallery />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <a
        href="tel:+919876543210"
        className="fixed bottom-5 left-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-dental-gold text-white shadow-glow transition hover:-translate-y-1"
        aria-label="Call clinic"
      >
        <Phone className="h-6 w-6" />
      </a>
      <a
        href="https://wa.me/919876543210"
        className="fixed bottom-5 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-dental-ink text-white shadow-glow transition hover:-translate-y-1"
        aria-label="WhatsApp clinic"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}

export default App;
