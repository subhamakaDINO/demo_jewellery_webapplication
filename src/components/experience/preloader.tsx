"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUIStore } from "@/store/ui";
import { BRAND } from "@/lib/constants";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const { preloaderDone, setPreloaderDone } = useUIStore();

  useEffect(() => {
    if (preloaderDone) return;
    const start = performance.now();
    const duration = 1600;

    const tick = (now: number) => {
      const p = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(p);
      if (p < 100) requestAnimationFrame(tick);
      else setTimeout(() => setPreloaderDone(true), 200);
    };

    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [preloaderDone, setPreloaderDone]);

  return (
    <AnimatePresence>
      {!preloaderDone && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <h1 className="font-canela text-5xl tracking-[0.35em] text-gold md:text-7xl">
              {BRAND.name}
            </h1>
            <div className="absolute inset-0 gold-shine opacity-60" />
          </motion.div>
          <p className="mt-6 text-xs tracking-[0.4em] uppercase text-soft-grey">
            Maison de Joaillerie
          </p>
          <div className="mt-16 h-px w-48 overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-gold"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="mt-4 font-display text-sm text-gold tabular-nums">
            {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
