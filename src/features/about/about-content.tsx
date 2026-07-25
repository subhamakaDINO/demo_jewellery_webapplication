"use client";

import { Reveal } from "@/components/experience/reveal";
import { AWARDS, CRAFTSMANSHIP_STEPS, BRAND } from "@/lib/constants";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const MAISON_TIMELINE = [
  {
    year: "1982",
    title: "The First Atelier",
    description:
      "Founded in South Mumbai by master goldsmith Rajesh Kapoor, Aurelia began as a private workshop serving discerning families along Hughes Road.",
  },
  {
    year: "1998",
    title: "Haute Joaillerie",
    description:
      "Expanded into diamond setting and CAD design, establishing partnerships with IGI and GIA for certified stones.",
  },
  {
    year: "2010",
    title: "Delhi Maison Opens",
    description:
      "The Mehrauli maison introduced private bridal suites and heritage temple jewellery reinterpreted for contemporary wardrobes.",
  },
  {
    year: "2018",
    title: "Global Recognition",
    description:
      "Aurelia pieces featured at Paris Haute Couture Week. White-glove shipping extended to 40 countries.",
  },
  {
    year: "2024",
    title: "The Digital Atelier",
    description:
      "Virtual consultations, AI-assisted design, and AR try-on experiences — luxury reimagined for a new generation.",
  },
] as const;

export function AboutContent() {
  return (
    <>
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <Reveal>
              <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
                Our Story
              </p>
              <h2 className="font-canela text-4xl text-champagne md:text-5xl leading-tight">
                A maison born of devotion, not display
              </h2>
              <div className="mt-8 space-y-5 text-soft-grey leading-relaxed">
                <p>
                  For over four decades, {BRAND.name} has stood at the intersection of
                  Indian heritage and European refinement. We do not chase trends — we
                  pursue permanence. Each piece is conceived as an heirloom, designed to
                  be passed through generations with its story intact.
                </p>
                <p>
                  Our ateliers in Mumbai, Delhi, and Bengaluru house master karigars
                  whose hands have shaped more than twenty-eight thousand creations. From
                  the first pencil sketch to the final mirror polish, every act is
                  performed with the quiet confidence of true craft.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15} direction="left">
              <div className="relative aspect-[4/5] overflow-hidden border border-white/5">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url(https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&q=80)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="font-canela text-2xl text-champagne italic">
                    &ldquo;Craft is the language of forever.&rdquo;
                  </p>
                  <p className="mt-2 text-xs tracking-[0.2em] uppercase text-gold">
                    — Rajesh Kapoor, Founder
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-charcoal/30 py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <Reveal>
            <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
              Philosophy
            </p>
            <h2 className="font-canela text-4xl text-champagne md:text-5xl max-w-2xl">
              Restraint as the highest form of luxury
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Material Integrity",
                body: "We source only conflict-free diamonds and BIS-hallmarked gold. Every stone above 0.30ct carries independent certification.",
              },
              {
                title: "Human Touch",
                body: "No algorithm replaces the eye of a master setter. Technology serves precision; the hand delivers soul.",
              },
              {
                title: "Timeless Design",
                body: "We design for decades, not seasons. Proportions are studied, silhouettes refined, ornamentation earned.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="glass h-full p-8 md:p-10">
                  <span className="font-canela text-3xl text-gold/40">0{i + 1}</span>
                  <h3 className="mt-4 font-display text-xl text-champagne">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-soft-grey">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <Reveal>
            <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
              Heritage
            </p>
            <h2 className="font-canela text-4xl text-champagne md:text-5xl">
              Milestones of a maison
            </h2>
          </Reveal>
          <ol className="mt-16 space-y-0">
            {MAISON_TIMELINE.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.08}>
                <li className="group grid gap-4 border-b border-white/10 py-10 md:grid-cols-[120px_1fr] md:gap-12">
                  <span className="font-canela text-3xl text-gold md:text-4xl">
                    {item.year}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-champagne group-hover:text-gold transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-soft-grey leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-white/5 py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <Reveal>
            <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
              The Process
            </p>
            <h2 className="font-canela text-4xl text-champagne md:text-5xl mb-16">
              Seven acts of devotion
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CRAFTSMANSHIP_STEPS.slice(0, 4).map((step, i) => (
              <Reveal key={step.step} delay={i * 0.08}>
                <div className="border border-white/5 p-6 md:p-8 h-full">
                  <span className="text-xs tracking-[0.2em] text-gold">{step.step}</span>
                  <h3 className="mt-3 font-display text-lg text-champagne">{step.title}</h3>
                  <p className="mt-2 text-sm text-soft-grey">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 bg-charcoal/20 py-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {AWARDS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.06}>
                <div className="text-center md:text-left">
                  <p className="font-canela text-4xl text-gold md:text-5xl">
                    {stat.value.toLocaleString()}+
                  </p>
                  <p className="mt-2 text-xs tracking-[0.2em] uppercase text-soft-grey">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/appointment">Book a Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/custom">Commission a Piece</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
