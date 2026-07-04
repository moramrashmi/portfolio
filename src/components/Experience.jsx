import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Building2 } from 'lucide-react';

const experiences = [
  {
    role: "Internet of Things (IoT) Intern",
    company: "Emertxe Information Technologies",
    period: "Mar 2026 – Apr 2026",
    bullets: [
      "Developed IoT applications using C and microcontrollers for real-time sensor data acquisition, processing, and device communication.",
      "Implemented structured SDLC practices to design, test, and debug embedded modules, improving system reliability and performance."
    ]
  },
  {
    role: "Full Stack Developer Intern",
    company: "APSCHE SmartBridge",
    period: "Jun 2025 – Jul 2025",
    bullets: [
      "Built scalable web applications using React.js, Node.js, Express.js, and MongoDB with efficient REST API integration.",
      "Optimized application performance and reduced response time by 10% through improved backend logic and data handling."
    ]
  },
  {
    role: "Cyber Security Intern",
    company: "ADVERK",
    period: "Aug 2024 – Oct 2024",
    bullets: [
      "Performed vulnerability assessment and basic penetration testing using Kali Linux tools in controlled environments.",
      "Analyzed system weaknesses and applied security practices to enhance protection against common threats and attacks."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden bg-navy-950/20">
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
            Internship <span className="bg-gradient-to-r from-accentBlue to-accentPurple text-transparent bg-clip-text font-sans">Experience</span>
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accentBlue to-accentPurple mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Desktop/Mobile Container */}
        <div className="relative border-l border-white/10 md:translate-x-0 max-w-4xl mx-auto pl-6 md:pl-10 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Orb node on timeline */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 md:w-5 md:h-5 rounded-full bg-navy-950 border-2 border-accentBlue glow-blue flex items-center justify-center">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accentBlue" />
              </div>

              {/* Glass Card content */}
              <div className="glass-card p-6 md:p-8 rounded-2xl relative hover:border-accentBlue/35 transition-all duration-300">
                {/* Header Info */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 mb-4">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-slate-100 font-sans flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-accentBlue shrink-0" />
                      {exp.role}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-300 font-sans flex items-center gap-1.5 mt-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      {exp.company}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-accentBlue bg-accentBlue/10 px-3 py-1 rounded-md border border-accentBlue/20 w-fit self-start md:self-center font-sans">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-3 pl-1">
                  {exp.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accentPurple shrink-0 mt-2" />
                      <span className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
