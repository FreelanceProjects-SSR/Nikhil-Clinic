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
        className="fixed bottom-5 left-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-sky-500 text-white shadow-glow transition hover:-translate-y-1"
        aria-label="Call clinic"
      >
        <Phone className="h-6 w-6" />
      </a>
      <a
        href="https://wa.me/919876543210"
        className="fixed bottom-5 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-glow transition hover:-translate-y-1"
        aria-label="WhatsApp clinic"
      >
        <span className="text-2xl font-black">W</span>
      </a>
    </div>
  );
}

export default App;
