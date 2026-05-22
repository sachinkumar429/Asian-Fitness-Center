"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-brand-black border-t border-white/5 relative">
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-red/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3"
          >
            <span className="text-brand-red font-bold uppercase tracking-wider text-sm mb-4 block">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-black font-heading uppercase tracking-tight mb-8">
              Ready to <span className="text-brand-silver">Start?</span>
            </h2>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-brand-dark p-3 rounded-xl border border-white/10 text-brand-red shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider mb-1">Address</h4>
                  <p className="text-brand-silver/80 text-sm leading-relaxed">
                    Anandapur, East Kolkata Twp,<br />
                    Kolkata, West Bengal 700107
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-dark p-3 rounded-xl border border-white/10 text-brand-red shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider mb-1">Contact</h4>
                  <p className="text-brand-silver/80 text-sm">
                    <a href="tel:+918420926009" className="hover:text-brand-red transition-colors">+91 84209 26009</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-dark p-3 rounded-xl border border-white/10 text-brand-red shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wider mb-1">Hours</h4>
                  <p className="text-brand-silver/80 text-sm">
                    Mon - Sat: 6:00 AM - 10:00 PM<br />
                    Sun: Closed
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <a
                href="https://www.instagram.com/theasianfitnessofficial/"
                target="_blank"
                rel="noreferrer"
                className="bg-brand-dark hover:bg-brand-red p-3 rounded-full border border-white/10 transition-colors text-white"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href="https://www.facebook.com/asianfitnesskolkata/"
                target="_blank"
                rel="noreferrer"
                className="bg-brand-dark hover:bg-brand-red p-3 rounded-full border border-white/10 transition-colors text-white"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </motion.div>

          {/* Form & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-2/3"
          >
            <div className="glass-card rounded-3xl p-8 mb-8 border border-white/10">
              <h3 className="text-2xl font-bold font-heading uppercase text-white mb-6">Book a Free Trial</h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="bg-brand-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-red transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="bg-brand-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-red transition-colors"
                />
                <select className="bg-brand-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-red transition-colors md:col-span-2 appearance-none">
                  <option value="">Select Service</option>
                  <option value="weight-loss">Weight Loss</option>
                  <option value="muscle-building">Muscle Building</option>
                  <option value="yoga-zumba">Yoga & Zumba</option>
                  <option value="personal-training">Personal Training</option>
                </select>
                <button
                  type="button"
                  className="md:col-span-2 bg-brand-red hover:bg-brand-neon text-white px-8 py-4 rounded-xl font-bold transition-all box-glow uppercase tracking-wider mt-2"
                >
                  Submit Details
                </button>
              </form>
            </div>

            {/* Map */}
            <div className="h-64 rounded-3xl overflow-hidden border border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.2754668853757!2d88.40112111535492!3d22.5313398852033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0276d5452d3a95%3A0xc31248eb3ed9f579!2sAsian%20Fitness%20Center!5e0!3m2!1sen!2sin!4v1680123456789!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
