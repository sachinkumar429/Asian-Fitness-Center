"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Weight Loss",
      desc: "Burn fat efficiently with our specialized cardio and strength routines designed for maximum calorie burn.",
      img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Muscle Building",
      desc: "Gain pure muscle mass with our heavy lifting zones, customized protein diet charts, and expert spotting.",
      img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Yoga & Zumba",
      desc: "Improve flexibility and have fun! High-energy group sessions perfect for fitness enthusiasts of all ages.",
      img: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Boxing Training",
      desc: "Release stress and build endurance with our intense boxing sessions and heavy bag setups.",
      img: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1974&auto=format&fit=crop",
    },
  ];

  return (
    <section id="services" className="py-24 bg-brand-black">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-brand-red font-bold uppercase tracking-wider text-sm mb-4 block">
              Our Training Programs
            </span>
            <h2 className="text-4xl md:text-5xl font-black font-heading uppercase tracking-tight">
              Push Your Limits. <br />
              <span className="text-brand-silver">Reach Your Goals.</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="flex items-center gap-2 text-brand-white hover:text-brand-red transition-colors font-bold uppercase tracking-wider group"
          >
            View All Services
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              key={index}
              className="group relative h-96 rounded-3xl overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <div className="absolute inset-0">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent transition-opacity group-hover:opacity-90" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-500 translate-y-8 group-hover:translate-y-0">
                <h3 className="text-3xl font-black font-heading uppercase text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-brand-silver/90 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {service.desc}
                </p>
                <div className="inline-flex items-center gap-2 text-brand-red font-bold uppercase tracking-wider text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  Learn More <ArrowRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
