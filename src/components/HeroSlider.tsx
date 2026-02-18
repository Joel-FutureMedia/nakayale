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

export const partners = [
  { src: b2gold, alt: "B2Gold Namibia", name: "B2Gold Namibia" },
  { src: fnb, alt: "FNB Namibia", name: "FNB" },
  { src: rossing, alt: "The Rössing Foundation", name: "The Rössing Foundation" },
  { src: westair, alt: "Westair", name: "Westair" },
  { src: cmb, alt: "CMB.Tech", name: "CMB.Tech" },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const TRANSITION_DURATION = 600; // 600ms transition speed
  const SLIDE_DISPLAY_TIME = 3000; // 3000ms (3 seconds) - slide stays on screen for 3 seconds
  // Each slide displays for 3 seconds, then transitions to next slide

  // Start timer immediately on mount
  useEffect(() => {
    if (!paused) {
      timerRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
      }, SLIDE_DISPLAY_TIME);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []); // Run once on mount

  const goTo = (index: number) => {
    setCurrent(index);
  };

  const next = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Handle pause/resume
  useEffect(() => {
    if (paused) {
      // Pause: clear the timer
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    } else {
      // Resume: start the timer if it's not already running
      if (!timerRef.current) {
        timerRef.current = setInterval(() => {
          setCurrent((prev) => (prev + 1) % slides.length);
        }, SLIDE_DISPLAY_TIME);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [paused]); // Only depend on paused

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "70vh", minHeight: "400px", maxHeight: "600px" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides Container */}
      <div 
        className="relative w-full h-full"
        style={{ 
          display: 'flex',
          transform: `translateX(-${current * 100}%)`, 
          transition: `transform ${TRANSITION_DURATION}ms ease-in-out`,
          willChange: 'transform'
        }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-full h-full relative"
          >
            <img
              src={slide.image}
              alt={slide.headline}
              className="w-full h-full object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />
            {/* Gold bar at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-secondary" />

            {/* Content */}
            <div className={`absolute inset-0 flex flex-col justify-center z-20 ${i === current ? "slide-in" : ""}`}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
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
          </div>
        ))}
      </div>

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
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all rounded-full ${i === current ? "w-8 h-2.5 bg-secondary" : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
