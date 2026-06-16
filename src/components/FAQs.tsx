import { useState } from "react";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqList: FAQItem[] = [
  {
    id: 1,
    question: "What can I expect during my first session?",
    answer: "Your first session is structured as a safe, welcoming intake consultation. Dr. Kumaran K will invite you to comfortably share your primary concerns and therapeutic goals in a supportive, non-judgmental environment. Together, you will co-design a personalized guidance plan tailored to your timeline and lifestyle."
  },
  {
    id: 2,
    question: "Do you offer online counselling?",
    answer: "Yes, we support premium encrypted virtual counselling globally. Online sessions are conducted via highly secure and confidential video platforms. Virtual therapy matches the absolute standards, success outcomes, and care of our physical clinic, making professional support highly accessible from anywhere."
  },
  {
    id: 3,
    question: "How do I book an appointment?",
    answer: "You can easily propose a session slot by filling out our Book An Appointment form above. Our clinic desk will connect with you via your preferred channel within 2 working hours to lock in your clinical in-person or virtual timeslot. You can also contact us instantly via call or WhatsApp."
  },
  {
    id: 4,
    question: "Are sessions confidential?",
    answer: "Utmost confidentiality is the core ethical standard of our counselling practice. Every single detail you discuss, clinical session notes, and register logs are strictly protected under professional practitioner-patient privilege. No information is ever shared with partners, employers, or third parties."
  }
];

export default function FAQs() {
  const [openId, setOpenId] = useState<number | null>(1); // default open first item

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div id="faqs" className="bg-[#F8F5F0]/30 rounded-[2.5rem] p-8 sm:p-12 border border-neutral-200/40 relative overflow-hidden">
      <div className="absolute top-10 right-0 w-80 h-80 rounded-full bg-emerald-50/10 blur-3xl -z-10" />
      <div className="absolute bottom-10 left-0 w-80 h-80 rounded-full bg-amber-50/10 blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2E7D32] bg-[#2E7D32]/5 px-3.5 py-1.5 rounded-full border border-[#2E7D32]/10 inline-flex items-center gap-1.5 justify-center">
            <HelpCircle className="w-4 h-4 text-[#2E7D32]" />
            Common Inquiries
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#24313A] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-[#24313A]/75 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Everything you need to know about preparing for your first consulting check-in, confidentiality systems, and session pathways.
          </p>
        </div>

        {/* Accordion wrapper */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqList.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border transition-all duration-300 ${
                  isOpen 
                  ? "border-[#2E7D32]/25 shadow-md shadow-emerald-950/[0.02]" 
                  : "border-neutral-200/50 hover:border-neutral-200"
                }`}
              >
                {/* Accordion header button */}
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif font-bold text-[#24313A] text-base sm:text-lg leading-snug">
                    {item.question}
                  </span>
                  
                  {/* Chevron Icon Container */}
                  <div className={`p-1.5 rounded-full border shrink-0 transition-transform duration-300 ${
                    isOpen 
                      ? "bg-[#2E7D32] text-white border-transparent rotate-180" 
                      : "bg-neutral-50 text-[#24313A]/65 border-neutral-150"
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Collapsible panel */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-[300px] opacity-100 border-t border-neutral-100" : "max-h-0 opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="px-6 py-5 text-[#24313A]/80 text-xs sm:text-sm font-light leading-relaxed">
                    {item.answer}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Urgent Contact Redirect */}
        <div className="mt-12 text-center p-6 bg-white rounded-2xl border border-neutral-250/30 max-w-3xl mx-auto">
          <p className="text-xs sm:text-sm font-light text-[#24313A]/80">
            Do you have any customized clinical requirements or questions not answered above? <br />
            <a href="#contact" className="text-[#2E7D32] font-semibold hover:underline inline-flex items-center gap-1.5 mt-1">
              <span>Connect with our support desk instantly</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}
