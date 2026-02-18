import { GraduationCap, Users, Star, BookOpen, Music, Dumbbell, Code, Leaf, ChefHat, Palette } from "lucide-react";
// Import page images
import modelImg1 from "@/assets/IMG_9962-768x512.jpg";
import modelImg2 from "@/assets/N_150-768x512.jpg";
import modelImg3 from "@/assets/IMG_9768-768x512.jpg";
import modelImg4 from "@/assets/IMG_9734-768x512.jpg";
// Import staff images
import staffKabende from "@/assets/staff/Mr. I Kabende.jpg";
import staffChagwambare from "@/assets/staff/Mr. K Chagwambare- Deputy Director.jpg";
import staffMadidike from "@/assets/staff/Mr. S Madidike.jpg";
import staffShanuna from "@/assets/staff/Mr. T Shanuna.jpg";
import staffDeVilliers from "@/assets/staff/Mrs. Carmen deVilliers - Director.jpeg";
import staffShoovaleka from "@/assets/staff/Mrs. J Shoovaleka-Principal.jpg";
import staffChamanga from "@/assets/staff/Mrs. P Chamanga-HOD Junior Primary.jpg";
import staffMulunga from "@/assets/staff/Ms. D Mulunga.jpg";
import staffFlorian from "@/assets/staff/Ms. J Florian.jpg";
import staffShaanika from "@/assets/staff/Ms. N Shaanika.jpeg";
import staffNghifikwa from "@/assets/staff/Ms. O Nghifikwa.jpeg";
import staffNambondi from "@/assets/staff/Ms. V Nambondi-HOD Senior Primary.jpg";
import staffHaimbili from "@/assets/staff/Ms.F Haimbili.jpg";
import staffMurangi from "@/assets/staff/Ms.L Murangi.jpg";

// Map staff images by extracting name from filename
// Each image filename contains the staff member's name
const staffImageMap: Record<string, string> = {
  "Mr. I Kabende": staffKabende,
  "Mr. K Chagwambare": staffChagwambare,
  "Mr. S Madidike": staffMadidike,
  "Mr. T Shanuna": staffShanuna,
  "Mrs. Carmen deVilliers": staffDeVilliers,
  "Mrs. J Shoovaleka": staffShoovaleka,
  "Mrs. P Chamanga": staffChamanga,
  "Ms. D Mulunga": staffMulunga,
  "Ms. J Florian": staffFlorian,
  "Ms. N Shaanika": staffShaanika,
  "Ms. O Nghifikwa": staffNghifikwa,
  "Ms. V Nambondi": staffNambondi,
  "Ms.F Haimbili": staffHaimbili,
  "Ms.L Murangi": staffMurangi,
};

// Staff members array - updated to match actual staff images
const staffMembers = [
  { name: "Mrs. Carmen deVilliers", role: "Director", id: 1, imageKey: "Mrs. Carmen deVilliers" },
  { name: "Mrs. J Shoovaleka", role: "Principal", id: 2, imageKey: "Mrs. J Shoovaleka" },
  { name: "Mr. K Chagwambare", role: "Deputy Director", id: 3, imageKey: "Mr. K Chagwambare" },
  { name: "Mrs. P Chamanga", role: "HOD Junior Primary", id: 4, imageKey: "Mrs. P Chamanga" },
  { name: "Ms. V Nambondi", role: "HOD Senior Primary", id: 5, imageKey: "Ms. V Nambondi" },
  { name: "Ms. D Mulunga", role: "Teacher", id: 6, imageKey: "Ms. D Mulunga" },
  { name: "Ms. J Florian", role: "Teacher", id: 7, imageKey: "Ms. J Florian" },
  { name: "Ms. N Shaanika", role: "Teacher", id: 8, imageKey: "Ms. N Shaanika" },
  { name: "Ms. O Nghifikwa", role: "Teacher", id: 9, imageKey: "Ms. O Nghifikwa" },
  { name: "Ms.F Haimbili", role: "Teacher", id: 10, imageKey: "Ms.F Haimbili" },
  { name: "Ms.L Murangi", role: "Teacher", id: 11, imageKey: "Ms.L Murangi" },
  { name: "Mr. I Kabende", role: "Teacher", id: 12, imageKey: "Mr. I Kabende" },
  { name: "Mr. S Madidike", role: "Teacher", id: 13, imageKey: "Mr. S Madidike" },
  { name: "Mr. T Shanuna", role: "Teacher", id: 14, imageKey: "Mr. T Shanuna" },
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
  
  // Get staff image using the imageKey
  const staffImage = member.imageKey ? staffImageMap[member.imageKey] : null;

  return (
    <div className="bg-card rounded-xl p-5 shadow-card border border-border text-center hover:border-secondary/50 transition-all duration-500 group card-smooth">
      {staffImage ? (
        <div className="w-32 h-32 mx-auto mb-3 overflow-hidden group-hover:scale-110 transition-transform duration-500 border-2 border-border shadow-md rounded-lg group-hover:shadow-xl">
          <img 
            src={staffImage} 
            alt={member.name}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className={`w-16 h-16 rounded-full ${color} flex items-center justify-center mx-auto mb-3 text-white font-serif font-black text-xl group-hover:scale-110 transition-transform duration-300`}>
          {initials}
        </div>
      )}
      <div className="font-serif font-bold text-primary text-sm group-hover:text-secondary transition-colors duration-300">{member.name}</div>
      <div className="text-xs text-muted-foreground mt-1">{member.role}</div>
    </div>
  );
}

export default function ModelStaffPage() {
  return (
    <main>
      <section className="relative bg-primary text-primary-foreground py-16 md:py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src={modelImg4} 
            alt="Education model" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative max-w-4xl mx-auto text-center z-10">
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
          <div className="mb-10 relative rounded-2xl overflow-hidden shadow-card border border-border group card-smooth">
            <img 
              src={modelImg1} 
              alt="Educational approach" 
              className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>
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
          <div className="mb-8 relative rounded-2xl overflow-hidden shadow-card border border-border group card-smooth">
            <img 
              src={modelImg2} 
              alt="Curriculum learning" 
              className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {curriculum.map((c) => (
              <div key={c.title} className="bg-card p-6 rounded-xl shadow-card border border-border hover:border-secondary/50 transition-all duration-500 group card-smooth">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110">
                  <c.icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors duration-300" />
                </div>
                <h3 className="font-serif font-bold text-primary mb-2 group-hover:text-secondary transition-colors duration-300">{c.title}</h3>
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
          <div className="mb-8 relative rounded-2xl overflow-hidden shadow-card border border-border group card-smooth">
            <img 
              src={modelImg3} 
              alt="Professional development" 
              className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>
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
