import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Database, Cpu, Globe, Settings, Box, BarChart3 } from 'lucide-react';
import Skills3DVisualizer from './Skills3DVisualizer';
import TiltCard from './TiltCard';
import { sounds } from '../utils/soundEffects';

export default function Skills() {
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');

  const skillCategories = [
    {
      title: 'Languages',
      icon: <Terminal size={20} />,
      skills: [
        { name: 'Java', level: '90%' },
        { name: 'Python', level: '88%' },
        { name: 'JavaScript / ES6+', level: '82%' },
        { name: 'HTML5 / CSS3', level: '95%' },
      ],
    },
    {
      title: 'Backend & Web Architecture',
      icon: <Globe size={20} />,
      skills: [
        { name: 'React.js', level: '85%' },
        { name: 'Node.js & Express', level: '82%' },
        { name: 'Flask / FastAPI', level: '80%' },
        { name: 'RESTful API Engineering', level: '90%' },
      ],
    },
    {
      title: 'Databases & Schemas',
      icon: <Database size={20} />,
      skills: [
        { name: 'SQL (MySQL / Postgres)', level: '90%' },
        { name: 'MongoDB', level: '82%' },
        { name: 'SQLite', level: '85%' },
        { name: 'Relational Modeling', level: '88%' },
      ],
    },
    {
      title: 'Data Science & Machine Learning',
      icon: <Cpu size={20} />,
      skills: [
        { name: 'Data Analytics & ETL', level: '88%' },
        { name: 'Predictive Modeling', level: '80%' },
        { name: 'Scikit-Learn & ML', level: '78%' },
        { name: 'Data Visualizations', level: '85%' },
      ],
    },
    {
      title: 'DevOps, Tools & Workflows',
      icon: <Settings size={20} />,
      skills: [
        { name: 'Git & GitHub', level: '90%' },
        { name: 'Postman API Testing', level: '92%' },
        { name: 'VS Code & Tooling', level: '95%' },
        { name: 'Docker Containers', level: '72%' },
      ],
    },
  ];

  return (
    <section id="skills" className="py-28 bg-white/40 dark:bg-navy-950/40 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-purple-500/5 rounded-full filter blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header with View Mode Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-sm font-mono text-electric tracking-widest uppercase">02. Technical Arsenal</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-navy-950 dark:text-white">
              Skills &amp; Capabilities
            </h2>
            <div className="w-12 h-1 bg-electric rounded mt-3" />
          </div>

          {/* Mode Switcher Tabs */}
          <div className="inline-flex p-1.5 rounded-xl border border-slate-200 dark:border-navy-800 bg-slate-100/80 dark:bg-navy-900/80 backdrop-blur-md self-start sm:self-auto shadow-sm">
            <button
              onClick={() => {
                setViewMode('3d');
                sounds.playClick();
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all ${
                viewMode === '3d'
                  ? 'bg-electric text-navy-950 shadow-[0_2px_12px_rgba(0,210,255,0.3)] font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-navy-950 dark:hover:text-white'
              }`}
            >
              <Box size={15} />
              <span>3D Constellation</span>
            </button>

            <button
              onClick={() => {
                setViewMode('grid');
                sounds.playClick();
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all ${
                viewMode === 'grid'
                  ? 'bg-electric text-navy-950 shadow-[0_2px_12px_rgba(0,210,255,0.3)] font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-navy-950 dark:hover:text-white'
              }`}
            >
              <BarChart3 size={15} />
              <span>Matrix Grid</span>
            </button>
          </div>
        </div>

        {/* View Modes */}
        <AnimatePresence mode="wait">
          {viewMode === '3d' ? (
            <motion.div
              key="3d-view"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
            >
              <Skills3DVisualizer />
            </motion.div>
          ) : (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {skillCategories.map((cat, idx) => (
                <TiltCard
                  key={cat.title}
                  maxTilt={10}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-navy-800 bg-white/70 dark:bg-navy-900/60 backdrop-blur-md shadow-md hover:border-electric/40"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-lg bg-electric/10 text-electric">
                      {cat.icon}
                    </div>
                    <h3 className="font-bold text-base text-navy-950 dark:text-white">
                      {cat.title}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-4">
                    {cat.skills.map((skill) => (
                      <div key={skill.name} className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-700 dark:text-slate-300 font-medium">{skill.name}</span>
                          <span className="text-electric font-mono font-semibold">{skill.level}</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-200 dark:bg-navy-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: skill.level }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.0, delay: idx * 0.05 }}
                            className="h-full bg-gradient-to-r from-electric to-blue-500 rounded-full shadow-[0_0_8px_#00d2ff]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </TiltCard>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
