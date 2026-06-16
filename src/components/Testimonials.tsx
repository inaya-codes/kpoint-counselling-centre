import React from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    initials: "V.P.",
    text: "Dr. Kumaran created a safe and supportive environment. I felt heard, understood, and gained valuable clarity regarding my relationship concerns."
  },
  {
    initials: "V.S.",
    text: "Very patient listener who helped identify the root of the issue and provided practical guidance. I felt much more relaxed after the session."
  },
  {
    initials: "M.S.",
    text: "Excellent communication and clear guidance. The counselling sessions helped our family better understand and address our concerns."
  },
  {
    initials: "R.S.",
    text: "Professional, compassionate, and approachable. The sessions brought a sense of peace and helped me gain a healthier perspective."
  },
  {
    initials: "U.K.",
    text: "The consultation was insightful and productive. Dr. Kumaran took the time to understand my situation thoroughly."
  },
  {
    initials: "V.R.",
    text: "Supportive, thoughtful, and solution-focused. I left each session with greater confidence and direction."
  }
];

// Duplicate list to achieve gapless seamless horizontal marquee scrolling
const doubleReviews = [...reviews, ...reviews];

export default function Testimonials() {
  return (
    <div id="testimonials" className="bg-[#FAF9F5]/40 rounded-[2.5rem] py-12 border border-brand-sage-light/10 shadow-3xs relative overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .marquee-container:hover .marquee-track {
          animation-play-state: paused;
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 40s linear infinite;
        }
      `}} />
      
      <div className="relative space-y-10">
        
        {/* Section Heading & Subheading */}
        <div className="text-center max-w-3xl mx-auto px-6 space-y-3">
          <span className="text-xs font-bold tracking-widest text-[#2E7D32] uppercase bg-[#2E7D32]/5 px-3 py-1 rounded-full border border-[#2E7D32]/10 inline-block">
            Testimonials
          </span>
          <h2 className="text-3xl font-serif font-black text-brand-dark-text tracking-tight">
            What Clients Say
          </h2>
          <p className="text-brand-dark-text/75 text-sm font-light max-w-xl mx-auto leading-relaxed">
            Experiences shared by individuals who have received counselling and psychological support at K Point.
          </p>
        </div>

        {/* Continuous Infinite Scrolling Row */}
        <div className="marquee-container relative w-full overflow-hidden py-4">
          
          {/* Subtle elegant left and right gradient shade overlays to make it fade into the edge */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-white/90 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-white/90 to-transparent z-10 pointer-events-none" />

          <div className="marquee-track flex gap-5 px-4">
            {doubleReviews.map((review, index) => (
              <div
                key={index}
                className="w-[280px] sm:w-[340px] shrink-0 bg-white p-6 rounded-2xl border border-brand-sage-light/10 shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
              >
                {/* Visual quote & 5-Star indicator */}
                <div className="space-y-2 mb-4">
                  <div className="flex gap-0.5 text-brand-gold">
                    <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                  </div>
                  
                  <p className="text-brand-dark-text/85 text-xs sm:text-sm font-light leading-relaxed italic">
                    "{review.text}"
                  </p>
                </div>

                {/* Patient Initials */}
                <div className="pt-3 border-t border-brand-sage-light/5 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-brand-dark-text uppercase font-mono bg-brand-warm-bg px-2 py-1 rounded">
                    Patient {review.initials}
                  </span>
                  <span className="text-[10px] text-[#2E7D32] uppercase tracking-wider font-semibold font-sans">
                    Verified Care
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Note on confidentiality */}
        <div className="text-center px-4">
          <p className="text-[10.5px] text-brand-dark-text/60 bg-white/65 inline-block px-4 py-1.5 rounded-full shadow-3xs border border-brand-sage-light/8">
            *Details and names have been securely initialized to honor absolute clinical and therapeutic confidentiality boundaries.
          </p>
        </div>

      </div>
    </div>
  );
}
