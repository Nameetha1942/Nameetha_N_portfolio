import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export default function HologramBadge3D() {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    setIsFlipped(!isFlipped);
    sounds.playClick();
  };

  return (
    <div
      style={{ perspective: 1200 }}
      className="relative w-full max-w-md mx-auto cursor-pointer group"
      onClick={handleClick}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', damping: 15 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full min-h-[380px] rounded-2xl border border-electric/30 bg-gradient-to-br from-white/80 via-slate-50/70 to-white/90 dark:from-navy-900/90 dark:via-navy-950/90 dark:to-navy-900/80 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,210,255,0.15)] group-hover:shadow-[0_15px_50px_rgba(0,210,255,0.3)] transition-all duration-500 overflow-hidden p-7"
      >
        {/* Holographic Scanning Laser Animation */}
        <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-electric to-transparent opacity-50 animate-[scan_3.5s_ease-in-out_infinite] pointer-events-none" />

        {/* Holographic Iridescent Sheen Layer */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-electric/5 to-purple-500/10 pointer-events-none group-hover:opacity-100 transition-opacity" />

        {/* FRONT FACE */}
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className="flex flex-col justify-between h-full relative z-10"
        >
          {/* Header Row */}
          <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-navy-800/80 pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-electric/10 border border-electric/40 text-electric flex items-center justify-center font-bold text-lg shadow-[0_0_12px_rgba(0,210,255,0.3)]">
                  NN
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white dark:border-navy-950 flex items-center justify-center">
                  <CheckCircle2 size={10} className="text-white" />
                </div>
              </div>

              <div>
                <h4 className="font-extrabold text-base text-navy-950 dark:text-white tracking-tight flex items-center gap-1.5">
                  Nameetha Nagesh
                  <ShieldCheck size={16} className="text-electric" />
                </h4>
                <span className="text-[11px] font-mono text-electric tracking-wide">
                  ID: ENG-2026-DEV
                </span>
              </div>
            </div>

            <span className="text-[10px] font-mono text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full animate-pulse">
              ACTIVE
            </span>
          </div>

          {/* Core Specs */}
          <div className="flex flex-col gap-3 my-2">
            <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-100/50 dark:bg-navy-950/50 border border-slate-200/50 dark:border-navy-800/60">
              <GraduationCap size={18} className="text-electric flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">Degree</span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  B.E. Computer Science Engineering
                </span>
                <span className="text-[11px] text-slate-500 block">Mahendra MEC &bull; Anna University</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-100/50 dark:bg-navy-950/50 border border-slate-200/50 dark:border-navy-800/60">
              <div className="flex items-center gap-3">
                <Award size={18} className="text-electric flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">Cumulative Score</span>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    CGPA: 8.60 / 10.0
                  </span>
                </div>
              </div>
              <span className="text-xs font-mono text-electric font-bold bg-electric/10 px-2 py-0.5 rounded">
                Distinction
              </span>
            </div>

            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-100/50 dark:bg-navy-950/50 border border-slate-200/50 dark:border-navy-800/60">
              <MapPin size={18} className="text-electric flex-shrink-0" />
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">Base & Timeline</span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Tamil Nadu, India &bull; Batch 2022 - 2026
                </span>
              </div>
            </div>
          </div>

          {/* Footer Badge Hint */}
          <div className="pt-3 border-t border-slate-200/60 dark:border-navy-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1 text-electric">
              <Sparkles size={13} />
              Verified Spec
            </span>
            <span className="text-[10px] italic">Click to flip card &rarr;</span>
          </div>
        </div>

        {/* BACK FACE */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="absolute inset-0 p-7 flex flex-col justify-between h-full bg-navy-950 text-white rounded-2xl z-10"
        >
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-navy-800 mb-4">
              <span className="text-xs font-mono text-electric uppercase tracking-wider">Engineering Focus</span>
              <span className="text-[10px] font-mono text-slate-400">SYS_V2.6</span>
            </div>

            <div className="space-y-3 text-xs text-slate-300 font-light leading-relaxed">
              <p>
                <strong className="text-white font-medium">Architecture Philosophy:</strong> Clean code, modular micro-services, performant full-stack applications, and robust data processing pipelines.
              </p>
              <div className="p-3 rounded-lg bg-navy-900 border border-navy-800 font-mono text-[11px] text-electric">
                &gt; Stack: React + Node + Python + SQL<br />
                &gt; Analytics: ML Models &amp; Dashboards<br />
                &gt; Available for: Dev &amp; Analyst roles
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-navy-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>READY_TO_DEPLOY</span>
            <span className="text-electric">&larr; Click to flip back</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
