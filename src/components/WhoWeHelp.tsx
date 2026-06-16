import React from "react";
import { User, Heart, GraduationCap, Briefcase, Home, Accessibility } from "lucide-react";

export default function WhoWeHelp() {
  const categories = [
    {
      title: "Adults",
      desc: "Navigating personal anxiety, stress, emotional blockages, life transitions, and self-discovery.",
      icon: User,
      bgColor: "bg-emerald-50 text-[#2E7D32]",
      borderColor: "border-[#2E7D32]/10",
    },
    {
      title: "Couples",
      desc: "Resolving relationship conflicts, restoring communication, rebuilding trust, and strengthening emotional bonds.",
      icon: Heart,
      bgColor: "bg-amber-50 text-[#D4A373]",
      borderColor: "border-[#D4A373]/10",
    },
    {
      title: "Students",
      desc: "Addressing academic stress, peer pressure, career confusion, anxiety, focus issues, and building emotional resilience.",
      icon: GraduationCap,
      bgColor: "bg-[#24313A]/5 text-[#24313A]",
      borderColor: "border-[#24313A]/10",
    },
    {
      title: "Professionals",
      desc: "Managing burnout, workplace pressure, work-life integration burdens, and facilitating mid-career transitions.",
      icon: Briefcase,
      bgColor: "bg-emerald-50 text-[#2E7D32]",
      borderColor: "border-[#2E7D32]/10",
    },
    {
      title: "Families",
      desc: "Cultivating healthy boundaries, improving systemic resolution, and managing parenting or generational differences.",
      icon: Home,
      bgColor: "bg-amber-50 text-[#D4A373]",
      borderColor: "border-[#D4A373]/10",
    },
    {
      title: "Individuals with Disabilities",
      desc: "Dedicated compassionate counseling, family support, coping strategies, and long-term adaptation guidance.",
      icon: Accessibility,
      bgColor: "bg-[#24313A]/5 text-[#24313A]",
      borderColor: "border-[#24313A]/10",
    },
  ];

  return (
    <div id="who-we-help" className="bg-[#F8F5F0] rounded-[2.5rem] p-8 sm:p-12 border border-[#2E7D32]/5 relative overflow-hidden">
      
      {/* Structural visual flow elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-50/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2E7D32] bg-[#2E7D32]/5 px-3.5 py-1.5 rounded-full border border-[#2E7D32]/10 inline-block">
            Support Spectrum
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#24313A] tracking-tight">
            Who We Help
          </h2>
          <p className="text-[#24313A]/75 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Providing tailored, safe, and professional psychological support for every phase of life's complex journey.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((cat, idx) => {
            const IconComponent = cat.icon;
            return (
              <div 
                key={idx} 
                className={`bg-white p-6 sm:p-8 rounded-3xl border ${cat.borderColor} shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-1`}
              >
                {/* Icon Badge */}
                <div className={`p-4 rounded-2xl w-fit ${cat.bgColor} mb-6`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                
                {/* Heading */}
                <h3 className="font-serif font-bold text-lg text-[#24313A] mb-3">
                  {cat.title}
                </h3>
                
                {/* Description */}
                <p className="text-xs sm:text-sm text-[#24313A]/75 leading-relaxed font-light">
                  {cat.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
