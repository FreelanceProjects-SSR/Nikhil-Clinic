import { Phone } from "lucide-react";
import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import DoctorProfile from "./components/DoctorProfile.jsx";
import Facilities from "./components/Facilities.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import LegalPage from "./components/LegalPage.jsx";
import Navbar from "./components/Navbar.jsx";
import Process from "./components/Process.jsx";
import Services from "./components/Services.jsx";
import TreatmentDetail from "./components/TreatmentDetail.jsx";
import { facilityDetails, serviceDetails, specialistTreatments } from "./data/siteData.js";

const normalizeHash = (value) => value || "#home";
const Careers = lazy(() => import("./components/Careers.jsx"));
const Testimonials = lazy(() => import("./components/Testimonials.jsx"));

function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91a9.86 9.86 0 0 0-2.91-7.01ZM12.05 20.15h-.01a8.26 8.26 0 0 1-4.21-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.24 8.24 0 0 1-1.26-4.38c0-4.56 3.71-8.27 8.28-8.27 2.21 0 4.29.86 5.85 2.43a8.22 8.22 0 0 1 2.43 5.86c-.01 4.56-3.72 8.27-8.29 8.27Zm4.54-6.19c-.25-.12-1.47-.73-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.38-1.73-.15-.25-.02-.38.11-.51.12-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

function App() {
  const [hash, setHash] = useState(() => normalizeHash(window.location.hash));
  const currentHashRef = useRef(normalizeHash(window.location.hash));
  const historyStackRef = useRef([normalizeHash(window.location.hash)]);
  const historyIndexRef = useRef(0);
  const navigationModeRef = useRef("push");
  const scrollPositionsRef = useRef({});
  const treatmentSlug = hash.startsWith("#treatment/") ? hash.replace("#treatment/", "") : "";
  const serviceSlug = hash.startsWith("#service/") ? hash.replace("#service/", "") : "";
  const facilitySlug = hash.startsWith("#facility/") ? hash.replace("#facility/", "") : "";
  const isAboutPage = hash === "#about";
  const isServicesPage = hash === "#services";
  const isFacilitiesPage = hash === "#facilities";
  const isReviewsPage = hash === "#reviews";
  const isContactPage = hash === "#contact";
  const isCareersPage = hash === "#careers";
  const isDoctorPage = hash === "#doctor/juliet";
  const isPrivacyPage = hash === "#privacy-policy";
  const isTermsPage = hash === "#terms-of-use";
  const selectedTreatment = useMemo(
    () => specialistTreatments.find((treatment) => treatment.slug === treatmentSlug),
    [treatmentSlug]
  );
  const selectedService = useMemo(
    () => serviceDetails.find((service) => service.slug === serviceSlug),
    [serviceSlug]
  );
  const selectedFacility = useMemo(
    () => facilityDetails.find((facility) => facility.slug === facilitySlug),
    [facilitySlug]
  );
  const selectedDetail = selectedTreatment || selectedService || selectedFacility;

  const handleHashChange = useCallback(() => {
    const previousHash = currentHashRef.current;
    const nextHash = normalizeHash(window.location.hash);
    const stack = historyStackRef.current;
    const currentIndex = historyIndexRef.current;

    scrollPositionsRef.current[previousHash] = window.scrollY;

    if (currentIndex > 0 && stack[currentIndex - 1] === nextHash) {
      historyIndexRef.current = currentIndex - 1;
      navigationModeRef.current = "restore";
    } else if (currentIndex < stack.length - 1 && stack[currentIndex + 1] === nextHash) {
      historyIndexRef.current = currentIndex + 1;
      navigationModeRef.current = "restore";
    } else {
      stack.splice(currentIndex + 1);
      stack.push(nextHash);
      historyIndexRef.current = stack.length - 1;
      navigationModeRef.current = "push";
    }

    currentHashRef.current = nextHash;
    setHash(nextHash);
  }, []);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "auto";
      }
    };
  }, [handleHashChange]);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const clearActiveCards = () => {
      document.querySelectorAll(".water-fill-card.mobile-fill-active").forEach((card) => {
        card.classList.remove("mobile-fill-active");
      });
    };

    const handleMobileCardTap = (event) => {
      if (!mobileQuery.matches) return;

      const card = event.target.closest?.(".water-fill-card");

      if (!card) {
        clearActiveCards();
        return;
      }

      clearActiveCards();
      card.classList.add("mobile-fill-active");
    };

    window.addEventListener("pointerup", handleMobileCardTap, { passive: true });
    window.addEventListener("hashchange", clearActiveCards);

    return () => {
      window.removeEventListener("pointerup", handleMobileCardTap);
      window.removeEventListener("hashchange", clearActiveCards);
    };
  }, []);

  useLayoutEffect(() => {
    if (navigationModeRef.current === "restore") {
      const savedTop = scrollPositionsRef.current[hash] ?? 0;
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: savedTop, behavior: "auto" });
      });
      return;
    }

    if (selectedDetail || isAboutPage || isServicesPage || isFacilitiesPage || isReviewsPage || isContactPage || isCareersPage || isDoctorPage || isPrivacyPage || isTermsPage) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [hash, selectedDetail, isAboutPage, isServicesPage, isFacilitiesPage, isReviewsPage, isContactPage, isCareersPage, isDoctorPage, isPrivacyPage, isTermsPage]);

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <Suspense fallback={null}>
      {selectedDetail ? (
        <TreatmentDetail treatment={selectedDetail} />
      ) : isDoctorPage ? (
        <DoctorProfile />
      ) : isPrivacyPage ? (
        <LegalPage type="privacy" />
      ) : isTermsPage ? (
        <LegalPage type="terms" />
      ) : isAboutPage ? (
        <main className="page-top">
          <About />
        </main>
      ) : isServicesPage ? (
        <main className="page-top">
          <Services />
        </main>
      ) : isFacilitiesPage ? (
        <main className="page-top">
          <Facilities />
        </main>
      ) : isReviewsPage ? (
        <main className="page-top">
          <Testimonials />
        </main>
      ) : isContactPage ? (
        <main className="page-top">
          <Contact />
        </main>
      ) : isCareersPage ? (
        <main className="page-top">
          <Careers />
        </main>
      ) : (
        <main>
          <Hero />
          <About />
          <Process />
        </main>
      )}
      </Suspense>
      <Footer />
      {!selectedDetail && (
        <>
          <a
            href="tel:+919876543210"
            className="fixed bottom-4 left-3 z-50 grid h-12 w-12 place-items-center rounded-full bg-dental-gold text-white shadow-glow transition duration-300 hover:-translate-y-1 hover:bg-dental-ink active:bg-dental-ink sm:bottom-5 sm:left-4 sm:h-14 sm:w-14"
            aria-label="Call clinic"
          >
            <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
          </a>
          <a
            href="https://wa.me/919876543210"
            className="fixed bottom-4 right-3 z-50 grid h-12 w-12 place-items-center rounded-full bg-dental-gold text-white shadow-glow transition duration-300 hover:-translate-y-1 hover:bg-dental-ink sm:bottom-5 sm:right-4 sm:h-14 sm:w-14"
            aria-label="WhatsApp clinic"
          >
            <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
          </a>
        </>
      )}
    </div>
  );
}

export default App;
