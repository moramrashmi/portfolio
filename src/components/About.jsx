import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Brain, CheckCircle } from 'lucide-react';

export default function About() {
  const softSkills = ["Communication", "Team Collaboration", "Time Management"];
  
  const achievements = [
    "Solved problems on LeetCode focusing on Data Structures and Algorithms.",
    "Participated in coding contests and continuously improved problem-solving skills."
  ];

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden bg-navy-950/20">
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
            About <span className="bg-gradient-to-r from-accentBlue to-accentPurple text-transparent bg-clip-text font-sans">Me</span>
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accentBlue to-accentPurple mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Bio & Education Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass-card p-6 md:p-8 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-bold text-slate-100 mb-4 font-sans flex items-center gap-2">
                <Brain className="w-5 h-5 text-accentBlue" />
                My Background
              </h3>
              <p className="text-sm md:text-base text-slate-400 font-sans leading-relaxed mb-6">
                I am a B.Tech student in Artificial Intelligence and Data Science at Seshadri Rao Gudlavalleru Engineering College, maintaining a strong CGPA of 8.67. Passionate about software development, I have gained hands-on experience through internships in Full Stack Development, IoT, and Cybersecurity.
              </p>
              <p className="text-sm md:text-base text-slate-400 font-sans leading-relaxed mb-8">
                I am skilled in designing responsive web applications, developing embedded modules, and conducting security assessments. My goal is to apply my programming proficiency, analytical problem-solving skills, and collaborative mindset to excel in software developer internships and placement opportunities.
              </p>
            </div>

            {/* Education Box */}
            <div className="border-t border-white/5 pt-6 mt-auto">
              <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-accentPurple" />
                Education
              </h4>
              <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center gap-2">
                <div>
                  <h5 className="font-bold text-slate-200 text-sm md:text-base">
                    B.Tech in Artificial Intelligence and Data Science
                  </h5>
                  <p className="text-xs md:text-sm text-slate-400">
                    Seshadri Rao Gudlavalleru Engineering College
                  </p>
                </div>
                <div className="text-left md:text-right">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-accentPurple/10 border border-accentPurple/20 text-accentPurple text-xs font-semibold">
                    CGPA: 8.67
                  </span>
                  <p className="text-xs text-slate-500 mt-1">2023 – 2027</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Achievements & Soft Skills Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Achievements Card */}
            <div className="glass-card p-6 md:p-8 rounded-2xl flex-1">
              <h3 className="text-xl font-bold text-slate-100 mb-6 font-sans flex items-center gap-2">
                <Award className="w-5 h-5 text-accentBlue" />
                Achievements
              </h3>
              <ul className="space-y-4">
                {achievements.map((ach, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-accentBlue shrink-0 mt-1" />
                    <span className="text-xs md:text-sm text-slate-300 font-sans leading-relaxed">
                      {ach}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Soft Skills Card */}
            <div className="glass-card p-6 md:p-8 rounded-2xl">
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">
                Core Qualities
              </h3>
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-accentBlue/30 text-slate-300 text-xs font-medium transition-all duration-300 hover:scale-105"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
