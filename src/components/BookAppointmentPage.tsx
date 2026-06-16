import React, { useState } from "react";
import { Check, Calendar, ClipboardCheck, AlertCircle, ArrowLeft, ShieldCheck, Heart, MessageCircle, Phone, Clock, Sun, CloudSun, Moon, Mail } from "lucide-react";
import Logo from "./Logo";

interface BookAppointmentPageProps {
  onBackToHome: () => void;
}

export default function BookAppointmentPage({ onBackToHome }: BookAppointmentPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  });

  const [selectedBlock, setSelectedBlock] = useState<"morning" | "afternoon" | "evening" | "">("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    setTimeout(() => {
      if (!formData.name || !formData.phone || !formData.service || !formData.date || !formData.time) {
        setErrorMsg("Please complete all required fields including choosing both a session block and a specific hourly time slot.");
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1000);
  };

  const getWhatsAppURL = () => {
    const message = `Hello K Point Counselling Centre,

I would like to request an appointment.

Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Preferred Date: ${formData.date}
Preferred Time: ${formData.time}

Thank you.`;

    return `https://wa.me/919841407561?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0] flex flex-col font-sans select-none antialiased">
      
      {/* Top bar with back-to-home trigger and Logo */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-neutral-200/40 py-5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex justify-between items-center">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#24313A]/75 hover:text-[#2E7D32] transition-colors group cursor-pointer focus:outline-none"
          >
            <ArrowLeft className="w-4.5 h-4.5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </button>
          
          <Logo size="sm" />

          {/* Spacer */}
          <div className="w-24 hidden sm:block" />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="grow py-12 sm:py-20 flex items-center justify-center relative overflow-hidden">
        
        {/* Soft elegant background blurs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#2E7D32]/5 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4A373]/5 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="w-full max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
          
          {/* Main Container Card */}
          <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 lg:p-16 border border-[#2E7D32]/5 shadow-xl shadow-brand-dark-text/[0.02] relative">
            
            {!isSubmitted ? (
              <div className="space-y-10 animate-fade-in">
                
                {/* Header Title Section */}
                <div className="text-center space-y-4 max-w-2xl mx-auto">
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#2E7D32] bg-[#2E7D32]/5 px-4 py-2 rounded-full border border-[#2E7D32]/10 inline-flex items-center gap-2 justify-center font-sans">
                    <Calendar className="w-4 h-4 text-[#2E7D32]" />
                    Private Booking Inquiry
                  </span>
                  
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-[#24313A] tracking-tight leading-tight">
                    Book an Appointment
                  </h1>
                  
                  <p className="text-[#24313A]/75 text-sm sm:text-base font-light leading-relaxed max-w-xl mx-auto">
                    Take the first step toward support, clarity, and positive change. Please provide your scheduling details below for a confidential intake session.
                  </p>
                </div>

                {/* Main Form Fields Grid */}
                <form onSubmit={handleSubmit} className="space-y-8">
                  {errorMsg && (
                    <div className="p-4 bg-red-50 border border-red-100 text-red-800 rounded-2xl flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-650" />
                      <p className="text-sm font-semibold">{errorMsg}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Full Name */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="name" className="block text-xs font-bold text-[#24313A]/70 uppercase tracking-wider">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Aditi Ramanan"
                        className="w-full px-5 py-3.5 bg-neutral-50/50 border border-neutral-200 focus:border-[#2E7D32] rounded-2xl text-[#24313A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/10 transition-all text-sm"
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="phone" className="block text-xs font-bold text-[#24313A]/70 uppercase tracking-wider">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +91 98414 07561"
                        className="w-full px-5 py-3.5 bg-neutral-50/50 border border-neutral-200 focus:border-[#2E7D32] rounded-2xl text-[#24313A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/10 transition-all text-sm"
                      />
                    </div>

                    {/* Email Address */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="email" className="block text-xs font-bold text-[#24313A]/70 uppercase tracking-wider">
                        Email Address <span className="text-neutral-450 font-normal">(Optional)</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. aditi@domain.com"
                        className="w-full px-5 py-3.5 bg-neutral-50/50 border border-neutral-200 focus:border-[#2E7D32] rounded-2xl text-[#24313A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/10 transition-all text-sm"
                      />
                    </div>

                    {/* Service Selection */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="service" className="block text-xs font-bold text-[#24313A]/70 uppercase tracking-wider">
                        Service Required <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 bg-neutral-50/50 border border-neutral-200 focus:border-[#2E7D32] rounded-2xl text-[#24313A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/10 transition-all text-sm cursor-pointer"
                      >
                        <option value="">-- Choose Counselling Pillar --</option>
                        <option value="Relationship Counselling">Relationship Counselling</option>
                        <option value="Career Counselling">Career Counselling</option>
                        <option value="Disability Counselling">Disability Counselling</option>
                      </select>
                    </div>

                    {/* Preferred Date */}
                    <div className="space-y-1.5 text-left md:col-span-2">
                      <label htmlFor="date" className="block text-xs font-bold text-[#24313A]/70 uppercase tracking-wider">
                        Preferred Appointment Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        required
                        min={new Date().toISOString().split("T")[0]}
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 bg-neutral-50/50 border border-neutral-200 focus:border-[#2E7D32] rounded-2xl text-[#24313A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/10 transition-all text-sm cursor-pointer"
                      />
                    </div>

                    {/* Preferred Time block selection (Interactive modern session cards) */}
                    <div className="space-y-3.5 text-left md:col-span-2">
                      <label className="block text-xs font-bold text-[#24313A]/70 uppercase tracking-wider">
                        Available Session Block <span className="text-red-500">*</span>
                      </label>
                      
                      {!formData.date ? (
                        <div className="p-8 bg-[#F8F5F0]/60 rounded-2.5xl border border-dashed border-neutral-300 text-center space-y-2">
                          <Clock className="w-8 h-8 text-[#2E7D32]/45 mx-auto animate-pulse" />
                          <p className="text-sm font-semibold text-[#24313A]/80">Please select a preferred date first</p>
                          <p className="text-xs text-[#24313A]/50">Choose an appointment date from the picker above to display hours.</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {[
                            {
                              id: "morning",
                              title: "Morning Session",
                              time: "9:00 AM – 12:30 PM",
                              icon: <Sun className="w-5 h-5 text-amber-500 font-bold" />,
                              emoji: "☀",
                              description: "First session peak engagement"
                            },
                            {
                              id: "afternoon",
                              title: "Afternoon Session",
                              time: "2:00 PM – 5:00 PM",
                              icon: <CloudSun className="w-5 h-5 text-orange-400 font-bold" />,
                              emoji: "🌤",
                              description: "Optimal midday counseling session"
                            },
                            {
                              id: "evening",
                              title: "Evening Session",
                              time: "6:00 PM – 8:30 PM",
                              icon: <Moon className="w-5 h-5 text-indigo-400 font-bold" />,
                              emoji: "🌙",
                              description: "In-depth quiet after-hours counsel"
                            }
                          ].map((session) => {
                            const isSelected = selectedBlock === session.id;
                            return (
                              <button
                                key={session.id}
                                type="button"
                                id={`session-block-${session.id}`}
                                onClick={() => {
                                  setSelectedBlock(session.id as "morning" | "afternoon" | "evening");
                                  setSelectedSlot("");
                                  setFormData((prev) => ({ ...prev, time: "" }));
                                }}
                                className={`p-5 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between h-full relative cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20 group ${
                                  isSelected
                                    ? "bg-[#2E7D32]/5 border-[#2E7D32] shadow-sm scale-[1.01]"
                                    : "bg-white border-neutral-200 hover:border-[#2E7D32]/40 hover:bg-[#F8F5F0]/30 hover:scale-[1.005]"
                                }`}
                              >
                                {isSelected && (
                                  <span className="absolute top-4 right-4 w-5 h-5 bg-[#2E7D32] rounded-full flex items-center justify-center text-white text-[10px] shadow-xs font-bold animate-scale-in">
                                    ✓
                                  </span>
                                )}
                                <div className="space-y-4">
                                  <div className="flex items-center gap-2">
                                    <div className={`p-2 rounded-xl transition-colors ${isSelected ? "bg-[#2E7D32]/10" : "bg-neutral-50 group-hover:bg-[#2E7D32]/5"}`}>
                                      {session.icon}
                                    </div>
                                    <h4 className="text-xs font-black uppercase tracking-wider text-[#24313A]">
                                      {session.title}
                                    </h4>
                                  </div>
                                  <div className="space-y-1 leading-tight">
                                    <p className="text-sm font-black text-[#24313A] tracking-tight">
                                      {session.emoji} {session.time}
                                    </p>
                                    <p className="text-[11px] text-[#24313A]/55 font-light">
                                      {session.description}
                                    </p>
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Step 2: AVAILABLE TIME SLOT (Dynamically generated hourly list) */}
                    {formData.date && selectedBlock && (
                      <div className="space-y-3.5 text-left md:col-span-2 animate-fade-in py-1">
                        <div className="flex items-center justify-between">
                          <label className="block text-xs font-bold text-[#24313A]/70 uppercase tracking-wider">
                            Available Time Slot <span className="text-red-500">*</span>
                          </label>
                          <span className="text-[10px] bg-[#2E7D32]/10 text-[#2E7D32] px-2.5 py-1 rounded-md font-semibold uppercase tracking-wider">
                            1-Hour Appointments
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {(() => {
                            const hourlySlots: Record<"morning" | "afternoon" | "evening", string[]> = {
                              morning: ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM"],
                              afternoon: ["2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
                              evening: ["6:00 PM", "7:00 PM", "8:00 PM"],
                            };
                            const slots = hourlySlots[selectedBlock] || [];
                            
                            return slots.map((slot) => {
                              const isSelected = selectedSlot === slot;
                              const blockName = selectedBlock === "morning"
                                ? "Morning"
                                : selectedBlock === "afternoon"
                                ? "Afternoon"
                                : "Evening";
                              
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  id={`time-slot-${slot.replace(":", "-").replace(" ", "-")}`}
                                  onClick={() => {
                                    setSelectedSlot(slot);
                                    setFormData((prev) => ({
                                      ...prev,
                                      time: `${blockName} Session (${slot})`
                                    }));
                                  }}
                                  className={`p-3.5 rounded-xl text-center font-bold text-xs tracking-wide transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/25 shadow-2xs flex items-center justify-center gap-1.5 ${
                                    isSelected
                                      ? "bg-[#2E7D32] text-white border border-[#2E7D32] scale-[1.02] shadow-md"
                                      : "bg-white border border-[#2E7D32] text-[#24313A] hover:bg-[#2E7D32]/5 hover:scale-[1.01]"
                                  }`}
                                >
                                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3.5] animate-scale-in" />}
                                  <span>{slot}</span>
                                </button>
                              );
                            });
                          })()}
                        </div>
                      </div>
                    )}

                    {/* Additional Notes */}
                    <div className="space-y-1.5 md:col-span-2 text-left">
                      <label htmlFor="notes" className="block text-xs font-bold text-[#24313A]/70 uppercase tracking-wider">
                        Additional Notes (Optional)
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={4}
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Briefly state your context, goals, or scheduling preferences..."
                        className="w-full px-5 py-3.5 bg-neutral-50/50 border border-neutral-200 focus:border-[#2E7D32] rounded-2xl text-[#24313A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/10 transition-all text-sm"
                      />
                    </div>

                  </div>

                  {/* Submission and Trust area */}
                  <div className="text-center space-y-6 pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full max-w-md mx-auto px-8 py-4 bg-[#2E7D32] hover:bg-[#205723] text-white font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full shadow-lg shadow-[#2E7D32]/10 transition-all cursor-pointer flex items-center justify-center gap-3 disabled:opacity-50 disabled:pointer-events-none"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                          <span>Assigning Time slots...</span>
                        </>
                      ) : (
                        <>
                          <ClipboardCheck className="w-5 h-5" />
                          <span>Request Intake Session</span>
                        </>
                      )}
                    </button>

                    {/* CONFIDENTIAL TRUST STATEMENT */}
                    <div className="flex items-center justify-center gap-2 text-xs text-[#24313A]/75 bg-[#F8F5F0] py-2.5 px-5 rounded-full border border-neutral-200/55 w-fit mx-auto shadow-3xs">
                      <ShieldCheck className="w-4 h-4 text-[#2E7D32]" />
                      <span className="font-semibold text-[#24313A]">All enquiries remain strictly confidential.</span>
                    </div>

                  </div>
                </form>

                {/* Contact block options */}
                <div className="pt-8 border-t border-neutral-200/50">
                  <p className="text-neutral-450 uppercase tracking-widest text-[9px] font-extrabold mb-4">
                    Need Immediate Urgent Booking Assistance?
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
                    
                    {/* Call Direct */}
                    <a
                      href="tel:+919841154429"
                      className="flex items-center gap-3 p-4 bg-neutral-50 hover:bg-[#F8F5F0] border border-neutral-200/50 rounded-2xl text-left transition-colors group"
                    >
                      <div className="p-2.5 bg-amber-50 text-[#D4A373] rounded-xl group-hover:bg-amber-100 transition-colors">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="leading-tight">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-[#D4A373]">Call Practice</span>
                        <div className="text-xs sm:text-sm font-bold text-[#24313A] pt-0.5">+91 98411 54429</div>
                      </div>
                    </a>

                    {/* WhatsApp Direct */}
                    <a
                      href="https://wa.me/919841407561"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 bg-neutral-50 hover:bg-[#F8F5F0] border border-neutral-200/50 rounded-2xl text-left transition-colors group"
                    >
                      <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-100 transition-colors">
                        <MessageCircle className="w-5 h-5 fill-current" />
                      </div>
                      <div className="leading-tight">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-[#D4A373]">WhatsApp Instant</span>
                        <div className="text-xs sm:text-sm font-bold text-[#24313A] pt-0.5">+91 98414 07561</div>
                      </div>
                    </a>

                  </div>
                </div>

                {/* Back to Home CTA anchor */}
                <div className="pt-4 text-center">
                  <button
                    onClick={onBackToHome}
                    className="text-xs font-semibold uppercase tracking-wider text-[#2E7D32] hover:underline cursor-pointer focus:outline-none"
                  >
                    Return to Main Page
                  </button>
                </div>

              </div>
            ) : (
              /* Success Screen */
              <div className="space-y-10 py-6 animate-fade-in text-left max-w-2xl mx-auto">
                <div className="text-center space-y-4">
                  <div className="mx-auto w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-100 shadow-sm">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-[#24313A] tracking-tight leading-tight">
                      Appointment Inquiry Received
                    </h3>
                    <p className="text-[#24313A]/75 text-sm sm:text-base font-light leading-relaxed max-w-xl mx-auto">
                      Thank you for contacting K Point Counselling Centre. Your appointment request has been received successfully. Our team will review your request and contact you shortly to confirm your appointment.
                    </p>
                  </div>
                </div>

                {/* Highlighted Warning/Info Box */}
                <div className="p-5 bg-amber-50/70 border border-amber-200/60 rounded-2xl flex items-start gap-3.5 text-amber-900 shadow-3xs">
                  <AlertCircle className="w-5.5 h-5.5 shrink-0 mt-0.5 text-[#D4A373]" />
                  <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                    Submitting this form does not automatically confirm an appointment. Your preferred date and time will be reviewed and confirmed by our team.
                  </p>
                </div>

                {/* Appointment Request Summary */}
                <div className="bg-[#F8F5F0]/70 p-6 sm:p-8 rounded-3xl border border-neutral-200/50 space-y-4 shadow-3xs">
                  <p className="font-extrabold text-[#D4A373] uppercase tracking-widest text-[10px] border-b border-neutral-200/40 pb-2.5">
                    Appointment Request Summary
                  </p>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-neutral-450">Client Name</span>
                      <strong className="font-serif font-bold text-[#24313A]">{formData.name}</strong>
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-neutral-450">Service Requested</span>
                      <strong className="font-medium text-[#2E7D32]">{formData.service}</strong>
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-neutral-450">Preferred Date</span>
                      <strong className="font-serif font-black text-[#D4A373]">{formData.date}</strong>
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-neutral-450">Preferred Time Slot</span>
                      <strong className="font-sans text-xs text-[#24313A]/85">{formData.time}</strong>
                    </div>
                  </div>
                </div>

                {/* WHAT HAPPENS NEXT? Section */}
                <div className="space-y-4">
                  <h4 className="text-xs font-black uppercase tracking-wider text-[#24313A] border-b border-neutral-200/40 pb-2">
                    WHAT HAPPENS NEXT?
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      "Appointment inquiry received",
                      "Availability review in progress",
                      "Confirmation call or WhatsApp message",
                      "Appointment slot finalized"
                    ].map((stepText, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3.5 bg-[#F8F5F0]/40 border border-neutral-200/30 rounded-xl">
                        <div className="w-5 h-5 bg-[#2E7D32]/10 text-[#2E7D32] rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                          ✓
                        </div>
                        <span className="text-xs font-semibold text-[#24313A]/90">{stepText}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Buttons and WhatsApp CTA */}
                <div className="space-y-6 pt-4 text-center">
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
                    <a
                      href={getWhatsAppURL()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full shadow-lg transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.665.988 3.3.15 5.36.15 5.548 0 10.061-4.512 10.064-10.062.002-2.689-1.041-5.213-2.935-7.109C19.183 3.242 16.666 2.01 14 2.01c-5.548 0-10.061 4.515-10.064 10.066-.001 2.154.563 4.254 1.636 6.09l-.47 1.714 1.77-.464z" />
                      </svg>
                      <span>Continue on WhatsApp</span>
                    </a>

                    <button
                      onClick={onBackToHome}
                      className="w-full sm:w-auto px-8 py-4 bg-neutral-100 hover:bg-neutral-200 text-[#24313A] font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full transition-all cursor-pointer focus:outline-none"
                    >
                      Back to Home
                    </button>
                  </div>

                  {/* Immediate Assistance section */}
                  <div className="pt-8 border-t border-neutral-200/50 space-y-4">
                    <p className="text-neutral-450 uppercase tracking-widest text-[10px] font-extrabold">
                      Need immediate assistance?
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-bold text-[#24313A] max-w-xl mx-auto">
                      <a href="tel:+919841407561" className="flex items-center gap-2 hover:text-[#2E7D32] transition-colors bg-[#F8F5F0] hover:bg-neutral-50 px-4 py-2.5 rounded-full border border-neutral-200/40">
                        <Phone className="w-3.5 h-3.5 text-[#2E7D32]" />
                        <span>+91 98414 07561</span>
                      </a>
                      <a href="tel:+919841154429" className="flex items-center gap-2 hover:text-[#2E7D32] transition-colors bg-[#F8F5F0] hover:bg-neutral-50 px-4 py-2.5 rounded-full border border-neutral-200/40">
                        <Phone className="w-3.5 h-3.5 text-[#2E7D32]" />
                        <span>+91 98411 54429</span>
                      </a>
                      <a href="mailto:godk6790@gmail.com" className="flex items-center gap-2 hover:text-[#2E7D32] transition-colors bg-[#F8F5F0] hover:bg-neutral-50 px-4 py-2.5 rounded-full border border-neutral-200/40 font-medium">
                        <Mail className="w-3.5 h-3.5 text-[#D4A373]" />
                        <span>godk6790@gmail.com</span>
                      </a>
                    </div>
                  </div>
                </div>

              </div>

            )}

          </div>

        </div>
      </main>

      {/* Aesthetic mini-footer */}
      <footer className="py-8 bg-[#24313A] text-white/50 text-[10px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>© {new Date().getFullYear()} K Point Counselling Practice. Private Clinical Session Booking System. Ashok Nagar, Chennai.</p>
        </div>
      </footer>

    </div>
  );
}
