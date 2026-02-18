import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import logo from "@/assets/nakayale-logo.png";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Nakayale", href: "/about" },
  { label: "Our Model & Staff", href: "/model-staff" },
  { label: "Impact", href: "/impact" },
  { label: "Alumni Project", href: "/alumni" },
  { label: "Partner With Us", href: "/partner" },
  { label: "Blog & Gallery", href: "/blog" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-1.5 px-4 text-xs hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+264652596 06" className="flex items-center gap-1.5 hover:text-secondary transition-colors">
              <Phone className="w-3 h-3" /> +264 65 259 606
            </a>
            <a href="mailto:secretary@nakayale.academy" className="flex items-center gap-1.5 hover:text-secondary transition-colors">
              <Mail className="w-3 h-3" /> secretary@nakayale.academy
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.facebook.com/NakayaleAcademy/" target="_blank" rel="noopener noreferrer"
              className="hover:text-secondary transition-colors font-medium">Facebook</a>
            <span>|</span>
            <span>Mon–Fri: Office Hours</span>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white shadow-lg border-b border-border" : "bg-white shadow-md"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
              <img src={logo} alt="Nakayale Private Academy" className="h-12 lg:h-14 w-auto" />
              <div className="hidden sm:block">
                <div className="text-primary font-serif font-bold text-base lg:text-lg leading-tight">
                  Nakayale Private Academy
                </div>
                <div className="text-xs text-muted-foreground tracking-wider uppercase">Etunda, Namibia</div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden xl:flex items-center gap-0.5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`px-3 py-2 text-sm font-medium rounded transition-colors whitespace-nowrap ${
                    location.pathname === item.href
                      ? "text-secondary bg-primary font-semibold"
                      : "text-foreground hover:text-primary hover:bg-muted"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                to="/admissions"
                className="hidden lg:flex items-center px-4 py-2 bg-secondary text-secondary-foreground font-bold text-sm rounded hover:bg-secondary-dark transition-colors"
              >
                Apply Now
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="xl:hidden p-2 rounded text-primary hover:bg-muted transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="xl:hidden border-t border-border bg-white shadow-lg">
            <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`px-4 py-3 text-sm font-medium rounded transition-colors ${
                    location.pathname === item.href
                      ? "text-primary-foreground bg-primary font-semibold"
                      : "text-foreground hover:text-primary hover:bg-muted"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/admissions"
                className="mt-2 px-4 py-3 bg-secondary text-secondary-foreground font-bold text-sm rounded text-center"
              >
                Apply Now
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
