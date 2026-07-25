"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/lib/constants";
import { Reveal, TextReveal } from "@/components/experience/reveal";

export function CollectionsSection() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
              The Atelier
            </p>
            <TextReveal
              text="Luxury Collections"
              className="font-canela text-4xl md:text-6xl text-champagne"
            />
          </div>
          <Link
            href="/collections"
            className="text-xs tracking-[0.25em] uppercase text-soft-grey hover:text-gold transition-colors inline-flex items-center gap-2"
          >
            View All <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((collection, i) => (
            <Reveal key={collection.id} delay={i * 0.08}>
              <Link
                href={`/collections/${collection.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden"
              >
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  sizes="(max-width:768px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-2">
                    {collection.productCount} Pieces
                  </p>
                  <h3 className="font-display text-2xl text-champagne group-hover:text-gold transition-colors">
                    {collection.name}
                  </h3>
                  <p className="mt-2 text-sm text-soft-grey opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    {collection.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    View Collection <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
