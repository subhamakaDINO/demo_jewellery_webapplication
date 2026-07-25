"use client";

import { Reveal, GoldDust } from "@/components/experience/reveal";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  centered?: boolean;
}

export function PageHero({
  eyebrow,
  title,
  description,
  className,
  centered = false,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-white/5 pt-32 pb-16 md:pt-40 md:pb-24",
        className
      )}
    >
      <GoldDust count={18} />
      <div
        className={cn(
          "relative z-10 mx-auto max-w-[1600px] px-5 md:px-10",
          centered && "text-center"
        )}
      >
        <Reveal>
          <p className="mb-4 text-[11px] tracking-[0.35em] uppercase text-gold">
            {eyebrow}
          </p>
          <h1 className="font-canela text-5xl text-champagne md:text-7xl lg:text-8xl">
            {title}
          </h1>
          {description && (
            <p
              className={cn(
                "mt-6 max-w-2xl text-lg leading-relaxed text-soft-grey md:text-xl",
                centered && "mx-auto"
              )}
            >
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
