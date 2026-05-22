"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-dark border-t border-white/5 pt-16 pb-8 text-center relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl md:text-5xl font-black font-heading tracking-tighter text-white mb-6 uppercase">
          ASIAN <span className="text-brand-red">FITNESS</span>
        </h2>
        <p className="text-brand-silver/60 max-w-md mx-auto mb-10 text-sm">
          Ruby Kolkata's most trusted, fully air-conditioned unisex fitness center. Transform your body with personalized guidance.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-10">
          <a href="#about" className="text-brand-silver hover:text-white transition-colors text-sm uppercase tracking-wider font-semibold">About</a>
          <a href="#services" className="text-brand-silver hover:text-white transition-colors text-sm uppercase tracking-wider font-semibold">Services</a>
          <a href="#transformations" className="text-brand-silver hover:text-white transition-colors text-sm uppercase tracking-wider font-semibold">Transformations</a>
          <a href="#gallery" className="text-brand-silver hover:text-white transition-colors text-sm uppercase tracking-wider font-semibold">Gallery</a>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-silver/50 text-xs">
            © {new Date().getFullYear()} Asian Fitness Center. All Rights Reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-red flex items-center justify-center text-white transition-colors border border-white/10"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
