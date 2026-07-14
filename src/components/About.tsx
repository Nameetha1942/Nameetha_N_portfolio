import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, MapPin } from 'lucide-react';

export default function About() {
  const cardVariants = {
    offscreen: { y: 40, opacity: 0 },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        bounce: 0.1,
        duration: 0.8
      }
    }
  };

  return (
    <section id="about" className="py-24 border-t border-slate-200/50 dark:border-navy-900/50 bg-slate-50/20 dark:bg-navy-950/20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-sm font-mono text-electric tracking-widest uppercase">01. About</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-navy-950 dark:text-white">
            Biographical Spec
          </h2>
          <div className="w-12 h-1 bg-electric rounded mt-3"></div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Bio & Current Focus */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="text-xl sm:text-2xl font-bold text-navy-950 dark:text-slate-100">
              The Developer & Analyst
            </h3>
            <p className="text-slate-655 dark:text-slate-402 leading-relaxed font-light">
              Hi, I'm <strong className="text-navy-950 dark:text-slate-100 font-semibold">Nameetha Nagesh</strong>, a Computer Science Engineering graduate who works comfortably across both software development and data analysis. I build production-ready web applications with the MERN stack, design REST APIs and backend services, and also work with Python, SQL, and Machine Learning to extract insights from data and turn them into predictive models and dashboards.
            </p>
            <p className="text-slate-655 dark:text-slate-402 leading-relaxed font-light">
              I like problems that sit at the intersection of code and data — building the systems that collect and serve information, and the analysis that makes it useful.
            </p>
            
            <div className="mt-4 p-5 rounded-xl border border-slate-200 dark:border-navy-800 bg-white/30 dark:bg-navy-900/30 backdrop-blur-sm">
              <h4 className="font-semibold text-sm text-electric uppercase tracking-wider mb-2">Current Focus</h4>
              <p className="text-sm text-slate-655 dark:text-slate-402 leading-relaxed font-light">
                Actively developing full-stack MERN applications, building predictive ML models, and open to opportunities in Software Development, Full-Stack Engineering, Data Analysis, or IT roles.
              </p>
            </div>
          </div>

          {/* Right Column: Academic Details Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, margin: '-100px' }}
              variants={cardVariants}
              className="relative p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-900 hover:border-electric dark:hover:border-electric transition-colors duration-300 group shadow-xl"
            >
              {/* Card Title */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-electric/10 rounded-lg text-electric">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-navy-950 dark:text-slate-100">Academic Background</h4>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">Mahendra MEC / Anna University</span>
                </div>
              </div>

              {/* Card Details */}
              <ul className="flex flex-col gap-5 list-none">
                <li className="flex gap-3.5 items-start">
                  <BookOpen size={18} className="text-electric flex-shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-450 block">Degree & Major</span>
                    <strong className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      B.E. Computer Science Engineering
                    </strong>
                  </div>
                </li>

                <li className="flex gap-3.5 items-start">
                  <Award size={18} className="text-electric flex-shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-455 block">Academics</span>
                    <strong className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      CGPA: 8.60/10
                    </strong>
                  </div>
                </li>

                <li className="flex gap-3.5 items-start">
                  <MapPin size={18} className="text-electric flex-shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-460 block">Location & Timeline</span>
                    <strong className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Tamil Nadu, India | 2022 - 2026
                    </strong>
                  </div>
                </li>
              </ul>
              
              {/* Card Decorative Sheen */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-electric/20 rounded-2xl pointer-events-none transition-colors duration-300"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
