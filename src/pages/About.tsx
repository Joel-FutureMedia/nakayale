import { Link } from "react-router-dom";
import { BookOpen, Users, Globe, Heart, Award, Building, FileText, Video } from "lucide-react";
// Import images - using different ones from HomeContent
import aboutImg1 from "@/assets/IMG_1499-768x512.jpg";
import aboutImg2 from "@/assets/IMG_7927-768x512.jpg";
import aboutImg3 from "@/assets/IMG_8373-768x512.jpg";
import aboutImg4 from "@/assets/IMG_9447-768x512.jpg";
import aboutImg5 from "@/assets/IMG_9510-768x512.jpg";
import aboutImg6 from "@/assets/IMG_9534-768x512.jpg";
import aboutImg7 from "@/assets/IMG_9734-768x512.jpg";
import aboutImg8 from "@/assets/IMG_9768-768x512.jpg";
import aboutImg9 from "@/assets/N_36-768x512.jpg";

const fastFacts = [
  { icon: Users, label: "Students Since 2016", value: "133+" },
  { icon: BookOpen, label: "Currently Enrolled", value: "82" },
  { icon: Award, label: "Teacher:Student Ratio", value: "1:15–20" },
  { icon: Heart, label: "100% Free Scholarships", value: "Always" },
  { icon: Globe, label: "Secondary Transition Rate", value: "100%" },
  { icon: Building, label: "Founded", value: "2016" },
];

const leadership = [
  { name: "Mrs. Carmen de Villiers", role: "Director & Founder", initials: "CD" },
  { name: "Board of Trustees", role: "Governance & Oversight", initials: "BT" },
];

export default function AboutPage() {
  return (
    <main>
      {/* Page hero */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary font-bold text-xs uppercase tracking-widest rounded mb-4">
            About Us
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">
            The Story of Nakayale
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            A living, growing experiment of possibility — and an incubator of hope for Namibia's most vulnerable children.
          </p>
        </div>
      </section>

      {/* Challenge */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-serif text-3xl font-bold text-primary mb-4">The Challenge</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                In Namibia's remote villages, life is a daily struggle marked by poverty, isolation, and limited opportunities. Rural communities are often cut off from the rest of the world, trapped in a cycle of hardship, with little hope for change.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Schools are scarce, and the distances between them are vast. For many children, the nearest school is too far to reach on foot each day. As a result, these children are often left behind, their potential unrealized, and their futures bleak.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Primary schools in rural Namibia rarely provide accommodation, forcing parents to build makeshift shelters for their children near schools. Tragically, some children as young as 11 must live alone without the protection of their parents.
              </p>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-card border border-border group card-smooth">
              <img 
                src={aboutImg1} 
                alt="Rural Namibia challenge" 
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="relative rounded-2xl overflow-hidden shadow-card border border-border group order-2 md:order-1 card-smooth">
              <img 
                src={aboutImg2} 
                alt="Nakayale solution" 
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="font-serif text-3xl font-bold text-primary mb-4">The Solution</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Nakayale Private Academy for Orphans and Marginalised Children protects children from all dangers. It offers a holistic education, care, and development program with:
              </p>
              <ul className="space-y-2">
                {[
                  "Top-notch education (Grades 0–7)",
                  "Healthcare and clean water",
                  "Nutritious food — three meals and two snacks daily",
                  "Safe dormitories and 24-hour security",
                  "Clothing and medical care",
                  "Sports training, art, music, and coding",
                  "Exposure to the world beyond their village",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-2 h-2 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Dream / Vision / Mission */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Our Dream",
                text: "We dream of a world where all children have access to an education that will level the playing field and give them equal opportunities in life.",
                image: aboutImg3,
              },
              {
                title: "Our Vision",
                text: "To create a society free of exploitation, discrimination, and violence, to enable it to reach its ultimate socioeconomic potential.",
                image: aboutImg4,
              },
              {
                title: "Our Mission",
                text: "To substantially improve the lives of disadvantaged people and children, with particular emphasis on their education and nourishment.",
                image: aboutImg5,
              },
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-2xl shadow-card border border-border overflow-hidden group hover:border-secondary/50 transition-all duration-500 card-smooth">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="p-8">
                  <div className="w-12 h-1 bg-secondary rounded mb-4 group-hover:w-16 transition-all duration-300" />
                  <h3 className="font-serif text-xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors duration-300">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
            <div>
              <h2 className="font-serif text-3xl font-bold text-primary mb-6">Our History</h2>
            <div className="relative rounded-2xl overflow-hidden shadow-card border border-border group card-smooth">
              <img 
                src={aboutImg6} 
                alt="Nakayale history" 
                className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
            </div>
            <div className="relative border-l-2 border-secondary pl-8 space-y-8">
              {[
                { year: "2016", text: "Nakayale Private Academy opens its doors, registering with the Ministry of Education, Arts and Culture (Ref. No. 8983) as a non-profit association under Section 21." },
                { year: "2016–2022", text: "The first cohort completes Grades 0–7, building foundational literacy, numeracy, and life skills under our learner-centred rotation model." },
                { year: "2023", text: "First graduates secure places at Karstveld Private Academy in Grootfontein. One student achieves the highest grades in Grade 9; all others rank among the top performers." },
                { year: "Today", text: "82 students currently enrolled. 100% secondary school transition rate. Developing a credible, internationally recognised model for rural African education." },
              ].map((item) => (
                <div key={item.year} className="relative">
                  <div className="absolute -left-10 w-4 h-4 rounded-full bg-secondary border-2 border-primary-foreground shadow" />
                  <div className="bg-card p-5 rounded-xl shadow-card border border-border">
                    <div className="font-serif font-black text-secondary text-lg mb-1">{item.year}</div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fast Facts */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-secondary text-center mb-10">Fast Facts at a Glance</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {fastFacts.map((f) => (
              <div key={f.label} className="flex flex-col items-center text-center p-6 bg-primary-light/20 rounded-xl border border-primary-foreground/10">
                <f.icon className="w-8 h-8 text-secondary mb-3" />
                <div className="font-serif font-black text-2xl text-secondary mb-1">{f.value}</div>
                <div className="text-xs text-primary-foreground/70 uppercase tracking-wider">{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus & Facilities */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-primary mb-3 text-center">Campus & Facilities</h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">
            Set in the Etunda region of Namibia, our campus provides everything a child needs to learn, grow, and thrive.
          </p>
          <div className="mb-10 relative rounded-2xl overflow-hidden shadow-card border border-border group card-smooth">
            <img 
              src={aboutImg7} 
              alt="Campus facilities" 
              className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Classrooms with 1:15–20 teacher-student ratio",
              "Safe, supervised dormitories",
              "Computer lab (supported by B2Gold Namibia)",
              "Agricultural garden and training area",
              "Open fields for sports and recreation",
              "Medical care facilities",
              "Art, music, and drama spaces",
              "Library and reading resources",
              "24-hour security infrastructure",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg border border-border">
                <Building className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4">Watch Our Story</h2>
          <p className="text-muted-foreground mb-8">See Nakayale Private Academy in action — the children, the staff, and the transformation happening every day.</p>
          <div className="rounded-2xl overflow-hidden shadow-xl border border-border">
            <div className="relative pb-[56.25%] h-0">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/w5cgR4_TVK0"
                title="Nakayale Private Academy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4">Find Us</h2>
          <p className="text-muted-foreground mb-8">Etunda, Ruacana, Namibia — in the heart of the Omusati region.</p>
          <div className="rounded-2xl overflow-hidden shadow-xl border border-border h-80">
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3687.5!2d14.35!3d-17.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sEtunda%2C+Ruacana%2C+Namibia!5e0!3m2!1sen!2sna!4v1"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Nakayale Private Academy Location"
            />
          </div>
        </div>
      </section>

      {/* Governance */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-primary mb-10 text-center">Governance & Leadership</h2>
          <div className="mb-10 relative rounded-2xl overflow-hidden shadow-card border border-border group max-w-4xl mx-auto card-smooth">
            <img 
              src={aboutImg8} 
              alt="Leadership team" 
              className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {leadership.map((l) => (
              <div key={l.name} className="bg-card p-8 rounded-2xl shadow-card border border-border text-center w-64">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4 text-secondary font-serif font-black text-xl">
                  {l.initials}
                </div>
                <div className="font-serif font-bold text-primary">{l.name}</div>
                <div className="text-sm text-muted-foreground mt-1">{l.role}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>Registered with the Ministry of Education, Arts and Culture</p>
            <p className="font-medium">Reference No. 8983 | Section 21 Non-profit | Ref: 21/2016/0153</p>
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-8">Resources & Downloads</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: FileText, label: "Nakayale Profile & E-Brochure", desc: "Download our full school profile" },
              { icon: FileText, label: "Annual Reports", desc: "Transparency through reporting" },
              { icon: Video, label: "School Video", desc: "Watch our story on YouTube" },
            ].map((item) => (
              <div key={item.label} className="p-6 bg-card rounded-xl shadow-card border border-border hover:border-secondary/50 transition-all cursor-pointer group">
                <item.icon className="w-8 h-8 text-secondary mx-auto mb-3" />
                <div className="font-serif font-bold text-primary text-sm mb-1">{item.label}</div>
                <div className="text-xs text-muted-foreground">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
