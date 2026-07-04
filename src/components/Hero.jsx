import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Trophy } from 'lucide-react';

const titles = [
  "Aspiring Software Developer",
  "AI & Data Science Student",
  "Full Stack Developer"
];

function GithubIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" rx="1" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Hero() {
  const [currentTitleIdx, setCurrentTitleIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentFullText = titles[currentTitleIdx];
    const speed = isDeleting ? 30 : 80;

    if (!isDeleting && displayedText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setCurrentTitleIdx((prev) => (prev + 1) % titles.length);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(
          isDeleting
            ? currentFullText.substring(0, displayedText.length - 1)
            : currentFullText.substring(0, displayedText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTitleIdx]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border-accentBlue/20 text-accentBlue text-xs font-semibold uppercase tracking-wider"
          >
            <span className="w-2 h-2 rounded-full bg-accentBlue animate-pulse" />
            Open for Internships
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight font-sans text-slate-100 leading-tight"
          >
            Hi, I'm <br className="md:hidden"/>
            <span className="bg-gradient-to-r from-accentBlue via-[#4facfe] to-accentPurple text-transparent bg-clip-text font-sans">
              MORAM RASHMI SRI
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-8 md:h-10 text-lg md:text-2xl font-medium text-slate-300 font-sans"
          >
            <span>{displayedText}</span>
            <span className="w-1.5 h-6 bg-accentBlue inline-block animate-pulse ml-1 align-middle" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-sm md:text-base text-slate-400 max-w-xl font-sans leading-relaxed"
          >
            B.Tech Artificial Intelligence & Data Science student. Passionate about building robust web apps, microcontrollers (IoT), and cybersecurity vulnerability testing. Eager to solve challenging problems and deliver high-impact results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-accentBlue to-[#4facfe] hover:brightness-110 active:scale-95 text-navy-950 font-semibold shadow-lg shadow-accentBlue/20 transition-all text-sm"
            >
              Get in Touch <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/resume.pdf"
              download="Moram_Rashmi_Sri_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-card hover:bg-white/5 active:scale-95 text-slate-200 font-semibold transition-all border-white/10 hover:border-accentPurple/45 text-sm"
            >
              Download Resume <Download className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex items-center gap-4 pt-6"
          >
            <a
              href="https://github.com/moramrashmi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-accentBlue hover:border-accentBlue/40 hover:scale-110 active:scale-95 transition-all"
              title="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/rashmi-moram-8b1712288"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-accentBlue hover:border-accentBlue/40 hover:scale-110 active:scale-95 transition-all"
              title="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href="https://leetcode.com/u/moramrashmi/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-accentBlue hover:border-accentBlue/40 hover:scale-110 active:scale-95 transition-all font-sans font-bold text-xs"
              title="LeetCode"
            >
              LC
            </a>
            <a
              href="mailto:moramrashmi@gmail.com"
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-accentBlue hover:border-accentBlue/40 hover:scale-110 active:scale-95 transition-all"
              title="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: 'spring', stiffness: 100 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-accentBlue to-accentPurple opacity-20 blur-2xl rounded-full animate-pulse-slow" />
            
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-accentBlue/40 to-accentPurple/40 backdrop-blur-xl border border-white/10 shadow-2xl relative overflow-hidden animate-float">
              <img
                src="/profile.jpg"
                alt="Moram Rashmi Sri Avatar"
                className="w-full h-full object-cover rounded-full select-none"
              />
            </div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-2 px-3 py-1.5 rounded-lg glass-card border-[#4facfe]/30 text-[#4facfe] text-xs font-semibold flex items-center gap-1.5 shadow-lg select-none"
            >
              <Trophy className="w-3.5 h-3.5 text-yellow-400" />
              LeetCoder
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-2 -left-4 px-3 py-1.5 rounded-lg glass-card border-[#7c3aed]/30 text-slate-300 text-xs font-semibold flex items-center gap-1.5 shadow-lg select-none"
            >
              ⚡ B.Tech AI & DS
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60">
        <span className="text-[10px] font-semibold text-slate-400 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1.5 h-4 rounded-full bg-accentBlue"
        />
      </div>
    </section>
  );
}
