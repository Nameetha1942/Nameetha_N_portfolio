import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'AI & Data Science Intern',
      company: 'Besant Technologies',
      timeline: 'January 2026 – May 2026',
      points: [
        'Built predictive machine learning models and Python backend APIs.',
        'Performed data analysis, wrangling, and metric visualization.',
        'Developed interactive dashboards and analytics panels for business reporting.',
        'Collaborated on AI algorithms optimization to speed up prediction response.'
      ]
    },
    {
      role: 'Full-Stack Development Intern',
      company: 'Arka Technologies',
      timeline: 'August 2025 – December 2025',
      points: [
        'Developed responsive client user interfaces using React and Tailwind CSS.',
        'Wrote backend web services and REST endpoints using Node.js & Express.js.',
        'Implemented secure user session checks and MongoDB database collections.',
        'Optimized component rendering speeds and integrated client APIs.'
      ]
    }
  ];

  const lineVariants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <section id="experience" className="py-24 border-t border-slate-200/50 dark:border-navy-900/50 bg-slate-50/20 dark:bg-navy-950/20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-sm font-mono text-electric tracking-widest uppercase">03. Timeline</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-navy-950 dark:text-white">
            Work Experience
          </h2>
          <div className="w-12 h-1 bg-electric rounded mt-3"></div>
        </div>

        {/* Timeline Wrapper */}
        <div className="relative max-w-3xl mx-auto pl-8 sm:pl-12">
          {/* Animated Vertical Line */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={lineVariants}
            className="absolute top-0 left-3.5 w-[2px] h-full bg-slate-200 dark:bg-navy-800 origin-top"
          />

          {/* Experience Items */}
          <div className="flex flex-col gap-12 sm:gap-16">
            {experiences.map((exp) => (
              <motion.div
                key={exp.company}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={itemVariants}
                className="relative"
              >
                {/* Glowing Dot Marker */}
                <div className="absolute -left-[41px] sm:-left-[57px] top-1.5 w-6 h-6 rounded-full border-2 border-electric bg-white dark:bg-navy-950 flex items-center justify-center z-10 group shadow-lg">
                  <div className="w-2.5 h-2.5 bg-electric rounded-full group-hover:scale-125 transition-transform"></div>
                </div>

                {/* Timeline Card */}
                <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-900 shadow-md hover:border-electric/30 dark:hover:border-electric/30 transition-all duration-300">
                  {/* Header info */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-6">
                    <div>
                      <h3 className="font-bold text-lg sm:text-xl text-slate-900 dark:text-slate-100">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-1.5 text-electric mt-1 font-medium text-sm">
                        <Briefcase size={14} />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 dark:text-slate-500">
                      <Calendar size={13} />
                      <span>{exp.timeline}</span>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul className="flex flex-col gap-3 list-none">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex gap-3 items-start text-sm sm:text-base text-slate-650 dark:text-slate-400 font-light">
                        <CheckCircle2 size={16} className="text-electric flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
