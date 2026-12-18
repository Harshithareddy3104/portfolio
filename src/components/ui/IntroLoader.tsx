"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const duration = reducedMotion ? 0 : 950;
    let rafId = 0;

    const tick = (now: number) => {
      if (duration === 0) {
        setVisible(false);
        return;
      }
      const pct = Math.min(((now - start) / duration) * 100, 100);
      setProgress(Math.round(pct));
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-[#04060d] px-6"
        >
          <div className="relative flex flex-col items-center gap-6">
            <div className="relative flex h-20 w-20 items-center justify-center">
              <div className="animate-orbit-slow absolute inset-0 rounded-full border border-dashed border-cyan-400/50" />
              <div className="animate-orbit-reverse absolute inset-2 rounded-full border border-violet-400/50" />
              <span className="font-display text-xl font-bold tracking-wider text-gradient-spatial">
                MH
              </span>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <p className="font-mono text-xs tracking-[0.28em] text-cyan-300/90 uppercase">
                Initializing 3D Spatial Portfolio
              </p>
              <div className="h-1 w-56 overflow-hidden rounded-full bg-slate-800/80">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-violet-400 to-emerald-400 transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                {progress}%
              </span>
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-2 font-mono text-[11px] tracking-widest text-slate-500 underline-offset-4 transition hover:text-cyan-300 hover:underline"
            >
              SKIP INTRO
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
