import React from "react";
import { Award, GraduationCap, Heart, CheckCircle } from "lucide-react";

export default function About() {
  const qualifications = [
    { label: "Ph.D. in Psychology", institute: "Doctoral Degree", desc: "Scientific research and advanced therapeutic excellence." },
    { label: "M.Phil. in Psychology", institute: "Master of Philosophy", desc: "Specialized clinical training and deep client assessment skills." },
    { label: "M.Sc. in Psychology", institute: "Master of Science", desc: "Foundational behavioral science, clinical theory, and methodology." },
  ];

  return (
    <div id="about" className="bg-white rounded-[2.5rem] p-8 sm:p-12 border border-[#2E7D32]/5 shadow-sm relative overflow-hidden">
      
      {/* Decorative patterns */}
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-[#D4A373]/5 blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#2E7D32]/5 blur-3xl -z-10" />

      <div className="space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* Left Block: Professional portrait card with premium healthcare aesthetics */}
          <div className="md:col-span-5 relative">
            <div className="relative mx-auto max-w-[280px] md:max-w-none">
              
              {/* Soft rounded card with subtle shadows */}
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-xl border border-neutral-100 bg-brand-warm-bg block aspect-[3/4]">
                <img
                  src="https://www.image2url.com/r2/default/images/1781545437106-3c28edd5-fa41-4834-bf62-f9b26551afcc.png"
                  alt="Dr. Kumaran K - Lead Counselling Psychologist"
                  className="w-full h-full object-cover origin-[50%_20%] scale-[1.3] transition-transform duration-500 hover:scale-[1.35]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradient shade overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#24313A]/50 via-transparent to-transparent pointer-events-none" />
                
                {/* Supportive clinical confidentiality tag */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3.5 rounded-2xl border border-white/50 text-center shadow-xs">
                  <p className="font-serif italic font-bold text-[#24313A] text-xs leading-snug">
                    "Providing secure, completely confidential support."
                  </p>
                </div>
              </div>

              {/* Specialist stamp badge */}
              <div className="absolute -top-3 right-3 bg-[#2E7D32] text-white py-1.5 px-3.5 rounded-full shadow-md text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#D4A373]" />
                <span>Verified Specialist</span>
              </div>
            </div>
          </div>

          {/* Right Block: Biography & Focus */}
          <div className="md:col-span-7 space-y-6">
            
            <div className="space-y-3">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2E7D32] bg-[#2E7D32]/5 px-3.5 py-1.5 rounded-full border border-[#2E7D32]/10 inline-block font-sans">
                Professional Expertise
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#24313A] tracking-tight">
                Meet Dr. Kumaran
              </h2>
              <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#D4A373] font-mono">
                Counselling Psychologist
              </p>
            </div>

            <div className="space-y-4 text-[#24313A]/85 leading-relaxed font-light text-sm sm:text-base">
              <p>
                Dr. Kumaran K is a Counselling Psychologist dedicated to helping individuals, couples, students, and families navigate life's challenges through evidence-based psychological support.
              </p>
              <p>
                His clinical approach integrates empathetic active listening with scientifically supported guidance. He works closely with clients to unearth core obstacles, improve interpersonal communication, and co-create proactive solutions.
              </p>
            </div>

            {/* Structured focus checklist */}
            <div className="pt-4 border-t border-neutral-100 space-y-4">
              <h3 className="font-serif font-black text-[#24313A] text-base flex items-center gap-2">
                <Heart className="text-[#2E7D32] w-5 h-5 shrink-0" />
                Areas of Therapeutic Focus
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#24313A]/90 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2E7D32] shrink-0" />
                  <span>Relationship Counselling</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2E7D32] shrink-0" />
                  <span>Career Counselling</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2E7D32] shrink-0" />
                  <span>Disability Counselling</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2E7D32] shrink-0" />
                  <span>Emotional Wellbeing</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Qualifications Details Grid */}
        <div className="pt-8 border-t border-neutral-100">
          <h3 className="font-serif font-black text-[#24313A] text-lg mb-6 flex items-center gap-2">
            <GraduationCap className="text-[#2E7D32] w-6 h-6" />
            Academic Credentials
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {qualifications.map((qual, index) => (
              <div 
                key={index} 
                className="bg-[#F8F5F0] p-6 rounded-2xl border border-neutral-200/40 hover:border-[#2E7D32]/10 hover:bg-white transition-all duration-300"
              >
                <p className="font-serif font-black text-[#2E7D32] text-xs uppercase tracking-wider mb-0.5">
                  {qual.institute}
                </p>
                <h4 className="font-serif font-black text-lg text-[#24313A] leading-tight mb-2">
                  {qual.label}
                </h4>
                <p className="text-xs text-[#24313A]/70 leading-relaxed font-light">
                  {qual.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
