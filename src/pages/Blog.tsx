import { useState, useEffect } from "react";
import { X, ZoomIn } from "lucide-react";
// Import all images from blog folder
import img1 from "@/assets/blog/dx-768x509.jpg";
import img2 from "@/assets/blog/IMG_0025-1-768x512.jpg";
import img3 from "@/assets/blog/IMG_0258-1-768x512.jpg";
import img4 from "@/assets/blog/IMG_0504-1-768x512.jpg";
import img5 from "@/assets/blog/IMG_0589-1-768x512.jpg";
import img6 from "@/assets/blog/IMG_0652-1-768x512.jpg";
import img7 from "@/assets/blog/IMG_0667-1-768x512.jpg";
import img8 from "@/assets/blog/IMG_0709-1-768x512.jpg";
import img9 from "@/assets/blog/IMG_0798-1-768x512.jpg";
import img10 from "@/assets/blog/IMG_0895-768x512.jpg";
import img11 from "@/assets/blog/IMG_1493-768x512.jpg";
import img12 from "@/assets/blog/IMG_1499-768x512.jpg";
import img13 from "@/assets/blog/IMG_7917-768x512.jpg";
import img14 from "@/assets/blog/IMG_7927-768x512.jpg";
import img15 from "@/assets/blog/IMG_8235-768x512.jpg";
import img16 from "@/assets/blog/IMG_8372-768x512.jpg";
import img17 from "@/assets/blog/IMG_8373-768x512.jpg";
import img18 from "@/assets/blog/IMG_9258-768x512.jpg";
import img19 from "@/assets/blog/IMG_9447-768x512.jpg";
import img20 from "@/assets/blog/IMG_9510-768x512.jpg";
import img21 from "@/assets/blog/IMG_9534-768x512.jpg";
import img22 from "@/assets/blog/IMG_9734-768x512.jpg";
import img23 from "@/assets/blog/IMG_9768-768x512.jpg";
import img24 from "@/assets/blog/IMG_9786-768x512.webp";
import img25 from "@/assets/blog/IMG_9962-768x512.jpg";
import img26 from "@/assets/blog/N_150-768x512.jpg";
import img27 from "@/assets/blog/N_25-768x512.jpg";
import img28 from "@/assets/blog/N_30-768x512.jpg";
import img29 from "@/assets/blog/N_36-768x512.jpg";
import img30 from "@/assets/blog/nice-hall-768x509.jpg";

const galleryImages = [
  { src: img1, alt: "Nakayale Academy" },
  { src: img2, alt: "Students learning" },
  { src: img3, alt: "Campus activities" },
  { src: img4, alt: "Classroom moments" },
  { src: img5, alt: "Student life" },
  { src: img6, alt: "Education at Nakayale" },
  { src: img7, alt: "School activities" },
  { src: img8, alt: "Learning environment" },
  { src: img9, alt: "Academy campus" },
  { src: img10, alt: "Students and teachers" },
  { src: img11, alt: "School community" },
  { src: img12, alt: "Nakayale moments" },
  { src: img13, alt: "Educational activities" },
  { src: img14, alt: "Student engagement" },
  { src: img15, alt: "School life" },
  { src: img16, alt: "Campus views" },
  { src: img17, alt: "Learning together" },
  { src: img18, alt: "School events" },
  { src: img19, alt: "Academy life" },
  { src: img20, alt: "Student activities" },
  { src: img21, alt: "Nakayale community" },
  { src: img22, alt: "Education excellence" },
  { src: img23, alt: "School moments" },
  { src: img24, alt: "Academy highlights" },
  { src: img25, alt: "Student success" },
  { src: img26, alt: "Nakayale Academy" },
  { src: img27, alt: "School activities" },
  { src: img28, alt: "Learning experiences" },
  { src: img29, alt: "Campus life" },
  { src: img30, alt: "Nakayale hall" },
];

const news = [
  {
    date: "February 2025",
    title: "Nakayale Celebrates Record Enrolment",
    excerpt: "With 82 students now enrolled, Nakayale Private Academy continues to grow its capacity to serve Namibia's most vulnerable children.",
    category: "News",
  },
  {
    date: "December 2024",
    title: "Alumni Excel in Grade 11 Exams",
    excerpt: "Our second cohort of alumni have achieved exceptional results in their Grade 11 examinations, maintaining averages between 72% and 90%.",
    category: "Academic Results",
  },
  {
    date: "October 2024",
    title: "New Computer Lab Opened Thanks to B2Gold",
    excerpt: "B2Gold Namibia's generous sponsorship has enabled us to open a fully-equipped computer lab, bringing STEM education to our learners.",
    category: "Facilities",
  },
  {
    date: "August 2024",
    title: "Nakayale Students Win Regional Debate Competition",
    excerpt: "Our debate club students brought home first place at the regional inter-schools debate competition — a first for the Academy.",
    category: "Achievements",
  },
];

export default function BlogPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "unset";
  };

  const navigateImage = (direction: "prev" | "next") => {
    if (selectedImage === null) return;
    if (direction === "next") {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    } else {
      setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        setSelectedImage((prev) => prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null);
      } else if (e.key === "ArrowRight") {
        setSelectedImage((prev) => prev !== null ? (prev + 1) % galleryImages.length : null);
      }
    };

    if (selectedImage !== null) {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [selectedImage]);

  return (
    <main>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary font-bold text-xs uppercase tracking-widest rounded mb-4">
            Blog & Gallery
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">Stories of Impact</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Follow the latest news, achievements, and moments from the Nakayale Private Academy community.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">Photo Gallery</h2>
            <p className="text-muted-foreground text-lg">Explore moments from our vibrant school community</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="group relative rounded-xl overflow-hidden shadow-lg border border-border aspect-[4/3] cursor-pointer card-smooth animate-in fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => openLightbox(index)}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                  onLoad={() => setIsLoading(false)}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                    <ZoomIn className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <p className="text-sm font-medium drop-shadow-lg">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-secondary transition-colors duration-300 z-30 bg-black/50 rounded-full p-2 hover:bg-black/70"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage("prev");
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-secondary transition-colors duration-300 z-30 bg-black/50 rounded-full p-3 hover:bg-black/70"
            aria-label="Previous"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage("next");
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-secondary transition-colors duration-300 z-30 bg-black/50 rounded-full p-3 hover:bg-black/70"
            aria-label="Next"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div
            className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-in zoom-in duration-300"
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-sm text-white px-6 py-3 rounded-lg">
              <p className="text-sm font-medium">{galleryImages[selectedImage].alt}</p>
              <p className="text-xs text-white/70 mt-1">
                {selectedImage + 1} / {galleryImages.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Latest News */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-primary mb-8 text-center">Latest News & Updates</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {news.map((item, index) => (
              <article
                key={item.title}
                className="bg-card rounded-2xl p-6 shadow-card border border-border hover:border-secondary/50 transition-all duration-500 card-smooth animate-in fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-secondary/10 text-secondary-foreground text-xs font-bold rounded-full border border-secondary/20">
                    {item.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
                <h3 className="font-serif font-bold text-primary text-lg mb-2 group-hover:text-secondary transition-colors duration-300">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletters */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4">Newsletters</h2>
          <p className="text-muted-foreground mb-8">Stay connected with the Nakayale community. Subscribe to receive our quarterly newsletter.</p>
          <div className="bg-card rounded-2xl p-8 shadow-card border border-border max-w-lg mx-auto card-smooth">
            <h3 className="font-serif font-bold text-primary mb-4">Subscribe to Updates</h3>
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary transition-all duration-300"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-primary text-primary-foreground font-bold rounded-lg hover:bg-primary-dark transition-all duration-300 text-sm whitespace-nowrap hover:scale-105"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-muted-foreground mt-3">We respect your privacy. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
