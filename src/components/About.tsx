import { motion } from 'framer-motion';
import { Cpu, Code2, Rocket } from 'lucide-react';
import HologramBadge3D from './HologramBadge3D';
import TiltCard from './TiltCard';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="about" className="py-28 border-t border-slate-200/50 dark:border-navy-900/50 relative overflow-hidden">
      {/* Background cyber ambient glow */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-electric/5 rounded-full filter blur-[90px] -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-sm font-mono text-electric tracking-widest uppercase">01. About Me</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-navy-950 dark:text-white">
            Engineering Background &amp; Vision
          </h2>
          <div className="w-12 h-1 bg-electric rounded mt-3 mx-auto md:mx-0" />
        </div>

        {/* 2-Column Grid: Bio & 3D Holographic Badge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Bio Details & Capabilities */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <motion.h3
              variants={itemVariants}
              className="text-2xl sm:text-3xl font-bold text-navy-950 dark:text-white tracking-tight"
            >
              Passionate Full-Stack Developer &amp; Data Analyst
            </motion.h3>

            <motion.p
              variants={itemVariants}
              className="text-slate-700 dark:text-slate-300 leading-relaxed font-light text-base"
            >
              Hello! I'm <strong className="text-navy-950 dark:text-white font-semibold">Nameetha Nagesh</strong>, a Computer Science &amp; Engineering graduate with a strong foundation across both full-stack software development and data science. I thrive at the junction of code and data—building responsive web applications with modern architectures while creating analytics pipelines and machine learning algorithms to drive intelligent decision making.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-slate-700 dark:text-slate-300 leading-relaxed font-light text-base"
            >
              Whether it's architecting RESTful services, integrating responsive React frontends, optimizing relational SQL schemas, or training predictive models in Python, I bring rigorous problem solving, clean engineering standards, and continuous curiosity to every project.
            </motion.p>

            {/* Quick 3D Highlight Cards */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2"
            >
              <TiltCard maxTilt={8} className="p-4 rounded-xl border border-slate-200 dark:border-navy-800 bg-white/60 dark:bg-navy-900/60 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-electric/10 text-electric">
                    <Code2 size={18} />
                  </div>
                  <h4 className="font-bold text-sm text-navy-950 dark:text-white">Full-Stack Architecture</h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-light">
                  MERN, Python Flask/FastAPI, REST APIs, and responsive high-performance interfaces.
                </p>
              </TiltCard>

              <TiltCard maxTilt={8} className="p-4 rounded-xl border border-slate-200 dark:border-navy-800 bg-white/60 dark:bg-navy-900/60 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                    <Cpu size={18} />
                  </div>
                  <h4 className="font-bold text-sm text-navy-950 dark:text-white">Data &amp; ML Intelligence</h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-light">
                  Predictive modeling, data wrangling, analytics dashboards, and relational SQL design.
                </p>
              </TiltCard>
            </motion.div>

            {/* Current Objective Pill */}
            <motion.div
              variants={itemVariants}
              className="p-4 rounded-xl border border-electric/30 bg-electric/5 dark:bg-navy-900/40 backdrop-blur-sm flex items-center gap-3"
            >
              <Rocket size={20} className="text-electric flex-shrink-0" />
              <div className="text-xs text-slate-700 dark:text-slate-300">
                <strong className="text-electric block font-mono uppercase text-[11px] mb-0.5">Career Focus</strong>
                Ready to contribute in Software Engineering, Full-Stack Development, Data Analytics, or IT Specialist roles.
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive 3D Hologram Spec Badge */}
          <div className="lg:col-span-5 flex justify-center">
            <HologramBadge3D />
          </div>
        </div>
      </div>
    </section>
  );
}
