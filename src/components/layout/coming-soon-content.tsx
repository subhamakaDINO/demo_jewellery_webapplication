"use client";

import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/experience/reveal";
import { Button } from "@/components/ui/button";

interface ComingSoonContentProps {
  features?: string[];
}

export function ComingSoonContent({ features }: ComingSoonContentProps) {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal delay={0.1}>
          <div className="glass relative mx-auto max-w-3xl overflow-hidden p-12 md:p-16 text-center">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12),transparent_70%)]" />
            <div className="relative z-10">
              <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center border border-gold/30 bg-gold/5">
                <Sparkles className="h-7 w-7 text-gold" strokeWidth={1.25} />
              </div>
              <p className="text-[11px] tracking-[0.35em] uppercase text-gold">
                Coming Soon
              </p>
              <h2 className="mt-4 font-canela text-3xl text-champagne md:text-4xl">
                An experience in the making
              </h2>
              <p className="mx-auto mt-5 max-w-md text-soft-grey leading-relaxed">
                Our atelier is crafting something extraordinary. Be among the first
                to experience it when we unveil.
              </p>

              {features && features.length > 0 && (
                <ul className="mx-auto mt-10 max-w-sm space-y-3 text-left">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-champagne/80"
                    >
                      <span className="h-px w-6 shrink-0 bg-gold/50" />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Notify Me
                    <ArrowRight className="ml-1" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/collections">Explore Collections</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
