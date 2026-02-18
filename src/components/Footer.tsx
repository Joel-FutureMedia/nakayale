import { Link } from "react-router-dom";
import { Facebook, Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/nakayale-logo.png";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Nakayale Private Academy" className="h-16 w-auto bg-white rounded p-1" />
              <div>
                <div className="font-serif font-bold text-lg text-secondary">Nakayale Private Academy</div>
                <div className="text-sm text-primary-foreground/70">Etunda, Namibia</div>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-4 max-w-sm">
              A non-profit school providing free, high-quality education, boarding, and comprehensive care to orphaned and marginalized children since 2016.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://www.facebook.com/NakayaleAcademy/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground text-sm font-bold rounded hover:bg-secondary-dark transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <Facebook className="w-4 h-4" /> Facebook
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-secondary mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              {[
                ["About Nakayale", "/about"],
                ["Our Model & Staff", "/model-staff"],
                ["Impact", "/impact"],
                ["Alumni Project", "/alumni"],
                ["Partner With Us", "/partner"],
                ["Blog & Gallery", "/blog"],
                ["Admissions", "/admissions"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link to={href} className="text-sm text-primary-foreground/80 hover:text-secondary transition-all duration-300 hover:translate-x-1 inline-block">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-bold text-secondary mb-4 text-sm uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <MapPin className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                Etunda, Ruacana, Namibia
              </li>
              <li>
                <a href="tel:+26465259606" className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-secondary transition-all duration-300 hover:translate-x-1">
                  <Phone className="w-4 h-4 text-secondary flex-shrink-0" /> +264 65 259 606
                </a>
              </li>
              <li>
                <a href="mailto:secretary@nakayale.academy" className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-secondary transition-all duration-300 hover:translate-x-1">
                  <Mail className="w-4 h-4 text-secondary flex-shrink-0" /> secretary@nakayale.academy
                </a>
              </li>
            </ul>
            <div className="mt-4 text-sm text-primary-foreground/60">
              <p>Monday – Friday</p>
              <p>Office Hours</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Nakayale Private Academy. All rights reserved.
          </p>
          <p className="text-sm text-primary-foreground/60">
            Reg. No. 8983 | Non-profit association Section 21 | Ref: 21/2016/0153
          </p>
        </div>
      </div>
    </footer>
  );
}
