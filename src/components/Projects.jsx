import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Heart, Globe, AlertCircle, X } from 'lucide-react';

const projects = [
  {
    title: "Life Pulse – Health Monitoring Web Application",
    description: "Developed a full-stack health monitoring application for real-time health tracking. Designed REST APIs, implemented dynamic UI components, and improved usability through responsive design and efficient data visualization.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Data Visualization"],
    github: "https://github.com/moramrashmi",
    demo: null
  },
  {
    title: "Freelance Marketplace Application",
    description: "Built a MERN stack platform connecting clients and freelancers with secure authentication and role-based access control. Designed scalable backend architecture and implemented REST APIs to support multiple users and transactions efficiently.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "MERN Stack", "JWT Auth"],
    github: "https://github.com/moramrashmi",
    demo: null
  },
  {
    title: "Cybersecurity & Ethical Hacking Demonstration",
    description: "Conducted network vulnerability analysis using Kali Linux and tools like Hashcat to identify security weaknesses. Explored ethical hacking techniques including password analysis and system testing to improve security and risk mitigation.",
    techStack: ["Kali Linux", "Hashcat", "Vulnerability Analysis", "Password Analysis", "System Testing"],
    github: "https://github.com/moramrashmi",
    demo: null
  }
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

export default function Projects() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const handleDemoClick = (project) => {
    setActiveProject(project);
    setModalOpen(true);
  };

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold font-sans"
          >
            Featured <span className="bg-gradient-to-r from-accentBlue to-accentPurple text-transparent bg-clip-text font-sans">Projects</span>
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accentBlue to-accentPurple mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-card rounded-2xl flex flex-col h-full overflow-hidden border border-white/5 hover:border-accentBlue/25 hover:shadow-xl hover:shadow-accentBlue/5 transition-all duration-300 group"
            >
              <div className="h-44 bg-gradient-to-br from-indigo-950/80 to-purple-950/80 relative flex items-center justify-center border-b border-white/5 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] opacity-60" />
                <div className="absolute -top-12 -left-12 w-32 h-32 bg-accentBlue/10 rounded-full blur-2xl group-hover:bg-accentBlue/20 transition-all duration-300" />
                <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-accentPurple/10 rounded-full blur-2xl group-hover:bg-accentPurple/20 transition-all duration-300" />
                <span className="text-4xl select-none filter drop-shadow-md">
                  {idx === 0 ? "❤️" : idx === 1 ? "💼" : "🛡️"}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-base md:text-lg font-bold text-slate-100 font-sans mb-3 line-clamp-2 group-hover:text-accentBlue transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed mb-6 line-clamp-4">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-slate-300 text-[10px] font-medium font-sans"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 text-slate-300 text-xs font-semibold border border-white/10 hover:border-accentBlue/30 transition-all"
                    >
                      <GithubIcon className="w-3.5 h-3.5" /> Source
                    </a>
                    <button
                      onClick={() => handleDemoClick(project)}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-gradient-to-r from-accentBlue/25 to-[#4facfe]/25 hover:from-accentBlue hover:to-[#4facfe] hover:text-navy-950 active:scale-95 text-accentBlue text-xs font-semibold border border-accentBlue/20 hover:border-transparent transition-all"
                    >
                      <Globe className="w-3.5 h-3.5" /> Live Demo
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md glass-card rounded-2xl p-6 shadow-2xl border border-white/10 z-10"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center text-center gap-4 mt-2">
                <div className="w-12 h-12 rounded-full bg-accentPurple/10 border border-accentPurple/20 flex items-center justify-center text-accentPurple glow-purple">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-100 font-sans">
                    Demo Coming Soon!
                  </h4>
                  <p className="text-sm text-slate-400 font-sans mt-2">
                    The live demo for <strong className="text-slate-200">"{activeProject?.title}"</strong> is currently in development. You can inspect the source code on GitHub.
                  </p>
                </div>

                <div className="flex gap-3 w-full mt-4">
                  <a
                    href={activeProject?.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-bold border border-white/10 text-center transition-all"
                  >
                    Go to GitHub
                  </a>
                  <button
                    onClick={() => setModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-accentBlue to-accentPurple text-navy-950 text-xs font-bold shadow-md shadow-accentBlue/25 hover:brightness-110 transition-all"
                  >
                    Got it
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
