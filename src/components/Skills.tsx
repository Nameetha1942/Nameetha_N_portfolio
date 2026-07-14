import { motion } from 'framer-motion';
import { Terminal, Database, Cpu, Globe, Settings } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages',
      icon: <Terminal size={22} />,
      skills: [
        { name: 'Java', level: '90%' },
        { name: 'Python', level: '88%' },
        { name: 'JavaScript', level: '80%' },
        { name: 'HTML5 / CSS3', level: '95%' },
      ]
    },
    {
      title: 'Backend & Web',
      icon: <Globe size={22} />,
      skills: [
        { name: 'Flask / FastAPI', level: '75%' },
        { name: 'Node.js & Express', level: '80%' },
        { name: 'React', level: '80%' },
        { name: 'REST APIs', level: '85%' },
      ]
    },
    {
      title: 'Databases',
      icon: <Database size={22} />,
      skills: [
        { name: 'SQL (MySQL/Postgres)', level: '90%' },
        { name: 'MongoDB', level: '80%' },
        { name: 'SQLite', level: '85%' },
        { name: 'Database Schemas', level: '90%' },
      ]
    },
    {
      title: 'Tools & Utilities',
      icon: <Settings size={22} />,
      skills: [
        { name: 'Git & GitHub', level: '85%' },
        { name: 'Postman', level: '90%' },
        { name: 'VS Code', level: '95%' },
        { name: 'Docker', level: '70%' },
      ]
    },
    {
      title: 'Data & ML Speciality',
      icon: <Cpu size={22} />,
      skills: [
        { name: 'Data Analytics', level: '85%' },
        { name: 'Machine Learning', level: '70%' },
        { name: 'Predictive Modeling', level: '75%' },
        { name: 'Data Visualization', level: '80%' },
      ]
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <section id="skills" className="py-24 bg-white dark:bg-navy-950">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-sm font-mono text-electric tracking-widest uppercase">02. Stack</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-navy-950 dark:text-white">
            Skills & Capabilities
          </h2>
          <div className="w-12 h-1 bg-electric rounded mt-3 mx-auto md:mx-0"></div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={cardVariants}
              className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-navy-800 bg-slate-50/40 dark:bg-navy-900/40 backdrop-blur-sm shadow-lg hover:border-electric/30 dark:hover:border-electric/30 transition-all duration-300 group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3.5 mb-6">
                <div className="p-3 bg-electric/10 rounded-lg text-electric group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="font-bold text-lg text-navy-950 dark:text-slate-100">
                  {category.title}
                </h3>
              </div>

              {/* Skills Progress List */}
              <div className="flex flex-col gap-5">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-700 dark:text-slate-300 font-medium">{skill.name}</span>
                      <span className="text-electric font-mono text-xs">{skill.level}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-navy-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.level }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                        className="h-full bg-electric rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
