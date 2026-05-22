"use client";

import { motion } from "framer-motion";
import { Dumbbell, Wind, Heart, ShieldCheck, NotebookPen, CreditCard, Music, Users } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    { icon: <Wind size={32} />, title: "Fully AC Gym", desc: "Train comfortably in our 1400 sq.ft fully air-conditioned facility." },
    { icon: <Users size={32} />, title: "Certified Trainers", desc: "Expert guidance from friendly trainers who won't ignore you." },
    { icon: <NotebookPen size={32} />, title: "Personalized Plans", desc: "Customized workout and diet charts based on your body." },
    { icon: <Heart size={32} />, title: "Women Friendly", desc: "A safe, respectful, and highly comfortable unisex environment." },
    { icon: <Dumbbell size={32} />, title: "Modern Equipment", desc: "Well-maintained, premium machines for all muscle groups." },
    { icon: <Music size={32} />, title: "Energetic Vibes", desc: "Zumba, Yoga, Boxing, and highly motivating music." },
    { icon: <ShieldCheck size={32} />, title: "Hygienic Space", desc: "Spotless floors, clean equipment, and fresh washrooms." },
    { icon: <CreditCard size={32} />, title: "Affordable Pricing", desc: "Premium international gym experience at local rates." },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-24 bg-brand-dark border-t border-b border-white/5 relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-red font-bold uppercase tracking-wider text-sm mb-4 block">
            Why Asian Fitness Center?
          </span>
          <h2 className="text-4xl md:text-5xl font-black font-heading uppercase tracking-tight mb-6">
            The Ultimate Fitness <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-white">Experience</span>
          </h2>
          <p className="text-brand-silver/80 text-lg">
            We solve the common gym problems: no more feeling ignored, no more unhygienic equipment, and no more confusion.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="glass-card p-8 rounded-2xl hover:border-brand-red/50 hover:bg-white/5 transition-all group"
            >
              <div className="w-14 h-14 bg-brand-black rounded-full flex items-center justify-center text-brand-red mb-6 border border-white/10 group-hover:scale-110 group-hover:box-glow transition-all">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-heading uppercase">{feature.title}</h3>
              <p className="text-brand-silver/70 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
