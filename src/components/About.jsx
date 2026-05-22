"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const points = [
    "Beginner-friendly supportive environment",
    "Personalized training approach for everyone",
    "Clean, hygienic, and fully air-conditioned",
    "Dedicated expert trainers available anytime"
  ];

  return (
    <section id="about" className="py-24 bg-brand-black relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 relative">
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
                alt="Personal Training at Asian Fitness Center"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="absolute -bottom-8 -right-8 glass-card p-6 rounded-2xl hidden md:block border border-brand-red/20 box-glow z-20">
              <h3 className="text-4xl font-black font-heading text-brand-white mb-1">10+</h3>
              <p className="text-brand-silver font-medium text-sm">Years Experience</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-brand-red font-bold uppercase tracking-wider text-sm mb-4 block">
              About Asian Fitness Center
            </span>
            <h2 className="text-4xl md:text-5xl font-black font-heading tracking-tight mb-6 uppercase leading-tight">
              More Than Just A Gym. <br />
              <span className="text-brand-silver">A Supportive Community.</span>
            </h2>
            <p className="text-brand-silver/80 text-lg mb-8 leading-relaxed">
              We understand that stepping into a gym can be intimidating. At Asian Fitness Center, our mission is to eliminate that fear. Located in Anandapur, East Kolkata Twp, we provide a safe, welcoming, and unisex environment designed for everyone — from college students to working professionals and housewives.
            </p>

            <ul className="space-y-4 mb-10">
              {points.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-neon shrink-0 mt-0.5" size={20} />
                  <span className="text-brand-white font-medium">{point}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="inline-block bg-white text-brand-black hover:bg-brand-silver px-8 py-3.5 rounded-full font-bold transition-all uppercase tracking-wider text-sm"
            >
              Know More About Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
