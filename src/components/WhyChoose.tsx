import React from "react";
import { Shield, Sparkles, Heart, Compass, Laptop, Award } from "lucide-react";

export default function WhyChoose() {
  const reasons = [
    {
      icon: Shield,
      title: "Confidential Sessions",
      desc: "Your session anonymity is held to absolute medical and clinical guidelines. All discussions, profiles, and logs remain 100% confidential.",
      color: "text-emerald-700 bg-emerald-50 border-emerald-100",
    },
    {
      icon: Sparkles,
      title: "Evidence-Based Counselling",
      desc: "Utilizing scientifically proven therapeutic modalities (CBT, psychotherapy, behavioral models) with proven rates of mental and emotional breakthrough.",
      color: "text-amber-700 bg-amber-50 border-amber-100",
    },
    {
      icon: Heart,
      title: "Compassionate Approach",
      desc: "A completely non-judgmental, gentle environment where you can speak honestly, feel deeply validated, and receive support with emotional warmth.",
      color: "text-[#24313A] bg-[#24313A]/5 border-[#24313A]/10",
    },
    {
      icon: Compass,
      title: "Personalized Guidance",
      desc: "No single framework fits everyone. Counselling scripts are custom tailored to target your absolute cognitive, relational, or student-driven desires.",
      color: "text-emerald-700 bg-emerald-50 border-emerald-100",
    },
    {
      icon: Laptop,
      title: "Online & In-Person Sessions",
      desc: "Flexible high-performance consultations. Visit Dr. Kumaran in-person at our premium Chennai clinic or log on via completely encrypted online platforms from any location.",
      color: "text-amber-700 bg-amber-50 border-amber-100",
    },
    {
      icon: Award,
      title: "Professional Expertise",
      desc: "Guided by a highly qualified practitioner (M.Sc., M.Phil., Ph.D.) possessing over 15 years of supportive therapeutic excellence.",
      color: "text-[#24313A] bg-[#24313A]/5 border-[#24313A]/10",
    },
  ];

  return (
    <div id="why-us" className="bg-white rounded-[2.5rem] p-8 sm:p-12 border border-[#2E7D32]/5 shadow-sm relative overflow-hidden">
      
      {/* Decorative vectors */}
      <div className="absolute inset-0 bg-[radial-gradient(#2E7D32_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

      <div className="relative space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2E7D32] bg-[#2E7D32]/5 px-3.5 py-1.5 rounded-full border border-[#2E7D32]/10 inline-block">
            Professional Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#24313A] tracking-tight">
            Why Individuals and Couples Choose K Point
          </h2>
          <p className="text-[#24313A]/75 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Our practice is defined by professional integrity, scientific rigor, and emotional security, supporting patients toward positive outcomes.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {reasons.map((reason, idx) => {
            const IconComponent = reason.icon;
            return (
              <div
                key={idx}
                className="group relative bg-[#F8F5F0]/40 rounded-3xl p-6 sm:p-8 border border-neutral-200/50 hover:border-[#2E7D32]/15 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Icon Circle */}
                <div className={`p-4 rounded-2xl w-fit ${reason.color} mb-6 transition-transform duration-300 group-hover:scale-105`}>
                  <IconComponent className="w-6 h-6" />
                </div>

                {/* Title */}
                <h3 className="font-serif font-black text-[#24313A] text-lg mb-3">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#24313A]/75 leading-relaxed font-light">
                  {reason.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
