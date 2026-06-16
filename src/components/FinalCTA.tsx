import React from "react";
import { MessageCircle, ArrowRight } from "lucide-react";

interface FinalCTAProps {
  onBookClick: () => void;
}

export default function FinalCTA({ onBookClick }: FinalCTAProps) {
  return (
    <div id="ready-first-step" className="bg-[#2E7D32] text-white rounded-[2.5rem] p-8 sm:p-16 text-center border border-[#2E7D32]/10 relative overflow-hidden shadow-xl">
      {/* Abstract warm gold & green circular visual filters */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4A373]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto space-y-8 relative z-10">
        
        {/* Section labels */}
        <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#D4A373] bg-white/10 px-4 py-2 rounded-full border border-white/10 inline-block font-sans">
          Begin Your Transition
        </span>

        {/* Title */}
        <h2 className="text-3xl sm:text-5xl font-serif font-black text-white tracking-tight leading-tight max-w-2xl mx-auto">
          Ready to Take the First Step?
        </h2>

        {/* Description */}
        <p className="text-emerald-100/90 text-sm sm:text-lg font-light max-w-xl mx-auto leading-relaxed">
          Whether you are navigating couples' communication blockages, choosing a career path, or adjusting to life challenges, you do not have to move forward alone.
        </p>

        {/* Dynamic Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-neutral-100 text-[#2E7D32] font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4 text-[#2E7D32]" />
          </button>

          <a
            href="https://wa.me/919841407561"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-[#235e26] hover:bg-[#1a471d] border border-white/20 hover:border-white text-white font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <MessageCircle className="w-4.5 h-4.5 fill-current text-white" />
            <span>WhatsApp Us</span>
          </a>
        </div>

        {/* Reassuring note */}
        <p className="text-xs text-emerald-100/60 font-light mt-4">
          🔒 Private Clinical Practice • HIPAA Compliant Ethics • Strict Non-Disclosure Rules Assured
        </p>

      </div>
    </div>
  );
}
