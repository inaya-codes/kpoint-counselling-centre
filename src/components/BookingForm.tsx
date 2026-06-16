import React, { useState } from "react";
import { Check, Calendar, ClipboardCheck, AlertCircle, ShieldAlert } from "lucide-react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    message: "",
  });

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
      if (!formData.name || !formData.phone || !formData.email || !formData.service || !formData.date) {
        setErrorMsg("Please complete all required fields so we can schedule your timeslot accurately.");
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      service: "",
      date: "",
      message: "",
    });
    setIsSubmitted(false);
  };

  const getWhatsAppURL = () => {
    const textMessage = `Hello Dr. Kumaran, I would like to confirm my consultation booking request at K Point Centre.
Name: ${formData.name}
Phone: ${formData.phone}
Service Needed: ${formData.service}
Proposed Date: ${formData.date}
Message: ${formData.message || "None"}`;

    return `https://wa.me/919841407561?text=${encodeURIComponent(textMessage)}`;
  };

  return (
    <div id="booking" className="bg-[#F8F5F0]/50 rounded-[2.5rem] p-8 sm:p-12 border border-[#2E7D32]/5 shadow-sm relative overflow-hidden">
      
      {/* Structural safe-space blurs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#2E7D32]/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4A373]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-4">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2E7D32] bg-[#2E7D32]/5 px-3.5 py-1.5 rounded-full border border-[#2E7D32]/10 inline-flex items-center gap-1.5 justify-center">
            <Calendar className="w-4.5 h-4.5 text-[#2E7D32]" />
            Intake Inquiry
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#24313A] tracking-tight">
            Book An Appointment
          </h2>
          <p className="text-[#24313A]/75 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Submit your request below. Our desk officer will coordinate with you to allocate a clinical in-person or fully encrypted virtual session slot.
          </p>
        </div>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {errorMsg && (
              <div className="p-4 bg-red-50 border border-red-100 text-red-800 rounded-2xl flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-650" />
                <p className="text-sm font-semibold">{errorMsg}</p>
              </div>
            )}

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div className="space-y-1.5">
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
                  className="w-full px-5 py-3.5 bg-white border border-neutral-200 focus:border-[#2E7D32] rounded-2xl text-[#24313A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/10 transition-all text-sm"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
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
                  className="w-full px-5 py-3.5 bg-white border border-neutral-200 focus:border-[#2E7D32] rounded-2xl text-[#24313A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/10 transition-all text-sm"
                />
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="block text-xs font-bold text-[#24313A]/70 uppercase tracking-wider">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. aditi@domain.com"
                  className="w-full px-5 py-3.5 bg-white border border-neutral-200 focus:border-[#2E7D32] rounded-2xl text-[#24313A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/10 transition-all text-sm"
                />
              </div>

              {/* Service Selection */}
              <div className="space-y-1.5">
                <label htmlFor="service" className="block text-xs font-bold text-[#24313A]/70 uppercase tracking-wider">
                  Required Service <span className="text-red-500">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-5 py-3.5 bg-white border border-neutral-200 focus:border-[#2E7D32] rounded-2xl text-[#24313A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/10 transition-all text-sm appearance-none cursor-pointer"
                >
                  <option value="">-- Choose Consultation Pillar --</option>
                  <option value="Relationship Counselling">Relationship Counselling</option>
                  <option value="Career Counselling">Career Counselling</option>
                  <option value="Disability Counselling">Disability Counselling</option>
                </select>
              </div>

              {/* Preferred Session Date */}
              <div className="space-y-1.5 md:col-span-2">
                <label htmlFor="date" className="block text-xs font-bold text-[#24313A]/70 uppercase tracking-wider">
                  Preferred Consultation Date <span className="text-red-500">*</span>
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-5 py-3.5 bg-white border border-neutral-200 focus:border-[#2E7D32] rounded-2xl text-[#24313A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/10 transition-all text-sm cursor-pointer"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5 md:col-span-2">
                <label htmlFor="message" className="block text-xs font-bold text-[#24313A]/70 uppercase tracking-wider">
                  Additional Context (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your goals (or preference of timing) briefly so we prepare your consultation record..."
                  className="w-full px-5 py-3.5 bg-white border border-neutral-200 focus:border-[#2E7D32] rounded-2xl text-[#24313A] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/10 transition-all text-sm"
                />
              </div>

            </div>

            {/* Submission triggers & confidentiality stamp */}
            <div className="text-center pt-4 space-y-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full max-w-md mx-auto px-8 py-4 bg-[#2E7D32] hover:bg-[#205723] text-white font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    <span>Processing Timeslots...</span>
                  </>
                ) : (
                  <>
                    <ClipboardCheck className="w-5 h-5" />
                    <span>Submit Request</span>
                  </>
                )}
              </button>

              {/* Prominent required confidence note */}
              <div className="flex items-center justify-center gap-1.5 text-xs text-[#24313A]/70 bg-white/40 py-2.5 px-4 rounded-full border border-neutral-200/40 w-fit mx-auto mt-2 shadow-3xs">
                <span className="text-[#2E7D32]" aria-hidden="true">🔐</span>
                <span className="font-semibold text-[#24313A]">All enquiries remain completely confidential.</span>
              </div>
            </div>

          </form>
        ) : (
          /* Elegant Success Screen */
          <div className="text-center space-y-6 py-6 animate-fadeIn">
            <div className="mx-auto w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-100 shadow-sm">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-serif font-black text-[#24313A]">
              Appointment Proposed Successfully!
            </h3>
            
            <div className="max-w-md mx-auto bg-white p-6 rounded-2xl text-left border border-neutral-100 shadow-xs space-y-3 text-sm">
              <p className="font-bold text-[#24313A]/50 uppercase tracking-widest text-[9px] border-b border-neutral-100 pb-2">
                RESERVATION RECORD
              </p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-neutral-450">Patient Name</span>
                  <span className="font-serif font-bold text-[#24313A]">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-450">Focus Area</span>
                  <span className="font-medium text-[#2E7D32]">{formData.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-450">Date Requested</span>
                  <span className="font-serif font-black text-[#D4A373]">{formData.date}</span>
                </div>
              </div>
            </div>

            <div className="max-w-lg mx-auto text-[#24313A]/85 font-light text-sm sm:text-base leading-relaxed space-y-4">
              <p>
                Thank you for taking this courageous step toward deep clarity, {formData.name}. Our clinic desk will contact you within 2 working hours to finalize your reservation.
              </p>
              <p className="font-semibold text-[#2E7D32]">
                Want to bypass waiting? Tap below to send this proposal directly via WhatsApp!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-6">
              <a
                href={getWhatsAppURL()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-emerald-650 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full shadow-lg transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.665.988 3.3.15 5.36.15 5.548 0 10.061-4.512 10.064-10.062.002-2.689-1.041-5.213-2.935-7.109C19.183 3.242 16.666 2.01 14 2.01c-5.548 0-10.061 4.515-10.064 10.066-.001 2.154.563 4.254 1.636 6.09l-.47 1.714 1.77-.464z" />
                </svg>
                <span>Confirm via WhatsApp Instantly</span>
              </a>

              <button
                onClick={handleReset}
                className="w-full sm:w-auto px-8 py-4 bg-neutral-200/50 hover:bg-neutral-200 text-[#24313A] font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full transition-all"
              >
                Another Submission
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
