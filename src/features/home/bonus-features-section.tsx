"use client";

import Link from "next/link";
import { Sparkles, Scan, Glasses } from "lucide-react";
import { Reveal, TextReveal } from "@/components/experience/reveal";
import { Button } from "@/components/ui/button";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI Jewellery Recommendation",
    description: "Tell us the occasion — we curate pieces with quiet intelligence.",
    href: "/ai-recommend",
  },
  {
    icon: Glasses,
    title: "Virtual Try-On",
    description: "Preview rings and necklaces on yourself before you decide.",
    href: "/try-on",
  },
  {
    icon: Scan,
    title: "AR Preview",
    description: "Place sculptural pieces in your space with augmented reality.",
    href: "/ar-preview",
  },
];

export function BonusFeaturesSection() {
  return (
    <section className="py-28 md:py-36 border-t border-gold/10">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="mb-14 text-center">
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
            The Future of Atelier
          </p>
          <TextReveal
            text="Immersive Experiences"
            className="font-canela text-4xl md:text-5xl text-champagne justify-center"
            as="h2"
          />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1}>
              <div className="group relative overflow-hidden border border-white/5 bg-charcoal/50 p-8 md:p-10 h-full flex flex-col">
                <f.icon className="h-6 w-6 text-gold mb-6" strokeWidth={1.25} />
                <h3 className="font-display text-2xl text-champagne">{f.title}</h3>
                <p className="mt-3 text-sm text-soft-grey flex-1">{f.description}</p>
                <Button asChild variant="ghost" className="mt-8 self-start px-0">
                  <Link href={f.href}>Coming Soon →</Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
