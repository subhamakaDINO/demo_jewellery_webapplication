"use client";

import { Shield, Gem, Award, Plane, Gift, Users } from "lucide-react";
import { WHY_CHOOSE } from "@/lib/constants";
import { Reveal, TextReveal } from "@/components/experience/reveal";

const ICONS = [Shield, Gem, Award, Plane, Gift, Users];

export function WhyChooseSection() {
  return (
    <section className="py-28 md:py-36 border-y border-gold/10">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="mb-16 text-center">
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
            The Aurelia Promise
          </p>
          <TextReveal
            text="Why Choose Us"
            className="font-canela text-4xl md:text-6xl text-champagne justify-center"
            as="h2"
          />
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="group text-center px-6">
                  <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center border border-gold/25 text-gold transition-all duration-500 group-hover:border-gold group-hover:bg-gold/10">
                    <Icon className="h-5 w-5" strokeWidth={1.25} />
                  </div>
                  <h3 className="font-display text-xl text-champagne">{item.title}</h3>
                  <p className="mt-3 text-sm text-soft-grey">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
