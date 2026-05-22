"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Counter = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start > end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}</span>;
};

export default function Transformations() {
  const stats = [
    { label: "Active Members", value: 1200, suffix: "+" },
    { label: "Successful Transformations", value: 850, suffix: "+" },
    { label: "Expert Trainers", value: 15, suffix: "+" },
    { label: "Google Rating", value: 4.9, suffix: "⭐" },
  ];

  return (
    <section id="transformations" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-red/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-red font-bold uppercase tracking-wider text-sm mb-4 block">
            Real Results. Real People.
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-heading uppercase tracking-tight mb-6">
            Your Transformation <br />
            <span className="text-brand-silver">Starts Today</span>
          </h2>
          <p className="text-brand-silver/80 text-lg">
            Don't just take our word for it. See the dedication, discipline, and outstanding results of our members who believed in themselves.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={index}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-black font-heading text-brand-white mb-2 text-glow">
                <Counter end={stat.value} />
                <span className="text-brand-red">{stat.suffix}</span>
              </div>
              <div className="text-brand-silver font-bold uppercase tracking-wider text-xs md:text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Before / After Placeholders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((_, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              key={index}
              className="glass-card rounded-2xl overflow-hidden p-2"
            >
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden group">
                <img
                  src={`https://images.unsplash.com/photo-${index % 2 === 0 ? "1571019613454-1cb2f99b2d8b" : "1534438327276-14e5300c3a48"}?q=80&w=1000&auto=format&fit=crop`}
                  alt="Transformation"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-50 grayscale hover:grayscale-0 hover:opacity-100"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-brand-black/80 px-6 py-3 rounded-full border border-white/20 backdrop-blur-md">
                    <span className="text-brand-white font-bold tracking-wider uppercase text-sm">
                      Transformation {index + 1}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
