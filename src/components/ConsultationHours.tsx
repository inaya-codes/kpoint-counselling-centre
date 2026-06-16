import { Clock, Calendar, Check, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function ConsultationHours() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTimeState, setCurrentTimeState] = useState("");

  useEffect(() => {
    // Elegant system to calculate if consultation clinic is currently in open hours
    const checkAvailability = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const totalMinutes = currentHour * 60 + currentMinute;

      // Intervals:
      // Morning Slot: 9:00 AM - 12:30 PM (i.e. 540 to 750 minutes)
      // Evening Slot: 4:00 PM - 8:00 PM (i.e. 960 to 1200 minutes)
      const isMorningSlot = totalMinutes >= 540 && totalMinutes <= 750;
      const isEveningSlot = totalMinutes >= 960 && totalMinutes <= 1200;

      setIsOpen(isMorningSlot || isEveningSlot);
      setCurrentTimeState(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    };

    checkAvailability();
    const interval = setInterval(checkAvailability, 60000); // refresh every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-brand-primary p-1 bg-gradient-to-tr from-brand-primary to-emerald-800 rounded-[2.5rem] shadow-xl text-white">
      <div className="bg-emerald-950/40 backdrop-blur-md p-8 sm:p-10 rounded-[2.4rem] space-y-6">
        
        {/* Header indicator */}
        <div className="flex justify-between items-start">
          <div className="bg-white/10 p-3.5 rounded-2xl">
            <Clock className="w-6 h-6 text-brand-gold animate-pulse" />
          </div>
          
          {isOpen ? (
            <div className="flex items-center space-x-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 py-1.5 px-3.5 rounded-full text-xs font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Counselling Active</span>
            </div>
          ) : (
            <div className="flex items-center space-x-1.5 bg-brand-gold/15 text-brand-gold border border-brand-gold/25 py-1.5 px-3.5 rounded-full text-xs font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Counselling Closed</span>
            </div>
          )}
        </div>

        {/* Display Timing details */}
        <div className="space-y-2">
          <h3 className="font-serif font-bold text-2xl sm:text-3xl tracking-tight text-white">
            Consultation Hours
          </h3>
          <p className="text-emerald-100 text-sm font-light">
            We are accessible seven days a week, welcoming you for both offline consultations and encrypted virtual therapy.
          </p>
        </div>

        {/* Sessions Slots */}
        <div className="space-y-4 pt-4 border-t border-white/10">
          
          {/* Slot 1 */}
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-center space-x-3.5">
              <Calendar className="w-5 h-5 text-brand-sage-light" />
              <div>
                <p className="text-xs uppercase tracking-widest font-extrabold text-brand-gold">Morning Consultation</p>
                <p className="font-serif font-bold text-lg">09:00 AM – 12:30 PM</p>
              </div>
            </div>
            <span className="text-xs bg-emerald-500/10 text-emerald-300 px-2.5 py-1 rounded-full font-medium">Daily</span>
          </div>

          {/* Slot 2 */}
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-center space-x-3.5">
              <Calendar className="w-5 h-5 text-brand-sage-light" />
              <div>
                <p className="text-xs uppercase tracking-widest font-extrabold text-brand-gold">Evening Consultation</p>
                <p className="font-serif font-bold text-lg">04:00 PM – 08:00 PM</p>
              </div>
            </div>
            <span className="text-xs bg-emerald-500/10 text-emerald-300 px-2.5 py-1 rounded-full font-medium">Daily</span>
          </div>

        </div>

        {/* Real-time notice banner */}
        <div className="pt-3 flex items-start gap-2.5 text-xs text-emerald-100 bg-white/5 p-4 rounded-xl border border-white/5 leading-relaxed">
          <AlertCircle className="w-4.5 h-4.5 text-brand-gold shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-white">Live Clinic Clock: {currentTimeState || "9:00 AM"}</span>
            <p className="font-light mt-0.5">
              {isOpen 
                ? "Dr. Kumaran K is currently attending active counselling slots! Feel free to request your intake form below." 
                : "The consultant is currently rest-slot bound. Submit your request below, and we will contact you immediately at 9:00 AM."}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
