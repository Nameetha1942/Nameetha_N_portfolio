import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, Sparkles, Terminal, Code2, Database, BrainCircuit } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

const Background3D = lazy(() => import('./Background3D'));

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="hero" className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden">
      {/* 3D Canvas Background Animation */}
      <Suspense fallback={<div className="absolute inset-0 bg-slate-50 dark:bg-navy-950 -z-10" />}>
        <Background3D />
      </Suspense>

      {/* Cyber Ambient Glow Overlays */}
      <div className="absolute top-[15%] left-[8%] w-[350px] h-[350px] bg-electric/10 rounded-full filter blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-[15%] right-[8%] w-[300px] h-[300px] bg-purple-500/10 rounded-full filter blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 text-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Availability Status Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-electric/40 bg-white/60 dark:bg-navy-900/60 backdrop-blur-md text-xs font-mono text-electric shadow-[0_0_15px_rgba(0,210,255,0.2)] mb-6 cursor-default"
          >
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            <span>Open to Software Dev &amp; Data Analyst Roles</span>
          </motion.div>

          {/* Main Name Heading with 3D Depth */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4 text-navy-950 dark:text-white"
          >
            Nameetha Nagesh
          </motion.h1>

          {/* Dynamic 3D Tagline */}
          <motion.h2
            variants={itemVariants}
            className="text-lg sm:text-2xl md:text-3xl font-bold tracking-wide mb-6 bg-gradient-to-r from-electric via-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            Software Developer &bull; Full-Stack Engineer &bull; Data Analyst
          </motion.h2>

          {/* Intro Description */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base md:text-lg text-slate-700 dark:text-slate-300 max-w-2xl mb-8 leading-relaxed font-light"
          >
            Building production-ready full-stack applications with <strong className="text-electric font-medium">React, Node.js &amp; Python</strong>, coupled with machine learning pipelines and real-time data analytics. Computer Science Engineering graduate from Anna University (8.60 CGPA).
          </motion.p>

          {/* Quick Floating Highlights */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-2.5 mb-10 max-w-xl"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100/70 dark:bg-navy-900/70 border border-slate-200 dark:border-navy-800 text-xs font-mono text-slate-700 dark:text-slate-300">
              <Code2 size={13} className="text-electric" /> MERN &amp; Python
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100/70 dark:bg-navy-900/70 border border-slate-200 dark:border-navy-800 text-xs font-mono text-slate-700 dark:text-slate-300">
              <BrainCircuit size={13} className="text-purple-400" /> Machine Learning &amp; AI
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100/70 dark:bg-navy-900/70 border border-slate-200 dark:border-navy-800 text-xs font-mono text-slate-700 dark:text-slate-300">
              <Database size={13} className="text-emerald-400" /> SQL &amp; MongoDB
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100/70 dark:bg-navy-900/70 border border-slate-200 dark:border-navy-800 text-xs font-mono text-slate-700 dark:text-slate-300">
              <Sparkles size={13} className="text-yellow-400" /> 8.60 CGPA
            </span>
          </motion.div>

          {/* Interactive CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              onClick={() => sounds.playLaser()}
              onMouseEnter={() => sounds.playHover()}
              className="w-full sm:w-auto px-8 py-3.5 bg-electric hover:bg-electric-hover text-navy-950 font-semibold rounded-xl shadow-[0_4px_25px_rgba(0,210,255,0.35)] hover:shadow-[0_4px_35px_rgba(0,210,255,0.6)] flex items-center justify-center gap-2 group transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span>Explore Projects</span>
              <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
            </a>

            <a
              href="#terminal"
              onClick={() => sounds.playClick()}
              onMouseEnter={() => sounds.playHover()}
              className="w-full sm:w-auto px-6 py-3.5 border border-slate-300 dark:border-navy-800 hover:border-electric dark:hover:border-electric bg-white/50 dark:bg-navy-900/50 backdrop-blur-md text-slate-800 dark:text-slate-200 hover:text-navy-950 dark:hover:text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Terminal size={17} className="text-electric" />
              <span>Interactive Terminal</span>
            </a>

            <a
              href="#contact"
              onClick={() => sounds.playClick()}
              onMouseEnter={() => sounds.playHover()}
              className="w-full sm:w-auto px-6 py-3.5 border border-slate-300 dark:border-navy-800 hover:border-purple-400 dark:hover:border-purple-400 bg-white/50 dark:bg-navy-900/50 backdrop-blur-md text-slate-800 dark:text-slate-200 hover:text-navy-950 dark:hover:text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <FileText size={17} />
              <span>Get In Touch</span>
            </a>
          </motion.div>

          {/* Hint to interact with 3D background */}
          <motion.div
            variants={itemVariants}
            className="mt-12 text-[11px] font-mono text-slate-400 dark:text-slate-500 flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
            <span>Tip: Click &amp; move cursor across the 3D quantum core above for real-time physics</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
