import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Layout, Cpu, Settings, Award } from 'lucide-react';

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Terminal className="w-5 h-5 text-accentBlue" />,
    skills: [
      { name: "Java", level: 92, primary: true },
      { name: "C", level: 85 },
      { name: "JavaScript", level: 85 },
      { name: "Python", level: 80 }
    ]
  },
  {
    title: "Frontend Development",
    icon: <Layout className="w-5 h-5 text-accentBlue" />,
    skills: [
      { name: "React.js", level: 88 },
      { name: "HTML5", level: 90 },
      { name: "CSS3", level: 85 }
    ]
  },
  {
    title: "Backend & Databases",
    icon: <Cpu className="w-5 h-5 text-accentBlue" />,
    skills: [
      { name: "Node.js", level: 82 },
      { name: "Express.js", level: 82 },
      { name: "REST API Design", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "SQL", level: 80 }
    ]
  },
  {
    title: "Tools & Core Concepts",
    icon: <Settings className="w-5 h-5 text-accentBlue" />,
    skills: [
      { name: "Git / GitHub", level: 88 },
      { name: "VS Code", level: 90 },
      { name: "GCP (Google Cloud)", level: 70 },
      { name: "Data Structures & Algorithms", level: 85 },
      { name: "Problem Solving", level: 88 },
      { name: "Scalable Systems", level: 75 },
      { name: "SDLC Practices", level: 80 }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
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
            Technical <span className="bg-gradient-to-r from-accentBlue to-accentPurple text-transparent bg-clip-text font-sans">Skills</span>
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accentBlue to-accentPurple mx-auto mt-4 rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
              className="glass-card p-6 md:p-8 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-100 mb-6 font-sans flex items-center gap-2.5">
                  {category.icon}
                  {category.title}
                </h3>

                <div className="space-y-5">
                  {category.skills.map((skill, skillIdx) => {
                    const isPrimary = skill.primary;
                    return (
                      <div key={skillIdx} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs md:text-sm font-semibold text-slate-200 font-sans flex items-center gap-2">
                            {skill.name}
                            {isPrimary && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-gradient-to-r from-yellow-500 to-amber-500 text-navy-950 uppercase tracking-wider animate-pulse">
                                <Award className="w-3 h-3" /> Primary
                              </span>
                            )}
                          </span>
                          <span className="text-xs font-semibold text-slate-400 font-sans">
                            {skill.level}%
                          </span>
                        </div>

                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className={`h-full rounded-full ${
                              isPrimary
                                ? "bg-gradient-to-r from-yellow-500 via-accentBlue to-[#4facfe]"
                                : "bg-gradient-to-r from-accentBlue to-accentPurple"
                            }`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
