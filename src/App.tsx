import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import { ArrowUp } from 'lucide-react';
import { sounds } from './utils/soundEffects';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    // Default to dark mode (navy/cyber theme)
    const saved = localStorage.getItem('portfolio-theme');
    return saved ? saved === 'dark' : true;
  });

  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const scrollToTop = () => {
    sounds.playLaser();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`min-h-screen relative transition-colors duration-300 ${
        darkMode ? 'bg-navy-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* 3D Custom Glowing Cursor */}
      <CustomCursor />

      {/* Navigation Bar */}
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Floating Back to Top 3D Action Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          onMouseEnter={() => sounds.playHover()}
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-electric hover:bg-electric-hover text-navy-950 shadow-[0_4px_25px_rgba(0,210,255,0.4)] hover:shadow-[0_4px_35px_rgba(0,210,255,0.7)] transition-all duration-300 transform hover:-translate-y-1 active:scale-95"
          title="Return to top"
        >
          <ArrowUp size={18} className="stroke-[2.5]" />
        </button>
      )}

      {/* Cyber Footer */}
      <footer className="py-10 text-center border-t border-slate-200/60 dark:border-navy-900/60 bg-white/80 dark:bg-navy-950/80 backdrop-blur-md text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-electric animate-pulse" />
            <span>Designed &amp; Engineered by <strong className="text-slate-800 dark:text-slate-200">Nameetha Nagesh</strong></span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px] text-slate-400 dark:text-slate-500">
            <span>React 19 &bull; Three.js &bull; Tailwind &bull; Framer Motion</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
