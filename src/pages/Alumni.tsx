import { GraduationCap, Users, BookOpen, ArrowRight, Star } from "lucide-react";
// Import images
import alumniImg1 from "@/assets/IMG_8373-768x512.jpg";
import alumniImg2 from "@/assets/IMG_8235-768x512.jpg";
import alumniImg3 from "@/assets/N_25-768x512.jpg";
import alumniImg4 from "@/assets/N_30-768x512.jpg";

const alumniProgress = [
  { name: "Cohort 2022 (Grade 9)", school: "Karstveld Private Academy", achievement: "Highest grade in Grade 9 — top performers overall", avg: "70–90%" },
  { name: "Cohort 2023 (Grade 10)", school: "Karstveld Private Academy", achievement: "All students in top academic tier", avg: "75–88%" },
  { name: "Cohort 2024 (Grade 11)", school: "Multiple Partner Schools", achievement: "100% pass rate, leaders in their schools", avg: "72–90%" },
];

export default function AlumniPage() {
  return (
    <main>
      <section className="bg-primary text-primary-foreground py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary font-bold text-xs uppercase tracking-widest rounded mb-4">
            Alumni Project
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">Our Alumni Journey</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            After the initial group of Nakayale students completed their seventh-grade studies, the school secured places for them at Karstveld Private Academy — the first test of whether Nakayale's approach could succeed beyond our walls.
          </p>
        </div>
      </section>

      {/* About the programme */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 relative rounded-2xl overflow-hidden shadow-card border border-border group card-smooth">
            <img 
              src={alumniImg1} 
              alt="Alumni programme" 
              className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-3xl font-bold text-primary mb-4">The High School Programme</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Nakayale Private Academy does not stop at Grade 7. Our commitment to every child continues into secondary school. We provide <strong>100% scholarship coverage</strong> for all our graduates, ensuring they can continue their education at leading secondary schools.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our graduates have proven that the Nakayale model works. At the end of their first year in high school, one of our students achieved the highest grades in Grade 9 at Karstveld Academy, while the others were among the top academic performers. By the end of Grade 9 in 2023, all students had averages ranging from 70% to 90%.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                This proves that children from even the most marginalised backgrounds, given the right environment, education, and support, can compete with and outperform their peers from privileged backgrounds.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-primary mb-4">Alumni Support Services</h3>
              {[
                { icon: GraduationCap, title: "Full Secondary Scholarship", desc: "100% of Nakayale graduates receive a complete scholarship to attend secondary school." },
                { icon: Users, title: "Mentorship & Counselling", desc: "Regular check-ins, emotional support, and career guidance for all alumni." },
                { icon: BookOpen, title: "Academic Support", desc: "Access to tutoring, study materials, and academic resources throughout secondary school." },
                { icon: Star, title: "Career Pathway Planning", desc: "Helping graduates identify their strengths and plan their future careers and higher education." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border shadow-card hover:border-secondary/50 transition-all duration-300 group card-smooth">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/20 group-hover:scale-110 transition-all duration-300">
                    <item.icon className="w-5 h-5 text-primary group-hover:text-secondary transition-colors duration-300" />
                  </div>
                  <div>
                    <div className="font-serif font-bold text-primary text-sm mb-1 group-hover:text-secondary transition-colors duration-300">{item.title}</div>
                    <div className="text-xs text-muted-foreground leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results table */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-primary mb-8 text-center">Alumni Progress — Grades 10, 11 & Beyond</h2>
          <div className="mb-8 relative rounded-2xl overflow-hidden shadow-card border border-border group card-smooth">
            <img 
              src={alumniImg2} 
              alt="Alumni progress" 
              className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>
          <div className="overflow-x-auto rounded-2xl shadow-card border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="text-left p-4 font-serif font-bold">Cohort</th>
                  <th className="text-left p-4 font-serif font-bold">Partner School</th>
                  <th className="text-left p-4 font-serif font-bold text-secondary">Achievement</th>
                  <th className="text-center p-4 font-serif font-bold text-secondary">Avg. Grade</th>
                </tr>
              </thead>
              <tbody>
                {alumniProgress.map((row, i) => (
                  <tr key={row.name} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                    <td className="p-4 font-medium text-foreground">{row.name}</td>
                    <td className="p-4 text-muted-foreground">{row.school}</td>
                    <td className="p-4 text-muted-foreground">{row.achievement}</td>
                    <td className="p-4 text-center font-bold text-secondary text-base">{row.avg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Enrolled schools */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4">Schools Where Alumni Are Enrolled</h2>
          <p className="text-muted-foreground mb-8">Our graduates are making their mark at secondary schools across Namibia.</p>
          <div className="mb-8 relative rounded-2xl overflow-hidden shadow-card border border-border group card-smooth">
            <img 
              src={alumniImg3} 
              alt="Alumni schools" 
              className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Karstveld Private Academy, Grootfontein",
              "Multiple Partner Schools in Namibia",
              "Schools in the Omusati Region",
            ].map((school) => (
              <div key={school} className="px-6 py-3 bg-card rounded-full border border-border shadow-card text-sm text-foreground font-medium">
                {school}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-secondary mb-4">Help Us Support More Alumni</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Your monthly donation of €530 / US$600 / N$9,000 fully sponsors one child's care and education for a month. Help us write more success stories.
          </p>
          <a href="/partner" className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-bold rounded text-lg hover:bg-secondary-dark transition-colors">
            Donate Monthly <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </main>
  );
}
