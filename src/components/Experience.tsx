import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Building2 } from 'lucide-react';
import TiltCard from './TiltCard';

export default function Experience() {
  const experiences = [
    {
      role: 'AI & Data Science Intern',
      company: 'Besant Technologies',
      timeline: 'January 2026 – May 2026',
      badge: 'Machine Learning & Analytics',
      points: [
        'Engineered predictive machine learning models and developed Python backend APIs for model inference.',
        'Conducted exploratory data analysis, data wrangling, and structured statistical metrics reporting.',
        'Designed interactive analytics panels and visual dashboards to translate complex metrics into business insights.',
        'Optimized algorithmic prediction latency and pipeline data transformations.',
      ],
      tech: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Flask APIs', 'SQL'],
    },
    {
      role: 'Full-Stack Development Intern',
      company: 'Arka Technologies',
      timeline: 'August 2025 – December 2025',
      badge: 'MERN Stack & APIs',
      points: [
        'Developed responsive client user interfaces and reusable UI component libraries using React and Tailwind CSS.',
        'Architected backend REST endpoints and web services utilizing Node.js and Express.js.',
        'Implemented secure JWT user authentication and structured MongoDB database collections.',
        'Optimized web performance, client rendering speeds, and API response caching.',
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Postman'],
    },
  ];

  return (
    <section id="experience" className="py-28 bg-white/40 dark:bg-navy-950/40 relative overflow-hidden">
      {/* Cyber Ambient Glow */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-electric/5 rounded-full filter blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-sm font-mono text-electric tracking-widest uppercase">04. Milestones</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-navy-950 dark:text-white">
            Industry Experience
          </h2>
          <div className="w-12 h-1 bg-electric rounded mt-3 mx-auto md:mx-0" />
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto pl-6 sm:pl-10">
          {/* Glowing Vertical Laser Line */}
          <div className="absolute top-0 left-2.5 sm:left-4 w-[2px] h-full bg-gradient-to-b from-electric via-blue-500 to-purple-500 shadow-[0_0_8px_#00d2ff]" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative"
              >
                {/* Glowing Node Dot */}
                <div className="absolute -left-[30px] sm:-left-[39px] top-4 w-7 h-7 rounded-full border-2 border-electric bg-navy-950 flex items-center justify-center z-10 shadow-[0_0_12px_rgba(0,210,255,0.6)]">
                  <div className="w-2.5 h-2.5 bg-electric rounded-full animate-pulse" />
                </div>

                {/* 3D Experience Card */}
                <TiltCard
                  maxTilt={6}
                  className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-navy-800 bg-white/70 dark:bg-navy-900/60 backdrop-blur-md shadow-lg hover:border-electric/40"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-slate-200/60 dark:border-navy-800/80 pb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-electric bg-electric/10 border border-electric/20 px-2.5 py-0.5 rounded">
                          {exp.badge}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-xl text-navy-950 dark:text-white">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-1.5 text-electric mt-1 text-sm font-semibold">
                        <Building2 size={15} />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-navy-950 px-3 py-1.5 rounded-lg self-start sm:self-auto border border-slate-200 dark:border-navy-800">
                      <Calendar size={13} className="text-electric" />
                      <span>{exp.timeline}</span>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul className="flex flex-col gap-2.5 mb-6 list-none">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex gap-3 items-start text-sm text-slate-700 dark:text-slate-300 font-light leading-relaxed">
                        <CheckCircle2 size={16} className="text-electric flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-navy-950 px-2.5 py-0.5 rounded border border-slate-200 dark:border-navy-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
