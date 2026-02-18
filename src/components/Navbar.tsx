import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import logo from "@/assets/nakayale-logo.png";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Nakayale", href: "/about" },
  { label: "Partner With Us", href: "/partner" },
  { label: "Blog & Gallery", href: "/blog" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [dropdownTimeout, setDropdownTimeout] = useState<NodeJS.Timeout | null>(null);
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
    setMobileAboutOpen(false);
    setAboutDropdownOpen(false);
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
      setDropdownTimeout(null);
    }
  }, [location.pathname]);

  const handleMouseEnter = () => {
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
      setDropdownTimeout(null);
    }
    setAboutDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setAboutDropdownOpen(false);
    }, 300); // 300ms delay before closing
    setDropdownTimeout(timeout);
  };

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
            <Link to="/" className="flex items-center gap-3 group flex-shrink-0 mr-8">
              <img src={logo} alt="Nakayale Private Academy" className="h-12 lg:h-14 w-auto" />
              <div className="hidden sm:block">
                <div className="text-primary font-serif font-bold text-base lg:text-lg leading-tight">
                  Nakayale Private
                </div>
                <div className="text-primary font-serif font-bold text-sm lg:text-base leading-tight">Academy</div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden xl:flex items-center gap-0.5 ml-4">
              {navItems.map((item) => {
                if (item.label === "About Nakayale") {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <Link
                        to={item.href}
                        className={`px-3 py-2 text-sm font-medium rounded transition-all duration-300 whitespace-nowrap flex items-center gap-1 ${
                          location.pathname === item.href
                            ? "text-secondary bg-primary font-semibold"
                            : "text-foreground hover:text-primary hover:bg-muted"
                        }`}
                      >
                        {item.label}
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${aboutDropdownOpen ? "rotate-180" : ""}`} />
                      </Link>
                      {aboutDropdownOpen && (
                        <div 
                          className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-xl border border-border py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                          onMouseEnter={handleMouseEnter}
                          onMouseLeave={handleMouseLeave}
                        >
                          <Link
                            to="/about"
                            className="block px-4 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-all duration-200 hover:translate-x-1"
                          >
                            About Us
                          </Link>
                          <Link
                            to="/model-staff"
                            className="block px-4 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-all duration-200 hover:translate-x-1"
                          >
                            Our Model & Staff
                          </Link>
                          <Link
                            to="/impact"
                            className="block px-4 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-all duration-200 hover:translate-x-1"
                          >
                            Impact
                          </Link>
                          <Link
                            to="/alumni"
                            className="block px-4 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-all duration-200 hover:translate-x-1"
                          >
                            Alumni Project
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }
                return (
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
                );
              })}
            </nav>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                to="/admissions"
                className="hidden lg:flex items-center px-4 py-2 bg-secondary text-secondary-foreground font-bold text-sm rounded hover:bg-secondary-dark transition-colors whitespace-nowrap"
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
              {navItems.map((item) => {
                if (item.label === "About Nakayale") {
                  return (
                    <div key={item.href}>
                      <div className="flex items-center">
                        <Link
                          to={item.href}
                          className={`flex-1 px-4 py-3 text-sm font-medium rounded transition-colors ${
                            location.pathname === item.href
                              ? "text-primary-foreground bg-primary font-semibold"
                              : "text-foreground hover:text-primary hover:bg-muted"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            setMobileAboutOpen(!mobileAboutOpen);
                          }}
                          className="px-2 py-3 text-foreground hover:text-primary"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform ${mobileAboutOpen ? "rotate-180" : ""}`} />
                        </button>
                      </div>
                      {mobileAboutOpen && (
                        <div className="pl-4 flex flex-col gap-1 mt-1">
                          <Link
                            to="/about"
                            className="px-4 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-muted rounded transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            About Us
                          </Link>
                          <Link
                            to="/model-staff"
                            className="px-4 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-muted rounded transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            Our Model & Staff
                          </Link>
                          <Link
                            to="/impact"
                            className="px-4 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-muted rounded transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            Impact
                          </Link>
                          <Link
                            to="/alumni"
                            className="px-4 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-muted rounded transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            Alumni Project
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }
                return (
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
                );
              })}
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
