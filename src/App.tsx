import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Testimonials from "./components/Testimonials";
import WhoWeHelp from "./components/WhoWeHelp";
import Services from "./components/Services";
import About from "./components/About";
import WhyChoose from "./components/WhyChoose";
import TrustStats from "./components/TrustStats";
import ConsultationHours from "./components/ConsultationHours";
import BookingForm from "./components/BookingForm";
import FAQs from "./components/FAQs";
import Contact from "./components/Contact";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import BookAppointmentPage from "./components/BookAppointmentPage";

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener("popstate", handleLocationChange);
    return () => {
      window.removeEventListener("popstate", handleLocationChange);
    };
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBookClick = () => {
    navigateTo("/book-appointment");
  };

  if (currentPath === "/book-appointment") {
    return (
      <BookAppointmentPage onBackToHome={() => navigateTo("/")} />
    );
  }

  return (
    <div id="website-root-container" className="min-h-screen bg-[#F8F5F0] flex flex-col font-sans select-none antialiased">
      
      {/* 1. Sticky Navigation Bar */}
      <Navbar onBookClick={handleBookClick} currentPath={currentPath} onNavigate={navigateTo} />

      {/* 2. Vertically Flowing Content Columns */}
      <main className="grow mt-28 mb-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-24 sm:space-y-32">
          
          {/* Hero Segment */}
          <section id="hero" className="scroll-mt-32">
            <Hero onBookClick={handleBookClick} />
          </section>

          {/* Testimonial Marquee - Placed DIRECTLY below Hero, before About! */}
          <section id="testimonials" className="scroll-mt-32">
            <Testimonials />
          </section>

          {/* Who We Help Spectrum (Replaces old Languages block) */}
          <section id="who-we-help" className="scroll-mt-32">
            <WhoWeHelp />
          </section>

          {/* Specialized Services Pillars */}
          <section id="services" className="scroll-mt-32">
            <Services onBookClick={handleBookClick} />
          </section>

          {/* Meet Dr. Kumaran Biography */}
          <section id="about" className="scroll-mt-32">
            <About />
          </section>

          {/* Why Choose K Point Core Values */}
          <section id="why-choose" className="scroll-mt-32">
            <WhyChoose />
          </section>

          {/* Dynamic Trust Stats counters */}
          <section id="trust" className="scroll-mt-32">
            <TrustStats />
          </section>

          {/* Clinic Consultation Schedules */}
          <section id="schedules" className="scroll-mt-32">
            <ConsultationHours />
          </section>

          {/* Request intake booking form card */}
          <section id="booking-section" className="scroll-mt-32">
            <BookingForm />
          </section>

          {/* Frequently Asked Questions */}
          <section id="faqs" className="scroll-mt-32">
            <FAQs />
          </section>

          {/* Interactive Chennai Google Maps & Contact info cards */}
          <section id="contact" className="scroll-mt-32">
            <Contact />
          </section>

          {/* Final closing CTA block before Footer */}
          <section id="final-cta" className="scroll-mt-32">
            <FinalCTA onBookClick={handleBookClick} />
          </section>

        </div>
      </main>

      {/* 3. Footer */}
      <Footer />
    </div>
  );
}
