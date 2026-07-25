"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CRAFTSMANSHIP_STEPS } from "@/lib/constants";
import { TextReveal } from "@/components/experience/reveal";

gsap.registerPlugin(ScrollTrigger);

export function CraftsmanshipSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".craft-step", {
        opacity: 0,
        x: -40,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-[60%] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08),transparent)] pointer-events-none" />
      <div className="mx-auto max-w-[1600px] px-5 md:px-10" ref={containerRef}>
        <div className="mb-16 md:mb-24 max-w-xl">
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
            From Sketch to Sparkle
          </p>
          <TextReveal
            text="Our Craftsmanship"
            className="font-canela text-4xl md:text-6xl text-champagne"
          />
          <p className="mt-5 text-soft-grey leading-relaxed">
            Seven acts of devotion. Every piece travels through the hands of master artisans before it reaches yours.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-[27px] top-0 bottom-0 w-px bg-gradient-to-b from-gold via-gold/30 to-transparent md:left-1/2 md:-translate-x-px" />
          <ol className="space-y-12 md:space-y-16">
            {CRAFTSMANSHIP_STEPS.map((step, i) => (
              <li
                key={step.step}
                className={`craft-step relative grid md:grid-cols-2 gap-6 md:gap-16 items-center ${
                  i % 2 === 1 ? "md:text-right" : ""
                }`}
              >
                <div
                  className={`${i % 2 === 1 ? "md:order-2 md:text-left" : "md:text-right"} pl-16 md:pl-0`}
                >
                  <span className="font-canela text-5xl text-gold/30">{step.step}</span>
                  <h3 className="font-display text-2xl md:text-3xl text-champagne mt-2">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-soft-grey max-w-sm inline-block">
                    {step.description}
                  </p>
                </div>
                <div
                  className={`absolute left-[19px] md:left-1/2 md:-translate-x-1/2 h-4 w-4 rounded-full border border-gold bg-background ${
                    i % 2 === 1 ? "" : ""
                  }`}
                />
                <div className={i % 2 === 1 ? "md:order-1" : "hidden md:block"} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
