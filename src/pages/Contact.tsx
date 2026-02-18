import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Facebook, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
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
            Contact
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">Get In Touch</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Whether you're a parent, donor, or potential partner — we'd love to hear from you. Reach out and we'll get back to you promptly.
          </p>
        </div>
      </section>

      {/* Contact info + form */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Info */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-primary mb-6">Contact Information</h2>
              <div className="space-y-5">
                {[
                  { icon: MapPin, label: "Address", value: "Etunda, Ruacana, Namibia\n(Omusati Region)" },
                  { icon: Phone, label: "Phone", value: "+264 65 259 606", href: "tel:+26465259606" },
                  { icon: Mail, label: "Email", value: "secretary@nakayale.academy", href: "mailto:secretary@nakayale.academy" },
                  { icon: Clock, label: "Office Hours", value: "Monday – Friday\nOffice Hours" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border shadow-card">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-0.5">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} className="text-sm text-primary font-medium hover:text-secondary transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <div className="text-sm text-foreground font-medium whitespace-pre-line">{item.value}</div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Social */}
                <div className="p-4 bg-card rounded-xl border border-border shadow-card">
                  <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Social Media</div>
                  <a
                    href="https://www.facebook.com/NakayaleAcademy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-primary font-medium hover:text-secondary transition-colors"
                  >
                    <Facebook className="w-5 h-5" /> Facebook: Nakayale Academy
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-primary mb-6">Send Us a Message</h2>
              {submitted ? (
                <div className="bg-secondary/10 border border-secondary/30 rounded-2xl p-10 text-center">
                  <CheckCircle className="w-14 h-14 text-secondary mx-auto mb-4" />
                  <h3 className="font-serif text-xl font-bold text-primary mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground text-sm">Thank you for contacting us. We'll respond within 2 business days.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 shadow-card border border-border space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Full Name *</label>
                      <input required type="text" className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Email *</label>
                      <input required type="email" className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Subject *</label>
                    <select required className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                      <option value="">Select a subject...</option>
                      <option value="admissions">Admissions Enquiry</option>
                      <option value="donation">Donation / Partnership</option>
                      <option value="media">Media Enquiry</option>
                      <option value="general">General Enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Message *</label>
                    <textarea required rows={5} className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary resize-none" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help you?" />
                  </div>
                  <button type="submit" className="w-full py-3 px-6 bg-primary text-primary-foreground font-bold rounded-lg hover:bg-primary-dark transition-colors">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-2xl font-bold text-primary mb-6 text-center">Find Us on the Map</h2>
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
    </main>
  );
}
