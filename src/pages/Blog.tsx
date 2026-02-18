import slider1 from "@/assets/slider1.jpg";
import slider2 from "@/assets/slider2.jpg";
import slider3 from "@/assets/slider3.jpg";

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

const galleryImages = [
  { src: slider1, caption: "Nakayale Academy Campus, Etunda" },
  { src: slider2, caption: "Young learners in the classroom" },
  { src: slider3, caption: "Our students — proud and ready" },
];

export default function BlogPage() {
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
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-primary mb-8 text-center">Photo Gallery</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <div key={i} className="group relative rounded-2xl overflow-hidden shadow-card border border-border aspect-[4/3]">
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/50 transition-all duration-300 flex items-end">
                  <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-sm font-medium">{img.caption}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-primary mb-8 text-center">Latest News & Updates</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {news.map((item) => (
              <article key={item.title} className="bg-card rounded-2xl p-6 shadow-card border border-border hover:border-secondary/50 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-secondary/10 text-secondary-foreground text-xs font-bold rounded-full border border-secondary/20">
                    {item.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
                <h3 className="font-serif font-bold text-primary text-lg mb-2">{item.title}</h3>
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
          <div className="bg-card rounded-2xl p-8 shadow-card border border-border max-w-lg mx-auto">
            <h3 className="font-serif font-bold text-primary mb-4">Subscribe to Updates</h3>
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-primary text-primary-foreground font-bold rounded-lg hover:bg-primary-dark transition-colors text-sm whitespace-nowrap"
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
