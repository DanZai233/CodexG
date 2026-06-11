import { motion } from "motion/react";

export function StainedGlass({ intensity }: { intensity: number }) {
  const baseOpacity = 0.6 + Math.min(intensity * 0.08, 0.4);

  return (
    <div className="relative w-72 h-[26rem] sm:w-[22rem] sm:h-[32rem] mx-auto filter drop-shadow-[0_0_35px_rgba(251,191,36,0.65)] bg-slate-100/10 p-2 rounded-t-full border-4 border-amber-300">
      
      {/* Container for the window */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <defs>
          <clipPath id="arch-orthodox">
             {/* Traditional Christian Gothic pointed arch or elegant round-arched layout */}
             <path d="M 0,40 Q 50,-15 100,40 L 100,100 L 0,100 Z" />
          </clipPath>
        </defs>

        <g clipPath="url(#arch-orthodox)">
          {/* Main radiant glass panes - celestial gold sky, divine cyber-cyan water, pure ivory whites */}
          <motion.polygon
            points="0,40 50,0 50,55 0,55"
            fill="url(#holyGoldGrad)"
            stroke="#b45309"
            strokeWidth="1.2"
            animate={{ opacity: [baseOpacity, baseOpacity + 0.2, baseOpacity] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0 }}
          />
          <motion.polygon
            points="100,40 50,0 50,55 100,55"
            fill="url(#holyGoldGradLight)"
            stroke="#b45309"
            strokeWidth="1.2"
            animate={{ opacity: [baseOpacity, baseOpacity + 0.25, baseOpacity] }}
            transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          />
          <motion.polygon
            points="0,55 50,55 50,100 0,100"
            fill="url(#holyCyanGrad)"
            stroke="#b45309"
            strokeWidth="1.2"
            animate={{ opacity: [baseOpacity, baseOpacity + 0.15, baseOpacity] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          />
          <motion.polygon
            points="100,55 50,55 50,100 100,100"
            fill="url(#holyCyanGradLight)"
            stroke="#b45309"
            strokeWidth="1.2"
            animate={{ opacity: [baseOpacity, baseOpacity + 0.18, baseOpacity] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
          />

          {/* Inner majestic Holy Cross structural frame (Christian Orthodoxy symbol integrated in the stained glass grid) */}
          <path 
            d="M 46,10 L 54,10 L 54,42 L 85,42 L 85,48 L 54,48 L 54,95 L 46,95 L 46,48 L 15,48 L 15,42 L 46,42 Z" 
            fill="url(#divineLightGrad)" 
            stroke="#f59e0b" 
            strokeWidth="1.5"
            className="drop-shadow-[0_0_15px_rgba(255,255,255,1)]"
          />

          {/* Golden Rays streaming from Heaven at top */}
          <line x1="50" y1="0" x2="10" y2="100" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
          <line x1="50" y1="0" x2="30" y2="100" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="2,2" opacity="0.7" />
          <line x1="50" y1="0" x2="70" y2="100" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
          <line x1="50" y1="0" x2="90" y2="100" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />

          {/* Cyber Halo circles in the center intersection of the Cross */}
          <circle cx="50" cy="45" r="16" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3,1" opacity="0.8" />
          <circle cx="50" cy="45" r="12" fill="none" stroke="#fff" strokeWidth="1" opacity="0.9" />

          <defs>
             {/* Gold gradients for a grand cathedral feel */}
             <linearGradient id="holyGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
               <stop offset="0%" stopColor="#fef3c7" />
               <stop offset="50%" stopColor="#f59e0b" />
               <stop offset="100%" stopColor="#d97706" />
             </linearGradient>
             <linearGradient id="holyGoldGradLight" x1="100%" y1="0%" x2="0%" y2="100%">
               <stop offset="0%" stopColor="#fff" />
               <stop offset="60%" stopColor="#fbbf24" />
               <stop offset="100%" stopColor="#b45309" />
             </linearGradient>

             {/* Soft sacred Cyans and divine azure lights */}
             <linearGradient id="holyCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
               <stop offset="0%" stopColor="#ecfeff" stopOpacity="0.8" />
               <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
             </linearGradient>
             <linearGradient id="holyCyanGradLight" x1="100%" y1="0%" x2="0%" y2="100%">
               <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.8" />
               <stop offset="100%" stopColor="#0284c7" stopOpacity="0.8" />
             </linearGradient>

             {/* Pure celestial glow for the central Cross */}
             <linearGradient id="divineLightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
               <stop offset="0%" stopColor="#ffffff" />
               <stop offset="70%" stopColor="#fef3c7" />
               <stop offset="100%" stopColor="#f59e0b" />
             </linearGradient>
          </defs>
        </g>
        
        {/* Sacred Gothic frame contour outline */}
        <path d="M 0,40 Q 50,-15 100,40 L 100,100 L 0,100 Z" fill="none" stroke="#78350f" strokeWidth="3" />
      </svg>
      
      {/* Floating Divine Codex Symbol at the center intersection of the Cross */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ top: "15%" }}
        animate={{ 
           scale: [1, 1.05 + intensity * 0.04, 1],
           textShadow: [
              "0 0 15px #fbbf24, 0 0 30px #ffffff",
              "0 0 25px #fbbf24, 0 0 45px #38bdf8, 0 0 60px #fbbf24",
              "0 0 15px #fbbf24, 0 0 30px #ffffff"
           ]
        }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-mono text-3xl sm:text-4xl text-neutral-950 font-black tracking-widest drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]">
          CODEX
        </span>
      </motion.div>

      {/* Halo particles overlay */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-mono font-semibold text-amber-500/80 animate-pulse bg-white/80 py-0.5 px-2 rounded border border-amber-300 shadow-sm">
        † DIVINE_INHERITANCE †
      </div>
    </div>
  );
}
