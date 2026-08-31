import { useState, useRef, useEffect, type FormEvent, type ReactNode } from 'react';
import { Terminal as TerminalIcon, Maximize2, Minimize2 } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

interface HistoryItem {
  command: string;
  output: ReactNode;
}

export default function CyberTerminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: 'welcome',
      output: (
        <div className="text-slate-300 space-y-1">
          <p className="text-electric font-semibold">
            ⚡ Nameetha Nagesh Cyber Console v2.6.0 [Interactive Mode]
          </p>
          <p className="text-xs text-slate-400">
            Type <span className="text-electric font-mono">help</span> to view available system commands.
          </p>
        </div>
      ),
    },
  ]);
  const [isMaximized, setIsMaximized] = useState(false);
  const [matrixMode, setMatrixMode] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    sounds.playLaser();

    let output: React.ReactNode;

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-xs">
            <p className="text-slate-400 font-mono">Available commands:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 text-slate-300">
              <div><span className="text-electric font-bold">about</span> - Developer summary</div>
              <div><span className="text-electric font-bold">skills</span> - Stack &amp; technologies</div>
              <div><span className="text-electric font-bold">projects</span> - Featured works</div>
              <div><span className="text-electric font-bold">experience</span> - Internships &amp; roles</div>
              <div><span className="text-electric font-bold">contact</span> - Email &amp; LinkedIn links</div>
              <div><span className="text-electric font-bold">education</span> - University &amp; CGPA</div>
              <div><span className="text-electric font-bold">matrix</span> - Toggle cyber visual matrix</div>
              <div><span className="text-electric font-bold">clear</span> - Wipe console</div>
            </div>
          </div>
        );
        break;

      case 'about':
        output = (
          <p className="text-xs text-slate-300 leading-relaxed font-light">
            Nameetha Nagesh &bull; Computer Science Engineer specializing in Full-Stack Web Development (React, Node, Express, Flask) and Data Analytics/Machine Learning (Python, SQL, Scikit-learn). Graduated with 8.60 CGPA from Mahendra MEC / Anna University.
          </p>
        );
        break;

      case 'skills':
        output = (
          <div className="text-xs space-y-1">
            <p className="text-electric font-bold">&gt; CORE TECH STACK:</p>
            <p className="text-slate-300">&bull; Languages: Java, Python, JavaScript, SQL, HTML5/CSS3</p>
            <p className="text-slate-300">&bull; Full Stack: React.js, Node.js, Express.js, Flask, Tailwind CSS</p>
            <p className="text-slate-300">&bull; Databases: MySQL, PostgreSQL, MongoDB, SQLite</p>
            <p className="text-slate-300">&bull; Data &amp; AI: Machine Learning, Data Analytics, Pandas, Scikit-Learn</p>
            <p className="text-slate-300">&bull; Tools: Git, GitHub, Postman, Docker, VS Code, Vite</p>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="text-xs space-y-1.5">
            <p className="text-electric font-bold">&gt; RECENT DEPLOYMENTS &amp; CODE:</p>
            <div>
              <span className="text-white font-semibold">1. Study Hive</span> - Full-stack student collaboration hub (MERN).
              <a href="https://study-hive-phi.vercel.app/" target="_blank" rel="noreferrer" className="text-electric ml-2 underline">Live Demo</a>
            </div>
            <div>
              <span className="text-white font-semibold">2. College Issues Reporting System</span> - Flask + MySQL campus tracking system.
            </div>
            <div>
              <span className="text-white font-semibold">3. E-Commerce Platform</span> - Dynamic cart, inventory state management (MERN).
            </div>
          </div>
        );
        break;

      case 'experience':
        output = (
          <div className="text-xs space-y-1.5">
            <p className="text-electric font-bold">&gt; TIMELINE:</p>
            <p className="text-slate-300">&bull; <strong className="text-white">AI &amp; Data Science Intern</strong> @ Besant Technologies (Jan 2026 – May 2026)</p>
            <p className="text-slate-300">&bull; <strong className="text-white">Full-Stack Development Intern</strong> @ Arka Technologies (Aug 2025 – Dec 2025)</p>
          </div>
        );
        break;

      case 'education':
        output = (
          <p className="text-xs text-slate-300">
            🎓 <strong className="text-white">B.E. in Computer Science &amp; Engineering</strong> | Mahendra MEC / Anna University (2022-2026) | <span className="text-electric font-bold">CGPA: 8.60/10</span>
          </p>
        );
        break;

      case 'contact':
        output = (
          <div className="text-xs space-y-1">
            <p className="text-slate-300">&bull; Email: <a href="mailto:nameethanagesh@gmail.com" className="text-electric underline">nameethanagesh@gmail.com</a></p>
            <p className="text-slate-300">&bull; LinkedIn: <a href="https://linkedin.com/in/nameetha-nagesh-4aa840336" target="_blank" rel="noreferrer" className="text-electric underline">linkedin.com/in/nameetha-nagesh</a></p>
            <p className="text-slate-300">&bull; GitHub: <a href="https://github.com/Nameetha1942" target="_blank" rel="noreferrer" className="text-electric underline">github.com/Nameetha1942</a></p>
          </div>
        );
        break;

      case 'matrix':
        setMatrixMode((prev) => !prev);
        output = (
          <p className="text-emerald-400 font-mono text-xs">
            [+] Matrix Cyber Mode toggled {matrixMode ? 'OFF' : 'ON'}.
          </p>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        output = (
          <p className="text-red-400 text-xs font-mono">
            Unknown command: "{cmd}". Type <span className="text-electric">help</span> for command list.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: input, output }]);
    setInput('');
  };

  return (
    <div
      className={`relative w-full rounded-2xl border border-slate-200 dark:border-navy-800 bg-navy-950 text-slate-100 font-mono shadow-2xl overflow-hidden transition-all duration-300 ${
        isMaximized ? 'fixed inset-4 z-50 h-[calc(100vh-2rem)]' : 'h-[360px] sm:h-[400px]'
      }`}
    >
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-navy-900 border-b border-navy-800 select-none">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer hover:opacity-80" onClick={() => setHistory([])} />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80 cursor-pointer hover:opacity-80" onClick={() => setMatrixMode(!matrixMode)} />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80 cursor-pointer hover:opacity-80" onClick={() => setIsMaximized(!isMaximized)} />
          <span className="text-xs text-slate-400 font-sans ml-2 flex items-center gap-1.5">
            <TerminalIcon size={13} className="text-electric" />
            guest@nameetha-terminal:~
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMaximized(!isMaximized)}
            className="text-slate-400 hover:text-white p-1 rounded hover:bg-navy-800 transition-colors"
            title={isMaximized ? 'Minimize' : 'Maximize'}
          >
            {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      {/* Terminal Body */}
      <div
        onClick={() => inputRef.current?.focus()}
        className={`p-4 sm:p-5 overflow-y-auto h-[calc(100%-48px)] text-xs sm:text-sm space-y-3 cursor-text ${
          matrixMode ? 'text-emerald-400 font-mono tracking-wider' : ''
        }`}
      >
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex items-center gap-2 text-electric">
              <span className="text-slate-500 font-mono">&gt;</span>
              <span className="text-white font-bold">{item.command}</span>
            </div>
            <div className="pl-4">{item.output}</div>
          </div>
        ))}

        {/* Input Form */}
        <form onSubmit={handleCommand} className="flex items-center gap-2 pt-1">
          <span className="text-electric font-bold">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => {
              sounds.playKeyClick();
              setInput(e.target.value);
            }}
            placeholder="Type 'help' or command..."
            className="flex-1 bg-transparent border-none outline-none text-white font-mono placeholder:text-slate-600 caret-electric text-xs sm:text-sm"
          />
        </form>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
