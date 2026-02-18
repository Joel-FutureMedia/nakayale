import { GraduationCap, Users, Star, BookOpen, Music, Dumbbell, Code, Leaf, ChefHat, Palette } from "lucide-react";

const staffMembers = [
  { name: "Ms. Aino Nakashona", role: "Grade 1 Class Teacher", id: 1 },
  { name: "Mr. David Hamutenya", role: "Grade 2 Class Teacher", id: 2 },
  { name: "Ms. Helena Shikongo", role: "Grade 3 Class Teacher", id: 3 },
  { name: "Mr. Johannes Ndjadi", role: "Grade 4 Class Teacher", id: 4 },
  { name: "Ms. Ndapandula Iiyambo", role: "Grade 5 Class Teacher", id: 5 },
  { name: "Mr. Paulus Shiimi", role: "Grade 6 Class Teacher", id: 6 },
  { name: "Ms. Maria Nghifikepunye", role: "Grade 7 Class Teacher", id: 7 },
  { name: "Mr. Thomas Oshivela", role: "STEM Coordinator", id: 8 },
  { name: "Ms. Selma Nanghonga", role: "Arts & Music Teacher", id: 9 },
  { name: "Mr. Abraham Hasheela", role: "Physical Education", id: 10 },
  { name: "Ms. Victoria Iipinge", role: "English & Literacy", id: 11 },
  { name: "Mr. Fillemon Nambala", role: "Agricultural Trainer", id: 12 },
  { name: "Ms. Loide Nghituwamata", role: "Counsellor & Wellbeing", id: 13 },
  { name: "Mr. Samuel Mwafila", role: "Hostel Supervisor", id: 14 },
];

const curriculum = [
  { icon: BookOpen, title: "English & Literacy", desc: "Specialised bridging programmes — children learn basic English reading within the first 6 weeks of enrolment." },
  { icon: Code, title: "STEM & Technology", desc: "Science, Technology, Engineering, and Mathematics with modern computer lab facilities." },
  { icon: Leaf, title: "Environmental & Agricultural", desc: "Learners manage a school garden, growing and selling produce to support the school's sustainability." },
  { icon: Music, title: "Arts & Music", desc: "Marimba music, drama, art club, and cultural expression as essential parts of holistic development." },
  { icon: Dumbbell, title: "Sports & Physical Education", desc: "Soccer, volleyball, track & field, chess, and more — building teamwork and physical health." },
  { icon: GraduationCap, title: "Academic Core", desc: "Learner-centred rotation model with 1:15–20 teacher ratio and continuous student-teacher engagement." },
];

const extracurriculars = [
  "Soccer", "Volleyball", "Track & Field", "Debate Club", "Drama Club", "Chess Club",
  "Art Club", "Science Club", "Language Club", "Coding & Robotics", "Environmental Club",
  "Agriculture", "Sewing", "Cooking", "Marimba Music",
];

const professionalDev = [
  "On-the-job teacher training leading to formal teaching qualifications",
  "Regular Professional Development (PD) workshops",
  "STEM integration training",
  "Project-Based Learning (PBL) methodologies",
  "Inclusive education and Special Educational Needs (SEN) practices",
  "Social-Emotional Learning (SEL) programme training",
  "Technology integration in classrooms",
  "Health and wellness initiatives for staff",
];

function StaffCard({ member }: { member: typeof staffMembers[0] }) {
  const colors = ["bg-primary", "bg-secondary", "bg-primary-light"];
  const color = colors[member.id % colors.length];
  const initials = member.name.split(" ").map((n) => n[0]).join("").slice(0, 2);

  return (
    <div className="bg-card rounded-xl p-5 shadow-card border border-border text-center hover:border-secondary/50 transition-all group">
      <div className={`w-16 h-16 rounded-full ${color} flex items-center justify-center mx-auto mb-3 text-white font-serif font-black text-xl group-hover:scale-105 transition-transform`}>
        {initials}
      </div>
      <div className="font-serif font-bold text-primary text-sm">{member.name}</div>
      <div className="text-xs text-muted-foreground mt-1">{member.role}</div>
    </div>
  );
}

export default function ModelStaffPage() {
  return (
    <main>
      <section className="bg-primary text-primary-foreground py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary font-bold text-xs uppercase tracking-widest rounded mb-4">
            Our Model & Staff
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">Education, Care & Excellence</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            A unique, holistic model of education built for the specific context of marginalised children in rural Namibia.
          </p>
        </div>
      </section>

      {/* Education Model */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
            <div>
              <h2 className="font-serif text-3xl font-bold text-primary mb-4">Our Educational Approach</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The education system at Nakayale is based on the <strong>learner-centred, rotation learning model</strong>, with one teacher per 15-20 children, allowing for continuous student-teacher engagement.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The programme was developed and adapted for the specific context of these children — including complete lack of English comprehension and no preschool exposure. Thanks to our specialised bridging programmes, children learn basic English reading skills within the first six weeks of enrolment.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Initiatives include <strong>STEM, Project-Based Learning (PBL), PD workshops, tech integration, the arts, inclusive education, and SEL programs</strong>. We emphasise international standards and benchmarking, delivering secondary school certification on par with the best in the world.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6 border border-border">
              <h3 className="font-serif font-bold text-primary text-lg mb-4">Selection Process</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Based on merit and economic criteria, only students recruited, verified, and selected through Nakayale's process and residing within specified geographic regions are eligible for economic scholarships each year.
              </p>
              <h3 className="font-serif font-bold text-primary text-lg mb-4 mt-6">Hostel Life</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-2">Our hostel offers:</p>
              <ul className="space-y-1.5">
                {["Counselling and support services", "Recreational activities", "Life skills workshops", "Homework clubs and quiet study time", "Enrichment programmes"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Curriculum subjects */}
          <h2 className="font-serif text-3xl font-bold text-primary mb-8 text-center">Curriculum & Learning Areas</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {curriculum.map((c) => (
              <div key={c.title} className="bg-card p-6 rounded-xl shadow-card border border-border hover:border-secondary/50 transition-all group">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 flex items-center justify-center mb-4 transition-colors">
                  <c.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-primary mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>

          {/* Extracurriculars */}
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 mb-16">
            <h2 className="font-serif text-2xl font-bold text-secondary mb-6">Extracurricular Activities</h2>
            <div className="flex flex-wrap gap-3">
              {extracurriculars.map((item) => (
                <span key={item} className="px-4 py-2 bg-primary-foreground/10 text-primary-foreground rounded-full text-sm font-medium border border-primary-foreground/20">
                  {item}
                </span>
              ))}
            </div>
            <p className="text-primary-foreground/70 text-sm mt-4">
              Community service includes volunteer fairs, dance classes, STEM workshops, crafting, and DIY workshops.
            </p>
          </div>
        </div>
      </section>

      {/* Staff */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-primary mb-3">Our Dedicated Staff</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              All teachers are from the region and receive extensive training and ongoing support. They are provided free accommodation, healthcare, nutritional meals, and a safe environment.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {staffMembers.map((member) => (
              <StaffCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Professional Development */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4 text-center">Professional Development</h2>
          <p className="text-muted-foreground text-center mb-8">
            As part of their employment agreement, staff are required to study towards formal teaching qualifications. Qualified staff receiving regular training are crucial in maintaining a positive school culture.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {professionalDev.map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border shadow-card">
                <Star className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
