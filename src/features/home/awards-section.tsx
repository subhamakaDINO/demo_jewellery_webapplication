"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { AWARDS } from "@/lib/constants";
import { Reveal, TextReveal } from "@/components/experience/reveal";

function AnimatedNumber({ value }: { value: number }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString()}+
    </span>
  );
}

export function AwardsSection() {
  return (
    <section className="py-28 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="mb-16 text-center">
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
            Recognition
          </p>
          <TextReveal
            text="Awards & Certifications"
            className="font-canela text-4xl md:text-5xl text-champagne justify-center"
            as="h2"
          />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4">
          {AWARDS.map((award, i) => (
            <Reveal key={award.label} delay={i * 0.1}>
              <div className="text-center border border-gold/15 py-10 px-4 hover:border-gold/40 transition-colors duration-500">
                <p className="font-canela text-4xl md:text-5xl text-gold">
                  <AnimatedNumber value={award.value} />
                </p>
                <p className="mt-3 text-[11px] tracking-[0.25em] uppercase text-soft-grey">
                  {award.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-14 opacity-60">
          {["IGI", "GIA", "BIS", "SGL"].map((badge) => (
            <span
              key={badge}
              className="font-display text-xl tracking-[0.3em] text-champagne/50"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
