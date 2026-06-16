import React, { useState, useEffect } from "react";
import { MessageCircle, Menu, X } from "lucide-react";
import Logo from "./Logo";

interface NavbarProps {
  onBookClick: () => void;
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

export default function Navbar({ onBookClick, currentPath, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Why Us", href: "#why-choose" }, // linked to #why-choose section which is the actual id in App.tsx
    { name: "Services", href: "#services" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQs", href: "#faqs" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate && currentPath === "/book-appointment") {
      e.preventDefault();
      onNavigate("/");
      setTimeout(() => {
        const targetId = href.substring(1);
        if (targetId) {
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 150);
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate && currentPath === "/book-appointment") {
      e.preventDefault();
      onNavigate("/");
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-brand-dark-text/[0.02] border-b border-brand-sage-light/10 py-3"
          : "bg-[#F8F5F0]/30 backdrop-blur-md py-5 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Logo - Prominent & spacious */}
          <a href="#" onClick={handleLogoClick} className="flex items-center hover:opacity-90 transition-opacity">
            <Logo size="md" />
          </a>

          {/* Desktop Nav Links - Precise Tracking & Elegant Font */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavLinkClick(e, link.href)}
                className="text-xs font-semibold tracking-widest text-[#24313A]/80 hover:text-[#2E7D32] uppercase transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Call to Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://wa.me/919841407561"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-5 py-2.5 border border-[#2E7D32]/20 hover:border-[#2E7D32] text-[#2E7D32] font-semibold text-xs rounded-full uppercase tracking-widest hover:bg-[#2E7D32]/5 transition-all"
            >
              <MessageCircle className="h-4 w-4 fill-emerald-600/10 text-emerald-600" />
              <span>WhatsApp</span>
            </a>
            <button
              onClick={onBookClick}
              className="px-6 py-2.5 bg-[#2E7D32] hover:bg-[#246328] text-white font-semibold text-xs rounded-full uppercase tracking-widest shadow-md shadow-[#2E7D32]/10 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-[#24313A] hover:bg-neutral-100 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#F8F5F0]/95 backdrop-blur-2xl border-b border-brand-sage-light/20 px-6 py-8 space-y-4 shadow-xl">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleNavLinkClick(e, link.href);
                }}
                className="text-sm font-semibold tracking-wider text-[#24313A]/90 hover:text-[#2E7D32] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          
          <div className="pt-6 flex flex-col space-y-3 border-t border-[#24313A]/5">
            <a
              href="https://wa.me/919841407561"
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-center items-center space-x-2 px-4 py-3 border border-emerald-600/20 text-[#2E7D32] font-semibold rounded-full hover:bg-emerald-50 text-xs uppercase tracking-wider"
            >
              <MessageCircle className="h-4 w-4 fill-[#2E7D32]/10 text-[#2E7D32]" />
              <span>WhatsApp</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full py-3 bg-[#2E7D32] text-white font-semibold rounded-full shadow-md text-center hover:bg-[#246328] text-xs uppercase tracking-wider"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
