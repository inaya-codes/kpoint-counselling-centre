import React, { useState, useEffect } from "react";
import { Users, Shield, Calendar, Sparkles } from "lucide-react";

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

function AnimatedNumber({ end, suffix = "", duration = 1500 }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const rate = Math.min(progress / duration, 1);
      setCount(Math.floor(rate * end));
      if (rate < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function TrustStats() {
  const stats = [
    {
      label: "Clients Supported",
      endValue: 500,
      suffix: "+",
      icon: Users,
      desc: "Anonymized individuals and families guided toward therapeutic resolution.",
      accent: "text-emerald-700 bg-emerald-50",
    },
    {
      label: "Years Experience",
      endValue: 15,
      suffix: "+",
      icon: Calendar,
      desc: "Outstanding clinical and supportive practice in counseling psychology.",
      accent: "text-amber-700 bg-amber-50",
    },
    {
      label: "Confidential Sessions",
      endValue: 100,
      suffix: "%",
      icon: Shield,
      desc: "Rigorous standards assuring total safety and zero breach or leakage.",
      accent: "text-emerald-700 bg-emerald-50",
    },
    {
      label: "Areas of Expertise",
      endValue: 4,
      suffix: "",
      icon: Sparkles,
      desc: "Relationship counseling, career transitions, student mental welfare, and adaptive disabilities.",
      accent: "text-amber-700 bg-amber-50",
    },
  ];

  return (
    <div id="trust-stats" className="bg-[#24313A] rounded-[2.5rem] p-8 sm:p-12 text-white border border-white/5 relative overflow-hidden">
      {/* Visual background ambient blurs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#2E7D32]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4A373]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative space-y-12">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D4A373] bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 inline-block font-sans">
            Measurable Impact
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-white tracking-tight">
            Our Commitment in Numbers
          </h2>
          <p className="text-white/70 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Establishing structural clarity and therapeutic success across Chennai and virtual online sessions.
          </p>
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white/5 p-6 sm:p-8 rounded-3xl border border-white/5 hover:border-[#D4A373]/10 hover:bg-white/[0.08] transition-all duration-300 text-center flex flex-col items-center group"
              >
                {/* Icon Container */}
                <div className={`p-4 rounded-2xl ${stat.accent} text-[#24313A] mb-6 transition-transform duration-300 group-hover:scale-110`}>
                  <IconComponent className="w-6 h-6" />
                </div>

                {/* Animated counter number with elegant serif */}
                <span className="text-4xl sm:text-5xl font-serif font-black tracking-tight text-white mb-2">
                  <AnimatedNumber end={stat.endValue} suffix={stat.suffix} />
                </span>

                {/* Stat label */}
                <h4 className="font-sans font-bold text-sm text-[#D4A373] uppercase tracking-wider mb-2">
                  {stat.label}
                </h4>

                {/* Subtitle / desc */}
                <p className="text-xs text-white/60 leading-relaxed font-light mt-1">
                  {stat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
