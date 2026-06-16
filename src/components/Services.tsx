import React from "react";
import { Heart, Briefcase, Sparkles, Check, ArrowRight } from "lucide-react";

interface ServicesProps {
  onBookClick: () => void;
}

const servicesList = [
  {
    id: "relationship-counselling",
    title: "Relationship Counselling",
    tagline: "Cultivate deeper connections, together",
    description: "Support for couples and individuals wanting to foster deeper understanding, secure attachment, and healthy dynamic patterns.",
    icon: Heart,
    benefits: [
      "Improve communication",
      "Resolve conflicts",
      "Rebuild trust",
      "Strengthen emotional connection"
    ],
    bgColor: "bg-emerald-50/50",
    iconColor: "text-[#2E7D32] bg-[#2E7D32]/10",
    badge: "Primary Support"
  },
  {
    id: "career-counselling",
    title: "Career Counselling",
    tagline: "Pathways aligned with interest and purpose",
    description: "Guidance for students, working professionals, and those seeking vocational direction or facing major professional transitions.",
    icon: Briefcase,
    benefits: [
      "Career clarity",
      "Educational guidance",
      "Professional transitions",
      "Decision making support"
    ],
    bgColor: "bg-amber-50/50",
    iconColor: "text-[#D4A373] bg-[#D4A373]/10",
    badge: "Vocational Alignment"
  },
  {
    id: "disability-counselling",
    title: "Disability Counselling",
    tagline: "Empathetic, inclusive, and adaptive support",
    description: "Empowering adjustment coaching, long-term coping support, and family counseling for individuals with diverse accessibility needs.",
    icon: Sparkles,
    benefits: [
      "Emotional support",
      "Family guidance",
      "Adjustment counselling",
      "Personal growth support"
    ],
    bgColor: "bg-[#24313A]/5",
    iconColor: "text-[#24313A] bg-[#24313A]/10",
    badge: "Specialized Care"
  }
];

export default function Services({ onBookClick }: ServicesProps) {
  return (
    <div id="services" className="bg-white rounded-[2.5rem] p-8 sm:p-12 border border-[#2E7D32]/5 shadow-sm relative overflow-hidden">
      
      <div className="space-y-12">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2E7D32] bg-[#2E7D32]/5 px-3.5 py-1.5 rounded-full border border-[#2E7D32]/10 inline-block">
            Our Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#24313A] tracking-tight">
            Comprehensive Counselling Services
          </h2>
          <p className="text-[#24313A]/75 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Professional psychotherapeutic help focusing on building durable frameworks of understanding, healthy communication, and confident actions.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesList.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="group bg-[#F8F5F0]/40 rounded-[2rem] p-8 border border-neutral-200/50 flex flex-col justify-between hover:shadow-lg hover:border-[#2E7D32]/10 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div>
                  {/* Top Header Badge & Icon */}
                  <div className="flex justify-between items-center mb-6">
                    <div className={`p-4 rounded-2xl ${service.iconColor}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[9px] uppercase tracking-wider font-extrabold px-3 py-1 bg-white rounded-full text-[#24313A]/70 border border-neutral-100 shadow-3xs">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title and Tagline */}
                  <div className="space-y-1.5 mb-4">
                    <h3 className="font-serif font-black text-xl text-[#24313A]">
                      {service.title}
                    </h3>
                    <p className="text-xs font-medium text-[#D4A373] tracking-normal mb-2">
                      {service.tagline}
                    </p>
                  </div>

                  {/* Concise Description */}
                  <p className="text-xs sm:text-sm text-[#24313A]/75 leading-relaxed font-light mb-6">
                    {service.description}
                  </p>

                  {/* Bullet Benefits Checkbox */}
                  <div className="space-y-2 py-4 border-t border-neutral-200/50 mb-8">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#24313A]/85">
                        <Check className="w-4 h-4 text-[#2E7D32] shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Micro CTA */}
                <button
                  onClick={onBookClick}
                  className="w-full py-3 bg-white group-hover:bg-[#2E7D32] text-[#2E7D32] group-hover:text-white border border-neutral-200 group-hover:border-transparent text-xs uppercase tracking-widest font-bold rounded-xl shadow-3xs transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request session</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
