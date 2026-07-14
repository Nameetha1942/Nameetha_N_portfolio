import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight } from 'lucide-react';

const Background3D = lazy(() => import('./Background3D'));

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden">
      {/* Lazy-loaded 3D Background */}
      <Suspense fallback={<div className="absolute inset-0 bg-slate-50 dark:bg-navy-950 -z-10" />}>
        <Background3D />
      </Suspense>

      {/* Glow Blur Effect in Background */}
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-electric/10 rounded-full filter blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[250px] h-[250px] bg-electric/5 rounded-full filter blur-[80px] -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Availability Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-800 bg-white/40 dark:bg-navy-900/40 backdrop-blur-sm text-xs font-mono text-electric mb-6"
          >
            <span className="w-1.5 h-1.5 bg-electric rounded-full animate-ping"></span>
            Open to developer opportunities
          </motion.div>

          {/* Name Title */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 text-navy-950 dark:text-white"
          >
            Nameetha Nagesh
          </motion.h1>

          {/* Tagline */}
          <motion.h2 
            variants={itemVariants}
            className="text-lg sm:text-2xl md:text-3xl font-semibold tracking-wide mb-6 bg-gradient-to-r from-electric to-blue-400 bg-clip-text text-transparent"
          >
            Software Developer | Full-Stack Engineer | Data Analyst
          </motion.h2>

          {/* Intro description */}
          <motion.p 
            variants={itemVariants}
            className="text-sm sm:text-base md:text-lg text-slate-650 dark:text-slate-405 max-w-xl mb-10 leading-relaxed font-light"
          >
            I build scalable full-stack applications and turn complex data into actionable business intelligence. Comfortable across the stack — from designing REST APIs and React interfaces to building ML models and analytics dashboards.
          </motion.p>

          {/* Call to Actions */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-8 py-3.5 bg-electric hover:bg-electric-hover text-navy-950 font-medium rounded-lg shadow-[0_4px_20px_rgba(0,210,255,0.25)] hover:shadow-[0_4px_30px_rgba(0,210,255,0.4)] flex items-center justify-center gap-2 group transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span>Get In Touch</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 border border-slate-200 dark:border-navy-800 hover:border-electric dark:hover:border-electric bg-white/40 dark:bg-navy-900/40 backdrop-blur-sm text-slate-750 dark:text-slate-200 hover:text-navy-950 dark:hover:text-white font-medium rounded-lg flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <FileText size={18} />
              <span>Download Resume</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
