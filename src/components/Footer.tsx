import React from "react";
import { ArrowUp, Heart, Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#24313A] text-white pt-16 pb-8 relative overflow-hidden">
      
      {/* Decorative colored top accent border */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#2E7D32]/10 via-[#D4A373] to-[#2E7D32]/10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          
          {/* Logo & Descriptive tagline */}
          <div className="md:col-span-5 space-y-6">
            <Logo size="md" light={true} className="transform origin-left scale-110" />
            
            <p className="text-white/70 font-light text-xs sm:text-sm leading-relaxed max-w-sm">
              Helping individuals, couples, students, and families navigate life's relationship, career, and accessibility roadblocks with professional, compassionate guidance.
            </p>

            <blockquote className="text-xs italic text-[#D4A373] font-serif border-l-2 border-[#D4A373] pl-3 leading-relaxed max-w-sm">
              "Providing a safe, warm, and secure space supporting personal clarity and positive change."
            </blockquote>
          </div>

          {/* Core Services Links */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="font-serif font-black text-[#D4A373] text-sm uppercase tracking-widest">
              Our Practice Areas
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-white/70 font-light">
              <li>
                <a href="#services" className="hover:text-white hover:underline transition-colors block">
                  Relationship Counselling
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white hover:underline transition-colors block">
                  Career Counselling
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white hover:underline transition-colors block">
                  Disability Counselling
                </a>
              </li>
            </ul>
          </div>

          {/* Coordinates Summary */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="font-serif font-black text-[#D4A373] text-sm uppercase tracking-widest">
              Clinic Contact
            </h4>
            <div className="space-y-3.5 text-xs sm:text-sm text-white/75 font-light leading-relaxed">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                <span>
                  New #37, Old #19, 12th Avenue, <br />
                  Ashok Nagar, Chennai – 600083
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4A373] shrink-0" />
                <a href="mailto:godk6790@gmail.com" className="hover:underline hover:text-white">{`godk6790@gmail.com`}</a>
              </p>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a href="tel:+919841407561" className="hover:underline transition-colors font-medium">+91 98414 07561</a>
                  <a href="tel:+919841154429" className="hover:underline transition-colors font-medium">+91 98411 54429</a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Base copyright, scroll action */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-normal text-white/50">
          
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span>© {new Date().getFullYear()} K Point Counselling Practice. All rights reserved.</span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1 justify-center">
              Fostering mental healthcare and emotional wellbeing
            </span>
          </div>

          {/* Smooth back to top */}
          <button
            onClick={scrollUp}
            className="group flex items-center space-x-2 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-white rounded-full px-4.5 py-2 transition-all cursor-pointer focus:outline-none"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>

      </div>
    </footer>
  );
}
