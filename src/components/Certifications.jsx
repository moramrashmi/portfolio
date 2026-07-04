import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Database, Calendar } from 'lucide-react';

const certifications = [
  {
    title: "Full Stack Development (MERN Stack)",
    issuer: "SmartBridge",
    year: "2025",
    type: "Development"
  },
  {
    title: "Salesforce Certified Agentforce Specialist",
    issuer: "Salesforce",
    year: "2025",
    type: "Cloud / AI"
  },
  {
    title: "Quantum Fundamentals Program",
    issuer: "Amaravati Quantum Valley",
    year: "2026",
    type: "Core Science"
  },
  {
    title: "NPTEL — Industry 4.0 and IoT",
    issuer: "NPTEL",
    year: "2025",
    type: "IoT"
  },
  {
    title: "Cybersecurity Workshop",
    issuer: "Kali Linux",
    year: "2025",
    type: "Security"
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 relative overflow-hidden bg-navy-950/20">
      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold font-sans"
          >
            Certifications & <span className="bg-gradient-to-r from-accentBlue to-accentPurple text-transparent bg-clip-text font-sans">Credentials</span>
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accentBlue to-accentPurple mx-auto mt-4 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="glass-card p-6 rounded-2xl flex flex-col justify-between border border-white/5 hover:border-accentBlue/20 hover:shadow-lg hover:shadow-accentBlue/5 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Decorative orb */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-accentBlue/10 to-accentPurple/10 rounded-full blur-xl group-hover:scale-125 transition-transform duration-300" />

              <div>
                {/* Header Icon */}
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accentBlue mb-5 group-hover:text-accentPurple transition-colors duration-300">
                  {cert.type === "Security" ? (
                    <ShieldCheck className="w-5 h-5" />
                  ) : cert.type === "Development" ? (
                    <Database className="w-5 h-5" />
                  ) : (
                    <Award className="w-5 h-5" />
                  )}
                </div>

                {/* Info */}
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#4facfe] bg-[#4facfe]/10 border border-[#4facfe]/20 px-2 py-0.5 rounded">
                  {cert.type}
                </span>

                <h3 className="text-sm md:text-base font-bold text-slate-100 font-sans mt-3 group-hover:text-accentBlue transition-colors duration-300 leading-snug">
                  {cert.title}
                </h3>
              </div>

              {/* Issuer & Year */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5 text-xs text-slate-400 font-sans">
                <span className="font-semibold text-slate-300">{cert.issuer}</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-accentBlue" />
                  {cert.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
