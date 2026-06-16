import React from "react";
import { Phone, MapPin, MessageCircle, ArrowRight, CheckCircle2, ShieldCheck, Compass } from "lucide-react";

export default function Contact() {
  return (
    <div id="contact" className="bg-white rounded-[2.5rem] p-8 sm:p-12 lg:p-16 border border-[#2E7D32]/5 shadow-sm relative overflow-hidden">
      
      {/* Background soft styling blurs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#2E7D32]/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#D4A373]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="space-y-12">
        
        {/* Main Grid: Content (Left) & Premium Visual (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Clinic Details & Location card */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            <div className="space-y-4">
              {/* Location Badge */}
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#2E7D32] bg-[#2E7D32]/5 px-3.5 py-1.5 rounded-full border border-[#2E7D32]/10 inline-block font-sans">
                Location
              </span>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-[#24313A] tracking-tight leading-tight">
                Visit K Point <br className="hidden sm:inline" />Counselling Centre
              </h2>
              
              <p className="text-[#24313A]/75 text-sm sm:text-base font-light leading-relaxed max-w-xl">
                We welcome individuals, couples, students, professionals, and families seeking a supportive and confidential counselling environment in Chennai.
              </p>
            </div>

            {/* Premium Location Card */}
            <div className="bg-[#F8F5F0]/60 p-6 sm:p-8 rounded-[2rem] border border-neutral-200/50 space-y-6">
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#2E7D32]/15 text-[#2E7D32] rounded-2xl shrink-0">
                  <MapPin className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div className="space-y-2 text-left">
                  <h4 className="font-serif font-black text-lg text-[#24313A] tracking-tight flex items-center gap-1.5">
                    K Point Counselling Centre
                  </h4>
                  <p className="text-sm text-[#24313A]/85 font-light leading-relaxed">
                    New #37, Old #19, 12th Avenue,<br />
                    Ashok Nagar,<br />
                    Chennai – 600083
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-neutral-200/50" />

              {/* Landmark & Contact row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1 text-left">
                {/* Landmark */}
                <div className="space-y-1">
                  <span className="text-[9px] font-black uppercase tracking-wider text-[#D4A373]">Landmark</span>
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#24313A] font-semibold">
                    <Compass className="w-4 h-4 text-[#2E7D32]" />
                    <span>Opposite New Avalon Salon</span>
                  </div>
                </div>

                {/* Contact phone list */}
                <div className="space-y-1">
                  <span className="text-[9px] font-black uppercase tracking-wider text-[#D4A373]">Phone Lines</span>
                  <div className="text-xs sm:text-sm font-bold text-[#24313A] space-y-0.5">
                    <a href="tel:+919841407561" className="hover:text-[#2E7D32] block transition-colors">+91 98414 07561</a>
                    <a href="tel:+919841154429" className="hover:text-[#2E7D32] block transition-colors">+91 98411 54429</a>
                  </div>
                </div>
              </div>

            </div>

            {/* Layout buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <a
                href="https://maps.google.com/?q=K+Point+Counselling+Centre+Ashok+Nagar+Chennai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-[#2E7D32] hover:bg-[#205723] text-white font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full shadow-lg shadow-[#2E7D32]/10 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>Get Directions</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/919841407561"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white border border-neutral-200 hover:border-[#2E7D32] text-[#2E7D32] font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4.5 h-4.5 fill-[#2E7D32]/5 text-[#2E7D32]" />
                <span>WhatsApp Us</span>
              </a>
            </div>

          </div>

          {/* Right Block: Premium Artwork / Image of the clinic environment */}
          <div className="lg:col-span-5 h-full flex flex-col justify-center relative">
            <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
              
              {/* Background ambient gold aura glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#2E7D32]/5 to-[#D4A373]/10 rounded-[2.5rem] blur-2xl z-0" />
              
              {/* Premium curated image container */}
              <div className="relative z-10 rounded-[24px] overflow-hidden bg-white border border-neutral-200/50 shadow-xl aspect-square lg:aspect-[4/5] flex items-center justify-center">
                <img
                  src="https://www.image2url.com/r2/default/images/1781548360555-a7f17bef-d6c9-4620-9cdb-4aec7bb89139.png"
                  alt="K Point premium clinic consultation environment"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual calming subtle overlay text */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md px-5 py-4 rounded-[1.25rem] border border-white/40 text-left shadow-md flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#2E7D32] shrink-0" />
                  <div className="leading-snug">
                    <p className="text-xs font-black text-[#24313A]">Professional Safe Haven</p>
                    <span className="text-[10px] text-[#24313A]/60">Clean, elegant clinical checkrooms</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Trust Badges row - beautifully crafted */}
        <div className="pt-8 border-t border-neutral-200/50">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            
            {/* Badge 1 */}
            <div className="flex items-center gap-3 justify-center sm:justify-start bg-[#F8F5F0]/40 p-4.5 rounded-2xl border border-neutral-200/40">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#2E7D32] flex items-center justify-center shrink-0 border border-emerald-100">
                <CheckCircle2 className="w-4.5 h-4.5 stroke-[2.5]" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#24313A] text-left leading-tight">
                Easily Accessible Location
              </span>
            </div>

            {/* Badge 2 */}
            <div className="flex items-center gap-3 justify-center sm:justify-start bg-[#F8F5F0]/40 p-4.5 rounded-2xl border border-neutral-200/40">
              <div className="w-8 h-8 rounded-full bg-amber-50 text-[#D4A373] flex items-center justify-center shrink-0 border border-amber-100">
                <CheckCircle2 className="w-4.5 h-4.5 stroke-[2.5]" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#24313A] text-left leading-tight">
                By Appointment Only
              </span>
            </div>

            {/* Badge 3 */}
            <div className="flex items-center gap-3 justify-center sm:justify-start bg-[#F8F5F0]/40 p-4.5 rounded-2xl border border-neutral-200/40">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#2E7D32] flex items-center justify-center shrink-0 border border-emerald-100">
                <CheckCircle2 className="w-4.5 h-4.5 stroke-[2.5]" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#24313A] text-left leading-tight">
                Safe & Confidential Environment
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
