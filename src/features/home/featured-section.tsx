"use client";

import Link from "next/link";
import { PRODUCTS } from "@/lib/constants";
import { ProductCard } from "@/features/products/product-card";
import { Reveal, TextReveal } from "@/components/experience/reveal";
import { Button } from "@/components/ui/button";

export function FeaturedSection() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="relative py-28 md:py-36 bg-charcoal/40">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="mb-16 text-center">
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
            Curated Selection
          </p>
          <TextReveal
            text="Featured Jewellery"
            className="font-canela text-4xl md:text-6xl text-champagne justify-center"
            as="h2"
          />
          <Reveal delay={0.2}>
            <p className="mt-5 mx-auto max-w-lg text-soft-grey">
              Pieces chosen for their exceptional craft, rare stones, and quiet presence.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.1}>
              <ProductCard product={product} index={i} />
            </Reveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button asChild variant="outline">
            <Link href="/collections">Discover More</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
