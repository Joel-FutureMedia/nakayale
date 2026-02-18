import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import slider1 from "@/assets/slider1.jpg";
import slider2 from "@/assets/slider2.jpg";
import slider3 from "@/assets/slider3.jpg";
import rossing from "@/assets/rossing-logo.png";
import fnb from "@/assets/fnb-logo.jpg";
import westair from "@/assets/westair-logo.jpg";
import cmb from "@/assets/cmb-logo.jpg";
import b2gold from "@/assets/b2gold-logo.jpg";

const slides = [
  {
    image: slider1,
    badge: "Est. 2016 · Etunda, Namibia",
    headline: "Building Futures, One Child at a Time",
    subtext:
      "Nakayale Private Academy provides free, world-class education, boarding, and holistic care to orphaned and marginalized children in Namibia's remote Omusati region.",
    cta1: { label: "Apply for Admission", href: "/admissions" },
    cta2: { label: "Partner With Us", href: "/partner" },
  },
  {
    image: slider2,
    badge: "Grade 0–7 · 100% Free",
    headline: "Where Every Child Deserves a Chance",
    subtext:
      "From classrooms to dormitories, we provide a safe, nurturing home with nutritious meals, medical care, sports, arts, and a learner-centred education in a 1:15–20 teacher ratio.",
    cta1: { label: "Apply for Admission", href: "/admissions" },
    cta2: { label: "Partner With Us", href: "/partner" },
  },
  {
    image: slider3,
    badge: "Etunda's Trusted Education Leader",
    headline: "Rewriting Stories, Transforming Communities",
    subtext:
      "Our students consistently achieve 70–90% averages in secondary school. 100% of our graduates transition to high school on full scholarship — proof that the right education changes everything.",
    cta1: { label: "Apply for Admission", href: "/admissions" },
    cta2: { label: "Partner With Us", href: "/partner" },
  },
];

const partners = [
  { src: b2gold, alt: "B2Gold Namibia", name: "B2Gold Namibia" },
  { src: fnb, alt: "FNB Namibia", name: "FNB" },
  { src: rossing, alt: "The Rössing Foundation", name: "The Rössing Foundation" },
  { src: westair, alt: "Westair", name: "Westair" },
  { src: cmb, alt: "CMB.Tech", name: "CMB.Tech" },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (index: number) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(index);
    setTimeout(() => setAnimating(false), 700);
  };

  const next = () => goTo((current + 1) % slides.length);
  const prev = () => goTo((current - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, 6000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [current, paused]);

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "100vh", minHeight: "600px", maxHeight: "900px" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        >
          <img
            src={slide.image}
            alt={slide.headline}
            className={`w-full h-full object-cover ${i === current ? "kenburns" : ""}`}
            loading={i === 0 ? "eager" : "lazy"}
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 hero-overlay" />
          {/* Gold bar at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-secondary" />

          {/* Content */}
          <div className={`absolute inset-0 flex flex-col justify-center z-20 px-6 md:px-12 lg:px-20 ${i === current ? "slide-in" : ""}`}>
            <div className="max-w-3xl">
              <div className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-bold rounded uppercase tracking-widest mb-4">
                {slide.badge}
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4 text-shadow">
                {slide.headline}
              </h1>
              <p className="text-white/90 text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-2xl text-shadow">
                {slide.subtext}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to={slide.cta1.href}
                  className="px-6 py-3 bg-secondary text-secondary-foreground font-bold rounded text-sm sm:text-base hover:bg-secondary-dark transition-all transform hover:scale-105 shadow-lg"
                >
                  {slide.cta1.label}
                </Link>
                <Link
                  to={slide.cta2.href}
                  className="px-6 py-3 bg-transparent border-2 border-white text-white font-bold rounded text-sm sm:text-base hover:bg-white hover:text-primary transition-all transform hover:scale-105 flex items-center gap-2"
                >
                  {slide.cta2.label} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white/20 hover:bg-white/40 backdrop-blur-sm border border-white/30 rounded-full text-white transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white/20 hover:bg-white/40 backdrop-blur-sm border border-white/30 rounded-full text-white transition-all"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 flex gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all rounded-full ${i === current ? "w-8 h-2.5 bg-secondary" : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Partners bar - positioned above the bottom */}
      <div className="absolute bottom-28 left-0 right-0 z-30 bg-white/95 backdrop-blur-sm border-t-4 border-secondary shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <span className="text-primary font-bold text-xs uppercase tracking-widest whitespace-nowrap flex-shrink-0">
              Our Partners:
            </span>
            <div className="flex items-center justify-center sm:justify-start gap-6 sm:gap-10 flex-wrap">
              {partners.map((p) => (
                <div key={p.name} className="flex-shrink-0">
                  <img
                    src={p.src}
                    alt={p.alt}
                    className="h-10 sm:h-14 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
                    title={p.name}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
