import { useEffect, useRef, useState } from "react";
import { TrendingUp, Users, Award, BookOpen, BarChart2, Heart } from "lucide-react";
// Import images
import impactImg1 from "@/assets/IMG_9534-768x512.jpg";
import impactImg2 from "@/assets/IMG_9510-768x512.jpg";
import impactImg3 from "@/assets/IMG_9258-768x512.jpg";
import impactImg4 from "@/assets/IMG_0895-768x512.jpg";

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

const enrolmentData = [
  { year: "2016", enrolled: 12, graduated: 0 },
  { year: "2017", enrolled: 20, graduated: 0 },
  { year: "2018", enrolled: 35, graduated: 0 },
  { year: "2019", enrolled: 48, graduated: 0 },
  { year: "2020", enrolled: 60, graduated: 0 },
  { year: "2021", enrolled: 70, graduated: 12 },
  { year: "2022", enrolled: 75, graduated: 20 },
  { year: "2023", enrolled: 80, graduated: 28 },
  { year: "2024", enrolled: 82, graduated: 35 },
];

const alumniResults = [
  { name: "Grade 9 – Karstveld Academy 2023", npa: "70–90%", national: "45–55%", highlight: true },
  { name: "Grade 10 Pass Rate", npa: "95%", national: "60%", highlight: false },
  { name: "Grade 11 Pass Rate", npa: "92%", national: "58%", highlight: false },
];

const impactStats = [
  { icon: Users, label: "Students taught since inception", value: 133, suffix: "+" },
  { icon: BookOpen, label: "Currently enrolled", value: 82, suffix: "" },
  { icon: Award, label: "Secondary school transition rate", value: 100, suffix: "%" },
  { icon: TrendingUp, label: "Expected improvement in graduation rates", value: 90, suffix: "%" },
  { icon: Heart, label: "Students on full scholarship", value: 100, suffix: "%" },
  { icon: BarChart2, label: "Primary school parents who completed primary", value: 7, suffix: "%" },
];

function StatBig({ icon: Icon, label, value, suffix, start }: any) {
  const count = useCountUp(value, 1800, start);
  return (
    <div className="bg-card rounded-2xl p-8 shadow-card border border-border text-center hover:border-secondary/50 transition-all duration-500 card-smooth group">
      <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 group-hover:scale-110 transition-all duration-300">
        <Icon className="w-7 h-7 text-secondary" />
      </div>
      <div className="font-serif font-black text-4xl text-primary mb-2 group-hover:text-secondary transition-colors duration-300">
        {count}{suffix}
      </div>
      <div className="text-sm text-muted-foreground font-medium">{label}</div>
    </div>
  );
}

export default function ImpactPage() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.2 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const maxEnrolled = Math.max(...enrolmentData.map((d) => d.enrolled));

  return (
    <main>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary font-bold text-xs uppercase tracking-widest rounded mb-4">
            Impact
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">The Difference We Make</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Real numbers, real lives changed. Nakayale is developing a credible, internationally recognised model for education for marginalised children in rural Africa.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section ref={statsRef} className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-primary mb-10 text-center">Enrolment & Outcomes</h2>
          <div className="mb-10 relative rounded-2xl overflow-hidden shadow-card border border-border group card-smooth">
            <img 
              src={impactImg1} 
              alt="Impact statistics" 
              className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {impactStats.map((s) => (
              <StatBig key={s.label} {...s} start={started} />
            ))}
          </div>
        </div>
      </section>

      {/* Enrolment chart */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-primary mb-3 text-center">Enrolment Growth Since 2016</h2>
          <p className="text-muted-foreground text-center mb-10">Year-by-year enrolment figures showing steady growth in our capacity to serve vulnerable children.</p>
          <div className="mb-10 relative rounded-2xl overflow-hidden shadow-card border border-border group card-smooth">
            <img 
              src={impactImg2} 
              alt="Enrolment growth" 
              className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>
          {/* Bar chart */}
          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <div className="flex items-end justify-between gap-2 h-48 mb-3">
              {enrolmentData.map((d) => (
                <div key={d.year} className="flex-1 flex flex-col items-center gap-1">
                  <div className="text-xs font-bold text-primary">{d.enrolled}</div>
                  <div
                    className="w-full rounded-t-md transition-all duration-1000 bg-primary hover:bg-secondary"
                    style={{ height: `${(d.enrolled / maxEnrolled) * 180}px` }}
                    title={`${d.year}: ${d.enrolled} enrolled`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between">
              {enrolmentData.map((d) => (
                <div key={d.year} className="flex-1 text-center text-xs text-muted-foreground">{d.year}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Academic Results table */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4 text-center">Academic Results vs National Average</h2>
          <p className="text-muted-foreground text-center mb-8">NPA students consistently outperform the national average — proof that the right environment and approach makes all the difference.</p>
          
          <div className="overflow-x-auto rounded-2xl shadow-card border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="text-left p-4 font-serif font-bold">Assessment</th>
                  <th className="text-center p-4 font-serif font-bold text-secondary">NPA Performance</th>
                  <th className="text-center p-4 font-serif font-bold">National Average</th>
                </tr>
              </thead>
              <tbody>
                {alumniResults.map((row, i) => (
                  <tr key={row.name} className={`${i % 2 === 0 ? "bg-card" : "bg-muted/30"} ${row.highlight ? "border-l-4 border-secondary" : ""}`}>
                    <td className="p-4 font-medium text-foreground">{row.name}</td>
                    <td className="p-4 text-center font-bold text-secondary text-base">{row.npa}</td>
                    <td className="p-4 text-center text-muted-foreground">{row.national}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 p-5 bg-secondary/10 rounded-xl border border-secondary/30">
            <p className="text-sm text-foreground font-medium">
              <strong>Key Result:</strong> After completing Grade 7 at Nakayale, our first cohort secured places at Karstveld Private Academy in Grootfontein. 
              One student achieved the <strong>highest grades in Grade 9</strong> at that school, while all others were among the top academic performers with averages of 70–90%.
            </p>
          </div>
        </div>
      </section>

      {/* Additional stats */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-secondary mb-10 text-center">Current Statistics</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { stat: "100%", desc: "Transition rate from elementary to high school" },
              { stat: "100%", desc: "Secondary school scholarship coverage for all graduates" },
              { stat: "100%", desc: "Graduates can manage a home garden and respect the environment" },
            ].map((item) => (
              <div key={item.stat + item.desc} className="text-center p-8 bg-primary-light/20 rounded-2xl border border-primary-foreground/10">
                <div className="font-serif font-black text-5xl text-secondary mb-3">{item.stat}</div>
                <div className="text-primary-foreground/80 text-sm leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Projects */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4">Community Projects — How We Give Back</h2>
          <div className="mb-8 relative rounded-2xl overflow-hidden shadow-card border border-border group card-smooth">
            <img 
              src={impactImg3} 
              alt="Community projects" 
              className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Nakayale's impact reaches far beyond the school walls. We provide support to other teachers in the region who often work in isolation, many under trees with no learning materials. We assist with basic physical resources, training, and support.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Communities and families have been inspired by the substantial transformation they witness in the children who attend the school. Nakayale is changing perceptions — showing that world-class education can happen in rural areas for marginalised communities.
          </p>
        </div>
      </section>
    </main>
  );
}
