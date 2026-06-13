import { useEffect, useState } from "react";

export default function useMobileSafeInView(ref) {
  const [hasEnteredView, setHasEnteredView] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    if (hasEnteredView) return undefined;

    const element = ref.current;
    if (!element) return undefined;

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setHasEnteredView(true);
            observer.disconnect();
          }
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
      );

      observer.observe(element);
      return () => observer.disconnect();
    }

    const checkVisibility = () => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

      if (rect.top < viewportHeight && rect.bottom > 0) {
        setHasEnteredView(true);
      }
    };

    checkVisibility();
    const fallbackTimer = window.setTimeout(checkVisibility, 300);

    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", checkVisibility);
    };
  }, [hasEnteredView, ref]);

  return hasEnteredView;
}
