"use client";

import { motion } from "framer-motion";
import { ChevronRight, PhoneCall, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/80 via-brand-black/60 to-brand-black z-10" />
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Asian Fitness Center Gym"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="container mx-auto px-4 z-20 flex flex-col items-center text-center mt-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass-card px-4 py-2 rounded-full mb-8 flex items-center gap-2 border border-brand-red/30"
        >
          <div className="flex text-brand-red">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="currentColor" />
            ))}
          </div>
          <span className="text-xs md:text-sm font-semibold tracking-wider uppercase text-brand-silver">
            4.9 Rated by 494+ Members
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black font-heading tracking-tighter uppercase leading-[0.9] mb-6"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-silver">
            Transform Your
          </span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-neon text-glow">
            Body & Mind
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl text-lg md:text-xl text-brand-silver mb-10 font-medium"
        >
          Join Ruby Kolkata's Trusted Fully Air-Conditioned Fitness Center with Expert Trainers & Personalized Guidance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-neon text-white px-8 py-4 rounded-full font-bold transition-all box-glow uppercase tracking-wider group"
          >
            Start Your Free Trial
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="tel:+918420926009"
            className="flex items-center justify-center gap-2 bg-transparent border-2 border-white/20 hover:border-white hover:bg-white/5 text-white px-8 py-4 rounded-full font-bold transition-all uppercase tracking-wider"
          >
            <PhoneCall size={20} />
            Call Now
          </a>
        </motion.div>
      </div>

      {/* Bottom fade out */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-black to-transparent z-10" />
    </section>
  );
}
