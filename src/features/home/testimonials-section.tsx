"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import { Reveal, TextReveal } from "@/components/experience/reveal";

export function TestimonialsSection() {
  return (
    <section className="py-28 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="mb-16 text-center">
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
            Clientèle
          </p>
          <TextReveal
            text="Words of Devotion"
            className="font-canela text-4xl md:text-6xl text-champagne justify-center"
            as="h2"
          />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.1}>
              <blockquote className="glass h-full p-8 md:p-10">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <Star
                      key={si}
                      className="h-3.5 w-3.5 fill-gold text-gold"
                    />
                  ))}
                </div>
                <p className="font-display text-lg leading-relaxed text-champagne">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-8 flex items-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <cite className="not-italic text-sm text-champagne">
                      {t.name}
                    </cite>
                    <p className="text-xs text-soft-grey">{t.location}</p>
                  </div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
