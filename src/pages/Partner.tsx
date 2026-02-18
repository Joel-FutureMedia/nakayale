import { useState } from "react";
import { Heart, Building, Users, DollarSign, ArrowRight, CheckCircle } from "lucide-react";
import rossing from "@/assets/rossing-logo.png";
import fnb from "@/assets/fnb-logo.jpg";
import westair from "@/assets/westair-logo.jpg";
import cmb from "@/assets/cmb-logo.jpg";
import b2gold from "@/assets/b2gold-logo.jpg";

const partners = [
  { src: b2gold, name: "B2Gold Namibia", type: "Lead Donor", desc: "B2Gold Namibia is our lead sponsor, supporting the computer lab and major school infrastructure." },
  { src: fnb, name: "FNB Namibia", type: "Financial Partner", desc: "FNB Namibia provides financial support enabling consistent program delivery." },
  { src: rossing, name: "The Rössing Foundation", type: "Education Partner", desc: "Supporting education initiatives and teacher training across Namibia." },
  { src: westair, name: "Westair", type: "Logistics Partner", desc: "Providing logistical support and connectivity for our remote campus." },
  { src: cmb, name: "CMB.Tech", type: "Technology Partner", desc: "Driving technology integration and STEM initiatives at the Academy." },
];

const donationTiers = [
  { currency: "Euro", amount: "€53", period: "monthly", impact: "Contributes to one child's monthly care & education", color: "border-border" },
  { currency: "All Currencies", amount: "€530 / US$600 / N$9,000", period: "monthly", impact: "Fully sponsors ONE child — all care, accommodation & education for a full month", color: "border-secondary", featured: true },
  { currency: "Euro", amount: "€6,360", period: "annually", impact: "Provides a full year's comprehensive support for one child", color: "border-border" },
];

export default function PartnerPage() {
  const [formData, setFormData] = useState({
    company: "", name: "", email: "", phone: "", message: "", type: "corporate",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary font-bold text-xs uppercase tracking-widest rounded mb-4">
            Partner With Us
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">Change a Life. Change a Community.</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Nakayale requires €468,000 / US$533,216 (N$8 million) per year to provide full-time care, accommodation, and education for all children. Join our partners in making this possible.
          </p>
        </div>
      </section>

      {/* Current Partners */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-primary mb-3">Our Current Partners</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We are deeply grateful to our partners whose generosity powers the transformation of children's lives every day.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((p) => (
              <div key={p.name} className="bg-card rounded-2xl p-6 shadow-card border border-border hover:border-secondary/50 transition-all">
                <div className="h-16 flex items-center justify-center mb-4 bg-muted/50 rounded-lg p-3">
                  <img src={p.src} alt={p.name} className="h-12 w-auto object-contain max-w-full" />
                </div>
                <div className="inline-block px-2 py-0.5 bg-secondary/10 text-secondary-foreground text-xs font-bold rounded mb-2 border border-secondary/20">
                  {p.type}
                </div>
                <h3 className="font-serif font-bold text-primary mb-2">{p.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation tiers */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-primary mb-3">How You Can Help</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Every child costs €530/US$600/N$9,000 per month to fully support. Your contribution covers:
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {["Full board accommodation", "All meals & hygiene products", "Teacher salaries", "Stationery & books", "Medical care", "Sports & art supplies", "24-hour security"].map((item) => (
                <span key={item} className="px-3 py-1 bg-secondary/10 text-secondary-foreground text-xs rounded-full border border-secondary/20 font-medium">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {donationTiers.map((tier) => (
              <div key={tier.amount} className={`bg-card rounded-2xl p-6 shadow-card border-2 ${tier.color} ${tier.featured ? "ring-2 ring-secondary relative" : ""}`}>
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-secondary text-secondary-foreground text-xs font-bold rounded-full whitespace-nowrap">
                    ⭐ Most Impactful
                  </div>
                )}
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">{tier.currency}</div>
                <div className="font-serif font-black text-2xl md:text-3xl text-primary mb-1">{tier.amount}</div>
                <div className="text-sm text-muted-foreground mb-4">{tier.period}</div>
                <p className="text-sm text-foreground leading-relaxed">{tier.impact}</p>
              </div>
            ))}
          </div>

          {/* Bank details */}
          <div className="mt-10 bg-primary text-primary-foreground rounded-2xl p-8">
            <h3 className="font-serif text-xl font-bold text-secondary mb-4">Bank Account Details</h3>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              {[
                ["Account Name", "Nakayale Private Academy"],
                ["Bank", "First National Bank (FNB) Namibia"],
                ["Account Type", "Business Cheque Account"],
                ["Branch", "Ruacana"],
                ["Reference", "DONATION + Your Name"],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col">
                  <span className="text-xs text-primary-foreground/60 uppercase tracking-wider">{label}</span>
                  <span className="font-medium text-primary-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partner form */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl font-bold text-primary mb-3">Become a Partner</h2>
            <p className="text-muted-foreground">Fill out your details and we will contact you for further information about partnership and donation options.</p>
          </div>

          {submitted ? (
            <div className="bg-secondary/10 border border-secondary/30 rounded-2xl p-10 text-center">
              <CheckCircle className="w-14 h-14 text-secondary mx-auto mb-4" />
              <h3 className="font-serif text-2xl font-bold text-primary mb-2">Thank You!</h3>
              <p className="text-muted-foreground">Your details have been received. Our team will contact you shortly to discuss how we can work together.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-card border border-border space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Company / Organisation Name *</label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Contact Person *</label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Email Address *</label>
                  <input
                    required
                    type="email"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Partnership Type</label>
                <select
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="corporate">Corporate Sponsorship</option>
                  <option value="individual">Individual Donation</option>
                  <option value="monthly">Monthly Child Sponsorship</option>
                  <option value="inkind">In-Kind Donation</option>
                  <option value="volunteer">Volunteer / Skills Partner</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Message / How would you like to help?</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your organisation and how you would like to partner with us..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 px-6 bg-primary text-primary-foreground font-bold rounded-lg hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
              >
                Submit Partnership Enquiry <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
