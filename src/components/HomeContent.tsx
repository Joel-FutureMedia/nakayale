import { useEffect, useRef, useState } from "react";
import { BookOpen, Heart, Users, Sprout, Trophy, Shield } from "lucide-react";
// Import images from assets
import img1 from "@/assets/IMG_0025-1-768x512.jpg";
import img2 from "@/assets/IMG_0258-1-768x512.jpg";
import img3 from "@/assets/IMG_0504-1-768x512.jpg";
import img4 from "@/assets/IMG_0589-1-768x512.jpg";
import img5 from "@/assets/IMG_0652-1-768x512.jpg";
import img6 from "@/assets/IMG_0667-1-768x512.jpg";
import img7 from "@/assets/IMG_0709-1-768x512.jpg";
import img8 from "@/assets/IMG_0798-1-768x512.jpg";
import img9 from "@/assets/IMG_1493-768x512.jpg";
import img10 from "@/assets/IMG_7917-768x512.jpg";
import img11 from "@/assets/IMG_8235-768x512.jpg";
import img12 from "@/assets/IMG_9258-768x512.jpg";
import img13 from "@/assets/N_25-768x512.jpg";
import img14 from "@/assets/N_30-768x512.jpg";
import img15 from "@/assets/nice-hall-768x509.jpg";

const stats = [
  { value: 133, suffix: "+", label: "Students taught since 2016", icon: Users },
  { value: 82, suffix: "", label: "Currently enrolled", icon: BookOpen },
  { value: 100, suffix: "%", label: "Free scholarships for all", icon: Trophy },
  { value: 90, suffix: "%", label: "Expected improvement in graduation", icon: Shield },
];

const services = [
  {
    icon: BookOpen,
    title: "Free Education & Boarding",
    desc: "Grade 0–7 education with full boarding facilities, ensuring children from remote areas have constant access to quality schooling.",
  },
  {
    icon: Heart,
    title: "Holistic Support",
    desc: "Nutrition, medical care, mental health support, clothing, and emotional well-being — we care for the whole child.",
  },
  {
    icon: Sprout,
    title: "Agricultural Training",
    desc: "Learners grow and sell vegetables in a self-sustaining initiative that funds the school and teaches real-life skills.",
  },
  {
    icon: Users,
    title: "Long-Term Alumni Support",
    desc: "We continue supporting graduates as they transition to secondary schools on 100% full scholarship.",
  },
  {
    icon: Trophy,
    title: "Academic Excellence",
    desc: "A 1:15-20 teacher-student ratio with individualised learning, resulting in 70–90% average grades in secondary school.",
  },
  {
    icon: Shield,
    title: "Safe Environment",
    desc: "24-hour security, safe dormitories, and a nurturing community that protects every child.",
  },
];

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration, start]);
  return count;
}

function StatCard({ value, suffix, label, icon: Icon, start }: any) {
  const count = useCountUp(value, 1800, start);
  return (
    <div className="flex flex-col items-center text-center p-6">
      <div className="w-14 h-14 rounded-full bg-secondary/20 flex items-center justify-center mb-3 pulse-glow">
        <Icon className="w-7 h-7 text-secondary" />
      </div>
      <div className="text-4xl font-serif font-black text-secondary mb-1">
        {count}{suffix}
      </div>
      <div className="text-sm text-primary-foreground/80 font-medium">{label}</div>
    </div>
  );
}

export default function HomeContent() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Stats banner */}
      <div ref={statsRef} className="relative bg-primary text-primary-foreground py-12 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src={img11} 
            alt="Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative max-w-6xl mx-auto px-4 z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-primary-foreground/20">
            {stats.map((s, i) => (
              <StatCard key={i} {...s} start={started} />
            ))}
          </div>
        </div>
      </div>

      {/* About intro section */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary-foreground font-bold text-xs uppercase tracking-widest rounded mb-4 border border-secondary/30">
                Who We Are
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6 leading-tight">
                Not Just a School —<br />An Incubator of Hope
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Nakayale Private Academy is the only facility in a remote region of Namibia that takes seriously neglected children without access to education, healthcare, clean water, and proper feeding.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Founded in 2016, we provide full scholarships for children from grades 0 to 7, equipping them with academic, leadership, and business skills to unleash their talents and reach their full potential.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="/about" className="px-6 py-3 bg-primary text-primary-foreground font-bold rounded text-sm hover:bg-primary-dark transition-colors">
                  Our Story
                </a>
                <a href="/admissions" className="px-6 py-3 bg-secondary text-secondary-foreground font-bold rounded text-sm hover:bg-secondary-dark transition-colors">
                  Apply Now
                </a>
              </div>
            </div>
            <div className="relative group">
              <div className="rounded-2xl overflow-hidden shadow-card border-4 border-secondary/20 group-hover:border-secondary/40 transition-all duration-500 card-smooth">
                <img 
                  src={img1} 
                  alt="Nakayale Academy campus" 
                  className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-secondary text-secondary-foreground p-5 rounded-xl shadow-lg transform group-hover:scale-110 group-hover:shadow-xl transition-all duration-500">
                <div className="font-serif font-black text-3xl">2016</div>
                <div className="text-xs font-bold uppercase tracking-wider">Founded</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services/What we offer */}
      <section className="py-16 md:py-20 bg-muted/50 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary-foreground font-bold text-xs uppercase tracking-widest rounded mb-4 border border-secondary/30">
              What We Offer
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
              A Complete Environment for Growth
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => {
              const serviceImages = [img2, img3, img4, img5, img6, img7];
              return (
                <div key={i} className="bg-card rounded-xl overflow-hidden shadow-card border border-border hover:border-secondary/50 transition-all duration-500 group hover:shadow-2xl card-smooth">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={serviceImages[i]} 
                      alt={s.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-4 right-4 w-12 h-12 rounded-lg bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <s.icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors duration-300" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif font-bold text-primary text-lg mb-2 group-hover:text-secondary transition-colors duration-300">{s.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dream/Vision quote */}
      <section className="relative py-16 md:py-20 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={img8} 
            alt="Students at Nakayale" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center text-primary-foreground z-10">
          <div className="text-secondary text-5xl font-serif mb-4">"</div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 leading-relaxed text-white">
            We dream of a world where all children have access to an education that will level the playing field and give them equal opportunities in life.
          </h2>
          <p className="text-primary-foreground/90 font-medium">— Our Dream, Nakayale Private Academy</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative rounded-2xl overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-500 card-smooth">
              <div className="absolute inset-0">
                <img 
                  src={img9} 
                  alt="Students learning" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-secondary/95 group-hover:bg-secondary/90 transition-all duration-500" />
              </div>
              <div className="relative p-8 text-secondary-foreground flex flex-col gap-4 z-10">
                <h3 className="font-serif text-2xl font-bold">Ready to Enrol a Child?</h3>
                <p className="leading-relaxed opacity-90">
                  Education at Nakayale is 100% free. Fill out the application form and give a child the future they deserve.
                </p>
                <a href="/admissions" className="self-start px-6 py-3 bg-primary text-primary-foreground font-bold rounded hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  Go to Admissions
                </a>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-500 card-smooth">
              <div className="absolute inset-0">
                <img 
                  src={img10} 
                  alt="Partnership" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-primary/95 group-hover:bg-primary/90 transition-all duration-500" />
              </div>
              <div className="relative p-8 text-primary-foreground flex flex-col gap-4 z-10">
                <h3 className="font-serif text-2xl font-bold text-secondary">Become a Partner</h3>
                <p className="leading-relaxed opacity-90">
                  Your support changes lives. Join our growing family of partners and help us provide a future for Namibia's most vulnerable children.
                </p>
                <a href="/partner" className="self-start px-6 py-3 bg-secondary text-secondary-foreground font-bold rounded hover:bg-secondary-dark transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  Partner With Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
