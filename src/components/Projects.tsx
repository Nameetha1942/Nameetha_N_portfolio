import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import TiltCard from './TiltCard';
import { sounds } from '../utils/soundEffects';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'fullstack' | 'data-ai' | 'web'>('all');

  const projects = [
    {
      title: 'Study Hive – Student Collaboration Hub',
      category: 'fullstack',
      tag: 'Featured &bull; MERN Stack',
      desc: 'High-performance collaborative platform designed for students with secure JWT authentication, real-time shared resource libraries, and responsive state management.',
      highlights: ['Scalable MongoDB Schema', 'JWT Authentication', 'Live Deployed on Vercel'],
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'Vercel'],
      github: 'https://github.com/Nameetha1942/StudyHive',
      live: 'https://study-hive-phi.vercel.app/',
      featured: true,
    },
    {
      title: 'College Issues Reporting System',
      category: 'fullstack',
      tag: 'Flask & SQL',
      desc: 'Full-stack campus management and issue resolution pipeline with real-time status tracking, administrator dashboards, and relational MySQL database architecture.',
      highlights: ['Automated Ticket Dispatch', 'Relational MySQL Modeling', 'Admin Dashboard'],
      tech: ['Python', 'Flask', 'MySQL', 'JavaScript', 'HTML5/CSS3', 'REST APIs'],
      github: 'https://github.com/Nameetha1942',
      live: null,
      featured: false,
    },
    {
      title: 'E-Commerce Web Application',
      category: 'web',
      tag: 'Full Stack MERN',
      desc: 'Modern e-commerce platform with dynamic cart state, catalog filtering, inventory checks, and modular backend endpoints.',
      highlights: ['Dynamic State Management', 'REST API Architecture', 'Responsive UI/UX'],
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS'],
      github: 'https://github.com/Nameetha1942',
      live: null,
      featured: false,
    },
    {
      title: 'Predictive Analytics & ML Intelligence',
      category: 'data-ai',
      tag: 'AI & Data Science',
      desc: 'Machine learning classification and predictive analytics pipeline with automated feature engineering, exploratory data analysis (EDA), and metric reporting panels.',
      highlights: ['Predictive Classification Models', 'Data Wrangling & EDA', 'Feature Engineering'],
      tech: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib'],
      github: 'https://github.com/Nameetha1942',
      live: null,
      featured: false,
    },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-28 border-t border-slate-200/50 dark:border-navy-900/50 relative overflow-hidden">
      {/* Ambient Cyber Light */}
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-electric/5 rounded-full filter blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header & Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-sm font-mono text-electric tracking-widest uppercase">03. Engineered Works</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-navy-950 dark:text-white">
              Featured Projects
            </h2>
            <div className="w-12 h-1 bg-electric rounded mt-3" />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Works' },
              { id: 'fullstack', label: 'Full-Stack MERN' },
              { id: 'data-ai', label: 'AI & Data' },
              { id: 'web', label: 'Web Apps' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setFilter(tab.id as any);
                  sounds.playClick();
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  filter === tab.id
                    ? 'bg-electric text-navy-950 font-bold shadow-[0_0_12px_rgba(0,210,255,0.35)]'
                    : 'bg-slate-100/70 dark:bg-navy-900/70 text-slate-600 dark:text-slate-400 hover:text-navy-950 dark:hover:text-white border border-slate-200 dark:border-navy-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <TiltCard
                  maxTilt={8}
                  className="group relative flex flex-col justify-between h-full p-7 sm:p-8 rounded-2xl border border-slate-200 dark:border-navy-800 bg-white/70 dark:bg-navy-900/60 backdrop-blur-md shadow-lg hover:border-electric/40 transition-all duration-300"
                >
                  <div>
                    {/* Top Tag & Actions */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-2">
                        <span
                          dangerouslySetInnerHTML={{ __html: project.tag }}
                          className="text-xs font-mono text-electric bg-electric/10 border border-electric/20 px-3 py-1 rounded-md"
                        />
                        {project.featured && (
                          <span className="flex items-center gap-1 text-[10px] font-mono text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 px-2 py-0.5 rounded">
                            <Sparkles size={11} /> Top Pick
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.stopPropagation();
                              sounds.playClick();
                            }}
                            className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-electric hover:bg-electric/10 transition-colors"
                            title="View GitHub Repository"
                          >
                            <GithubIcon />
                          </a>
                        )}
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.stopPropagation();
                              sounds.playLaser();
                            }}
                            className="p-2 rounded-lg text-electric hover:bg-electric/10 transition-colors flex items-center gap-1 font-mono text-xs font-bold"
                            title="Launch Live Demo"
                          >
                            <ExternalLink size={16} />
                            <span>Live</span>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-extrabold text-xl sm:text-2xl text-navy-950 dark:text-white group-hover:text-electric transition-colors mb-3">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-slate-650 dark:text-slate-300 font-light leading-relaxed mb-6">
                      {project.desc}
                    </p>

                    {/* Highlights bullet points */}
                    <div className="space-y-2 mb-6">
                      {project.highlights.map((hl) => (
                        <div key={hl} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                          <CheckCircle2 size={14} className="text-electric flex-shrink-0" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Footer */}
                  <div className="mt-auto pt-4 border-t border-slate-200/60 dark:border-navy-800/80">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono text-slate-600 dark:text-slate-400 bg-slate-100/90 dark:bg-navy-950/80 px-2.5 py-1 rounded border border-slate-200/80 dark:border-navy-800"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
