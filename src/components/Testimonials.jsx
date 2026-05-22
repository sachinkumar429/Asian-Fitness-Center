"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rahul S.",
      role: "Working Professional",
      text: "Best gym near Ruby Hospital! The trainers actually pay attention to you unlike other places. The environment is extremely motivating.",
    },
    {
      name: "Priya M.",
      role: "Student",
      text: "As a beginner, I was scared of being judged. But Asian Fitness Center is so welcoming and women-friendly. I love the Zumba classes!",
    },
    {
      name: "Amit K.",
      role: "Fitness Enthusiast",
      text: "Fully AC, clean washrooms, and top-notch equipment. I lost 8kg in 3 months with their personalized diet guidance.",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-brand-black border-t border-white/5 relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-red font-bold uppercase tracking-wider text-sm mb-4 block">
            Success Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-black font-heading uppercase tracking-tight mb-6">
            What Our <span className="text-brand-silver">Members Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              key={i}
              className="glass-card p-8 rounded-3xl relative hover:border-brand-red/30 transition-colors"
            >
              <Quote className="absolute top-6 right-6 text-white/5" size={60} />
              <div className="flex text-brand-red mb-6">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-brand-silver/90 text-lg leading-relaxed mb-8 italic relative z-10">
                "{testimonial.text}"
              </p>
              <div>
                <h4 className="text-white font-bold font-heading uppercase tracking-wider">
                  {testimonial.name}
                </h4>
                <span className="text-brand-red text-sm font-medium">
                  {testimonial.role}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
