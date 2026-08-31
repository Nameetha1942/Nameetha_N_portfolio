import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { sounds } from '../utils/soundEffects';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(() => sounds.getMuted());

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress(totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0);
      setScrolled(currentScroll > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const muted = sounds.toggleMute();
    setIsMuted(muted);
  };

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Terminal', href: '#terminal' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-navy-950/85 backdrop-blur-xl py-3.5 border-b border-slate-200/60 dark:border-navy-850/60 shadow-lg shadow-navy-950/5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo with 3D Cyber Indicator */}
        <a
          href="#hero"
          onClick={() => sounds.playLaser()}
          onMouseEnter={() => sounds.playHover()}
          className="flex items-center gap-2.5 group"
        >
          <div className="relative flex items-center justify-center w-7 h-7 rounded-lg bg-electric/10 border border-electric/40 text-electric group-hover:scale-110 transition-transform">
            <span className="w-2 h-2 bg-electric rounded-full animate-ping absolute" />
            <span className="w-2 h-2 bg-electric rounded-full relative" />
          </div>
          <span className="font-heading font-extrabold text-lg tracking-tight text-navy-950 dark:text-white group-hover:text-electric transition-colors">
            nameetha<span className="text-electric">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
          <ul className="flex items-center gap-6 list-none">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={() => sounds.playClick()}
                  onMouseEnter={() => sounds.playHover()}
                  className="relative text-xs font-mono font-medium text-slate-600 dark:text-slate-300 hover:text-navy-950 dark:hover:text-white transition-colors duration-200 group py-1"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-electric scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 pl-3 border-l border-slate-200 dark:border-navy-800">
            {/* Sound FX Toggle */}
            <button
              onClick={toggleSound}
              className="p-2 rounded-xl border border-slate-200 dark:border-navy-800 hover:border-electric dark:hover:border-electric bg-slate-100/80 dark:bg-navy-900/60 text-slate-600 dark:text-slate-300 hover:text-electric dark:hover:text-electric transition-all"
              title={isMuted ? 'Unmute 3D audio effects' : 'Mute 3D audio effects'}
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="text-electric" />}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => {
                toggleDarkMode();
                sounds.playClick();
              }}
              className="p-2 rounded-xl border border-slate-200 dark:border-navy-800 hover:border-electric dark:hover:border-electric bg-slate-100/80 dark:bg-navy-900/60 text-slate-600 dark:text-slate-300 hover:text-electric dark:hover:text-electric transition-all"
              title="Toggle theme"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          {/* Sound FX Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-lg border border-slate-200 dark:border-navy-800 bg-slate-100 dark:bg-navy-900/50 text-slate-600 dark:text-slate-300 hover:text-electric transition-colors"
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} className="text-electric" />}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg border border-slate-200 dark:border-navy-800 bg-slate-100 dark:bg-navy-900/50 text-slate-600 dark:text-slate-300 hover:text-electric transition-colors"
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Hamburger Menu */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg border border-slate-200 dark:border-navy-800 text-slate-600 dark:text-slate-300"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Glowing Neon Scroll Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-electric via-blue-500 to-purple-500 shadow-[0_0_8px_#00d2ff]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden w-full bg-white/95 dark:bg-navy-950/95 backdrop-blur-xl border-b border-slate-200 dark:border-navy-800 overflow-hidden"
          >
            <ul className="flex flex-col gap-2 px-6 py-6 list-none border-t border-slate-100 dark:border-navy-900/50">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={() => {
                      setIsOpen(false);
                      sounds.playClick();
                    }}
                    className="block text-sm font-mono font-medium text-slate-700 dark:text-slate-300 hover:text-electric dark:hover:text-electric transition-colors py-2"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
