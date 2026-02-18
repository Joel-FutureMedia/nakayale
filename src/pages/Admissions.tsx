import { useState } from "react";
import { FileDown, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    q: "What grades does Nakayale Private Academy offer?",
    a: "Nakayale offers Grades 0 through 7 (primary education). All students graduate on full scholarship to secondary school.",
  },
  {
    q: "Is there a tuition fee?",
    a: "No. Enrollment is 100% free of charge. This includes accommodation, all meals, clothing, medical care, sports, and school supplies.",
  },
  {
    q: "What is the eligibility criteria?",
    a: "Students must come from marginalised or orphaned backgrounds in the Omusati region of Namibia. Selection is based on merit and economic criteria, with each applicant verified through Nakayale's selection process.",
  },
  {
    q: "What is the selection process?",
    a: "The academy recruits, verifies, and selects students based on need and potential. Families within specified geographic regions are assessed. Only verified students are offered scholarships each year.",
  },
  {
    q: "What are the application deadlines?",
    a: "Applications for the new academic year open in September and close in November. Successful applicants are notified by December for enrolment in January.",
  },
  {
    q: "What support does the school provide?",
    a: "100% of students receive: boarding and lodging, all clothing and uniforms, sanitary products, textbooks and school supplies, three balanced meals and two snacks daily, clean drinking water, routine medical check-ups, mental health support, and 24-hour security.",
  },
  {
    q: "Does the school offer secondary education?",
    a: "Nakayale provides Grades 0–7. However, all graduates receive full scholarships to continue at secondary schools. Our alumni have achieved 70–90% averages in high school.",
  },
  {
    q: "Is the school government registered?",
    a: "Yes. Nakayale Academy is registered with the Ministry of Education, Arts and Culture (Reference No. 8983) as a non-profit association under Section 21 (Ref: 21/2016/0153).",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-muted/30 transition-colors"
      >
        <span className="font-serif font-bold text-primary text-sm sm:text-base">{q}</span>
        {open ? <ChevronUp className="w-5 h-5 text-secondary flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />}
      </button>
      {open && (
        <div className="px-6 pb-4 border-t border-border bg-muted/20">
          <p className="text-sm text-muted-foreground leading-relaxed pt-3">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function AdmissionsPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  return (
    <main>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary font-bold text-xs uppercase tracking-widest rounded mb-4">
            Admissions
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">Apply to Nakayale</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Education at Nakayale Private Academy is 100% free. We provide everything a child needs to thrive — apply today and give a child a future.
          </p>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-3xl font-bold text-primary mb-4">Eligibility Criteria</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Nakayale Private Academy serves orphaned and marginalised children from the Omusati region of Namibia. Admission is based on need and economic circumstances.
              </p>
              <div className="space-y-3">
                {[
                  "Child must come from a marginalised or orphaned background",
                  "Must reside within the Omusati region geographic area",
                  "Ages 5–12 (Grade 0–7 entry depending on academic assessment)",
                  "Selection is based on merit and economic criteria",
                  "All applicants are verified through Nakayale's selection process",
                  "No prior schooling required for Grade 0 entry",
                  "Preference given to children with no access to formal education",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold text-primary mb-4">Application Process & Deadlines</h2>
              <div className="relative border-l-2 border-secondary pl-6 space-y-6">
                {[
                  { step: "1", label: "September", desc: "Applications open for the following academic year." },
                  { step: "2", label: "October–November", desc: "Applications are reviewed, and home visits are conducted for shortlisted applicants." },
                  { step: "3", label: "November", desc: "Application deadline. All forms must be submitted by end of November." },
                  { step: "4", label: "December", desc: "Successful applicants are notified and given enrolment confirmation." },
                  { step: "5", label: "January", desc: "New students enrol and the new academic year begins." },
                ].map((item) => (
                  <div key={item.step} className="relative">
                    <div className="absolute -left-8 w-4 h-4 rounded-full bg-secondary border-2 border-white shadow" />
                    <div className="font-serif font-bold text-primary text-sm mb-1">{item.label}</div>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fees & Scholarships */}
      <section className="py-16 px-4 bg-secondary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4">Fees & Scholarships</h2>
          <div className="bg-card rounded-2xl p-8 shadow-card border border-secondary/30 border-2 max-w-2xl mx-auto">
            <div className="font-serif font-black text-5xl text-secondary mb-2">100% FREE</div>
            <div className="font-serif font-bold text-primary text-xl mb-4">Full Scholarship for Every Student</div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Every child at Nakayale Private Academy is on a full scholarship. There are no tuition fees, no boarding fees, no hidden costs. The school provides everything — clothing, meals, medical care, school supplies, and more.
            </p>
            <div className="grid grid-cols-2 gap-3 text-left">
              {[
                "Full board accommodation", "All meals (3 + 2 snacks daily)",
                "School uniforms & clothing", "All textbooks & stationery",
                "Medical check-ups", "Mental health support",
                "Sports & art supplies", "24-hour security",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Downloadable Forms */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4">Downloadable Forms</h2>
          <p className="text-muted-foreground mb-8">Download, complete, and submit the forms below to begin the application process.</p>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {[
              { label: "Student Application Form", desc: "Complete this form for new student applications", size: "PDF · 245KB" },
              { label: "Parent / Guardian Consent Form", desc: "Required for all applicants", size: "PDF · 180KB" },
              { label: "Medical Information Form", desc: "Child health and medical history", size: "PDF · 156KB" },
              { label: "Scholarship Agreement", desc: "Terms and conditions of the scholarship", size: "PDF · 320KB" },
            ].map((form) => (
              <button
                key={form.label}
                onClick={() => alert("Form download will be available once documents are uploaded.")}
                className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border shadow-card hover:border-secondary/50 transition-all text-left group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 group-hover:bg-secondary/20 flex items-center justify-center flex-shrink-0 transition-colors">
                  <FileDown className="w-5 h-5 text-primary group-hover:text-secondary-foreground" />
                </div>
                <div>
                  <div className="font-serif font-bold text-primary text-sm">{form.label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{form.desc}</div>
                  <div className="text-xs text-muted-foreground mt-1 font-medium">{form.size}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-primary mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Apply CTA */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-bold text-primary mb-4">Ready to Apply?</h2>
          <p className="text-muted-foreground mb-8">Contact us directly to begin the application process. Our team will guide you through every step.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+26465259606" className="px-8 py-3 bg-primary text-primary-foreground font-bold rounded hover:bg-primary-dark transition-colors">
              Call +264 65 259 606
            </a>
            <a href="mailto:secretary@nakayale.academy" className="px-8 py-3 bg-secondary text-secondary-foreground font-bold rounded hover:bg-secondary-dark transition-colors">
              Email Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
