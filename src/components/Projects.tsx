import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export default function Projects() {
  const projects = [
    {
      title: 'College Issues Reporting System',
      tag: 'Flask & SQL',
      desc: 'Full-stack campus management system with real-time status tracking and relational data modeling.',
      tech: ['Python', 'Flask', 'MySQL', 'JavaScript', 'HTML5/CSS3'],
      github: 'https://github.com/Nameetha1942',
      live: null
    },
    {
      title: 'Study Hive – Student Collaboration',
      tag: 'MERN Stack',
      desc: 'Full-stack collaborative platform with secure authentication and scalable resource database design.',
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT Auth'],
      github: 'https://github.com/Nameetha1942/StudyHive',
      live: 'https://study-hive-phi.vercel.app/'
    },
    {
      title: 'E-Commerce Web Application',
      tag: 'Full Stack Development',
      desc: 'Full-stack e-commerce platform with real-time inventory logic and dynamic cart state management.',
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs'],
      github: 'https://github.com/Nameetha1942',
      live: null
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (idx: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
        delay: idx * 0.1
      }
    })
  };

  return (
    <section id="projects" className="py-24 bg-white dark:bg-navy-950">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-sm font-mono text-electric tracking-widest uppercase">04. Works</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-navy-950 dark:text-white">
            Featured Projects
          </h2>
          <div className="w-12 h-1 bg-electric rounded mt-3 mx-auto md:mx-0"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-navy-800 bg-slate-50/40 dark:bg-navy-900/40 backdrop-blur-sm shadow-md hover:border-electric/30 dark:hover:border-electric/30 hover:shadow-xl transition-all duration-300"
            >
              {/* Card Main Info */}
              <div>
                {/* Header Tag & Links */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-mono text-electric bg-electric-dim px-2.5 py-1 rounded">
                    {project.tag}
                  </span>
                  <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                    {project.github && (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-electric transition-colors" 
                        title="GitHub Repository"
                      >
                        <GithubIcon />
                      </a>
                    )}
                    {project.live && (
                      <a 
                        href={project.live} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-electric transition-colors" 
                        title="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Project Title */}
                <h3 className="font-bold text-lg sm:text-xl mb-3 text-slate-900 dark:text-slate-100 group-hover:text-electric transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Project Description */}
                <p className="text-sm text-slate-650 dark:text-slate-400 font-light leading-relaxed mb-6">
                  {project.desc}
                </p>
              </div>

              {/* Technologies Badges */}
              <div className="mt-auto">
                <div className="w-full h-[1px] bg-slate-200/50 dark:bg-navy-800 mb-5"></div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span 
                      key={t} 
                      className="text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-navy-950 px-2 py-0.5 rounded border border-slate-200 dark:border-navy-850"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
