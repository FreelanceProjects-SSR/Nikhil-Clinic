import { useInView } from "framer-motion";
import { useEffect, useState } from "react";

export default function useMobileSafeInView(ref) {
  const isInView = useInView(ref, { once: true, margin: "0px 0px -10% 0px", amount: 0.1 });
  const [hasEnteredView, setHasEnteredView] = useState(false);

  useEffect(() => {
    if (isInView) {
      setHasEnteredView(true);
    }
  }, [isInView]);

  useEffect(() => {
    if (hasEnteredView) return undefined;

    const checkVisibility = () => {
      const element = ref.current;
      if (!element) return;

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
