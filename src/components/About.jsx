import { ChevronsLeftRight } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { images } from "../data/siteData.js";
import useMobileSafeInView from "../hooks/useMobileSafeInView.js";
import SectionHeader from "./SectionHeader.jsx";

const stats = [
  { value: 2, label: "Clean operating rooms" },
  { label: "Sterilization room" }
];

function CountUpNumber({ value, suffix = "", pad = false }) {
  const ref = useRef(null);
  const shouldCount = useMobileSafeInView(ref);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldCount) return undefined;

    if (window.matchMedia("(max-width: 767px)").matches) {
      setCount(value);
      return undefined;
    }

    const duration = value >= 1000 ? 1600 : 950;
    let animationFrame;
    let startTime;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easedProgress * value));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = window.requestAnimationFrame(animate);

    return () => window.cancelAnimationFrame(animationFrame);
  }, [shouldCount, value]);

  const displayValue = pad ? String(count).padStart(2, "0") : count.toLocaleString("en-IN");

  return <span ref={ref} className="inline-block tabular-nums">{displayValue}{suffix}</span>;
}

function About() {
  const sliderFrameRef = useRef(null);
  const sliderValueRef = useRef(50);
  const afterLayerRef = useRef(null);
  const afterImageRef = useRef(null);
  const dividerRef = useRef(null);
  const beforeLabelRef = useRef(null);
  const afterLabelRef = useRef(null);

  useEffect(() => {
    return () => {
      if (sliderFrameRef.current) {
        window.cancelAnimationFrame(sliderFrameRef.current);
      }
    };
  }, []);

  const updateSlider = (nextValue) => {
    const value = Math.max(0, Math.min(100, Number(nextValue)));
    sliderValueRef.current = value;

    if (sliderFrameRef.current) return;

    sliderFrameRef.current = window.requestAnimationFrame(() => {
      const slider = sliderValueRef.current;

      if (afterLayerRef.current) {
        afterLayerRef.current.style.transform = `translate3d(${slider}%, 0, 0)`;
      }

      if (afterImageRef.current) {
        afterImageRef.current.style.transform = `translate3d(-${slider}%, 0, 0)`;
      }

      if (dividerRef.current) {
        dividerRef.current.style.left = `${slider}%`;
      }

      if (beforeLabelRef.current) {
        beforeLabelRef.current.textContent = `${slider}% Untreated`;
      }

      if (afterLabelRef.current) {
        afterLabelRef.current.textContent = `${100 - slider}% Whitening`;
      }

      sliderFrameRef.current = null;
    });
  };

  return (
    <section id="about" className="section-pad bg-white">
      <div className="container-page">
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[images.clinic, images.chair, images.dentist].map((image, index) => (
              <img
                key={image}
                src={image}
                alt="Modern dental clinic"
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                width={index === 0 ? "900" : "600"}
                height="600"
                className={`h-full min-h-36 rounded-2xl object-cover shadow-soft sm:min-h-48 sm:rounded-3xl ${index === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"}`}
              />
            ))}
          </div>
          <div>
            <SectionHeader
              centered={false}
              eyebrow="About Clinic"
              title="Modern dental care built for families in Tenkasi"
              text="Our newly built dental clinic in Kuthukalvalasai, Tenkasi provides complete dental care for all teeth and gum related problems. From regular checkups to advanced treatments, we offer safe, clean, modern and patient-friendly dental services for children, adults and senior citizens."
            />
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {stats.map(({ value, label, suffix, pad }) => (
                <div
                  key={label}
                  className="water-fill-card touch-fill-card group flex min-h-28 flex-col items-center justify-center rounded-2xl border-2 border-dental-honey/35 bg-white/85 p-5 text-center shadow-soft transition duration-300 hover:-translate-y-2 hover:border-dental-gold hover:shadow-glow sm:min-h-32 sm:rounded-3xl sm:p-6"
                >
                  {typeof value === "number" && (
                    <p className="touch-fill-text relative z-10 text-2xl font-black text-dental-gold transition duration-300 group-hover:text-white group-active:text-white sm:text-3xl">
                      <CountUpNumber value={value} suffix={suffix} pad={pad} />
                    </p>
                  )}
                  <p className={`touch-fill-text relative z-10 ${typeof value === "number" ? "mt-2" : ""} text-base font-black leading-snug text-dental-ink transition duration-300 group-hover:text-white group-active:text-white sm:text-lg`}>
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-4xl sm:mt-12">
          <div className="mb-6 text-center">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-dental-gold sm:text-sm sm:tracking-[0.28em]">Smile Makeover</p>
            <h2 className="mt-3 text-2xl font-black leading-tight text-dental-ink sm:text-4xl">
              Teeth Whitening Results
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm font-semibold leading-7 text-stone-600 sm:text-base">
              Drag the slider to compare untreated teeth with professionally whitened teeth.
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-dental-honey/20 bg-gradient-to-br from-white via-dental-pearl to-dental-cream p-2 shadow-glow sm:rounded-[2rem] sm:p-3">
            <div className="relative aspect-[4/3] min-h-56 overflow-hidden rounded-2xl bg-white shadow-soft sm:aspect-[16/8] sm:min-h-72 sm:rounded-3xl lg:aspect-[16/6.5] lg:min-h-0">
              <img
                src="/optimized/teeth-before-desktop.webp"
                srcSet="/optimized/teeth-before-mobile.webp 640w, /optimized/teeth-before-desktop.webp 1100w"
                sizes="(max-width: 767px) 100vw, 1100px"
                alt="Untreated yellow-stained teeth before whitening"
                loading="lazy"
                decoding="async"
                width="1100"
                height="734"
                className="absolute inset-0 h-full w-full rounded-3xl object-cover object-center"
              />
              <div
                ref={afterLayerRef}
                className="absolute inset-0 overflow-hidden rounded-3xl"
                style={{ transform: "translate3d(50%, 0, 0)", willChange: "transform" }}
              >
                <img
                  ref={afterImageRef}
                  src="/optimized/teeth-after-desktop.webp"
                  srcSet="/optimized/teeth-after-mobile.webp 640w, /optimized/teeth-after-desktop.webp 1100w"
                  sizes="(max-width: 767px) 100vw, 1100px"
                  alt="Professionally whitened teeth after treatment"
                  loading="lazy"
                  decoding="async"
                  width="1100"
                  height="734"
                  className="h-full w-full max-w-none rounded-3xl object-cover object-center"
                  style={{ transform: "translate3d(-50%, 0, 0)", willChange: "transform" }}
                />
              </div>

              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-between p-3 sm:p-5">
                <span className="rounded-full bg-dental-ink/80 px-4 py-2 text-[0.65rem] font-black uppercase tracking-[0.22em] text-white shadow-soft sm:text-xs">
                  Before
                </span>
                <span className="rounded-full bg-dental-gold px-4 py-2 text-[0.65rem] font-black uppercase tracking-[0.22em] text-white shadow-soft sm:text-xs">
                  After
                </span>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-between bg-gradient-to-t from-dental-ink/70 to-transparent p-3 pt-12 sm:p-5 sm:pt-16">
                <span ref={beforeLabelRef} className="rounded-full bg-white/95 px-3 py-2 text-[0.68rem] font-black text-dental-ink shadow-soft sm:text-sm">
                  50% Untreated
                </span>
                <span ref={afterLabelRef} className="rounded-full bg-white/95 px-3 py-2 text-[0.68rem] font-black text-dental-gold shadow-soft sm:text-sm">
                  50% Whitening
                </span>
              </div>

              <div
                ref={dividerRef}
                className="pointer-events-none absolute inset-y-0 z-30 w-1 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(47,36,18,0.15),0_0_28px_rgba(255,255,255,0.95)]"
                style={{ left: "50%", willChange: "left" }}
              >
                <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-dental-gold text-white shadow-glow transition duration-200 ease-out hover:scale-110 active:scale-95 sm:h-16 sm:w-16">
                  <ChevronsLeftRight className="h-6 w-6 sm:h-7 sm:w-7" />
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                defaultValue="50"
                onInput={(event) => updateSlider(event.target.value)}
                onChange={(event) => updateSlider(event.target.value)}
                className="absolute inset-0 z-40 h-full w-full cursor-ew-resize opacity-0"
                style={{ touchAction: "pan-y" }}
                aria-label="Drag to compare untreated teeth with professionally whitened teeth"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(About);
