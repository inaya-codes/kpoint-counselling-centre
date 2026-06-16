import React from "react";
import { MessageCircle, Heart, Award, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";
import Logo from "./Logo";

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center py-6 sm:py-10">
      
      {/* LEFT COLUMN: Clear Branding & Message (Color Theme focus) */}
      <div className="lg:col-span-7 space-y-8 text-left">
        
        {/* Logo and Minimalist Introduction Grid */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2E7D32] bg-[#2E7D32]/5 px-3.5 py-1.5 rounded-full border border-[#2E7D32]/10 inline-block font-sans">
              Welcome to
            </span>
          </div>
          
          {/* Prominent K POINT branding banner overlay with logo */}
          <div className="pt-2 pb-1">
            <Logo size="lg" className="transform origin-left scale-110 mb-4" />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-black text-[#24313A] tracking-tight leading-[1.1] mt-2">
            A Safe Space for <span className="text-[#2E7D32] italic font-serif">Clarity</span>, Healing & Growth
          </h1>
          
          <p className="text-[#24313A]/80 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-xl">
            Professional counselling services for individuals, couples, students, and families seeking support, guidance, and meaningful change.
          </p>
        </div>

        {/* Premium Service badges */}
        <div className="space-y-3 pt-2">
          <h4 className="text-[10px] uppercase tracking-[0.15em] font-extrabold text-[#24313A]/50">
            Primary Therapeutic Focus Areas
          </h4>
          <div className="flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-50 text-[#2E7D32] border border-[#2E7D32]/10 rounded-xl text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]" />
              Relationship Counselling
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-50 text-[#D4A373] border border-[#D4A373]/10 rounded-xl text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A373]" />
              Career Counselling
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-55 px-3.5 py-2 bg-neutral-50 text-[#24313A] border border-neutral-300/30 rounded-xl text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#24313A]" />
              Disability Counselling
            </span>
          </div>
        </div>

        {/* Crisp Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto px-8 py-4 bg-[#2E7D32] hover:bg-[#205723] text-white font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full shadow-lg shadow-[#2E7D32]/15 hover:shadow-[#2E7D32]/25 cursor-pointer transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="https://wa.me/919841407561"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-white border border-neutral-200 hover:border-[#2E7D32] text-[#2E7D32] font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full flex items-center justify-center gap-2 shadow-xs transition-all hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4.5 h-4.5 fill-[#2E7D32]/5 text-[#2E7D32]" />
            <span>WhatsApp Us</span>
          </a>
        </div>

      </div>

      {/* RIGHT COLUMN: Rounded Rectangle Portrait & Floating Badges */}
      <div className="lg:col-span-5 h-full flex flex-col justify-center relative">
        <div className="relative mx-auto w-full max-w-[400px] lg:max-w-none">
          
          {/* Subtle elegant background ambient design blob */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-[#2E7D32]/10 to-[#D4A373]/10 rounded-[3rem] blur-2xl z-0" />
          
          {/* The portrait card itself (A soft rounded card with subtle shadow and premium aesthetic) */}
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden bg-white border border-[#263238]/5 shadow-xl aspect-[3/4]">
            
            <img
              src="https://www.image2url.com/r2/default/images/1781545437106-3c28edd5-fa41-4834-bf62-f9b26551afcc.png"
              alt="Dr. Kumaran K - Counselling Psychologist"
              className="w-full h-full object-cover origin-[50%_20%] scale-[1.3] transition-transform duration-700 hover:scale-[1.35]"
              referrerPolicy="no-referrer"
            />
            
            {/* Dark elegant text frame overlay at the bottom */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#24313A] via-[#24313A]/70 to-transparent p-6 pt-16">
              <div className="space-y-1">
                <p className="text-[9px] uppercase tracking-[0.2em] font-extrabold text-[#D4A373]">
                  Lead Consultation Psychologist
                </p>
                <h3 className="font-serif font-black text-white text-xl sm:text-2xl tracking-normal">
                  Dr. Kumaran K
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-white/80 font-mono tracking-wider">
                  <span>M.Sc., M.Phil., Ph.D.</span>
                  <span className="opacity-40">•</span>
                  <span className="text-[#D4A373]">Counselling Psychologist</span>
                </div>
              </div>
            </div>

          </div>

          {/* Floating interactive card 1: Experience */}
          <div className="absolute -right-5 top-12 z-20 hidden sm:flex items-center gap-3 bg-white p-4 py-3.5 rounded-2xl shadow-xl border border-neutral-100 animate-bounce" style={{ animationDuration: "6s" }}>
            <div className="p-2 bg-emerald-50 rounded-xl text-[#2E7D32]">
              <Award className="w-5 h-5" />
            </div>
            <div className="text-left leading-tight">
              <p className="text-xs font-black text-[#24313A]">15+ Years</p>
              <span className="text-[10px] text-[#24313A]/60">Clinical Practice</span>
            </div>
          </div>



        </div>
      </div>

    </div>
  );
}
