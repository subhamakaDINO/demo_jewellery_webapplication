"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/experience/reveal";

export function VideoStorySection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.15, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0.4, 1]);

  return (
    <section ref={ref} className="relative h-[70vh] md:h-[85vh] overflow-hidden">
      <motion.div style={{ scale, opacity }} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-background/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </motion.div>
      <div className="relative z-10 flex h-full items-center justify-center px-5 text-center">
        <Reveal>
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold mb-4">
            A Film by Aurelia
          </p>
          <h2 className="font-canela text-4xl md:text-6xl lg:text-7xl text-champagne max-w-3xl text-balance">
            Where light meets legacy.
          </h2>
          <p className="mt-6 text-soft-grey max-w-md mx-auto">
            Watch the making of a solitaire — from rough diamond to forever.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
